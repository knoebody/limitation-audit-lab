# Local AI Hub — Agent Harness, Real-Time Data Capture & P2P Mesh Design

Status: design and plan (the latency-first inference kit and its validation are in this folder; the harness, data platform and mesh described here are not implemented yet).
Date: 2026-12-24.
Scope: extend the 11-club single-PC open-source stack (`supercomputer/`) into a local-first agent harness that:
1. minimises token latency;
2. synthesises the patterns of the studied agent harnesses (OpenClaw, Hermes Agent, Orca, StarNet, Suparagent, Agentlas-OS, muse4ai, deLoist, DeepSeekBot, ruflo, claude-mem, Graphify, Celesto, Claude/Claude Code, ChatGPT/Codex, and the commercial patterns behind OpenAI Dots, GrokBot, Meta Muse and Claude Duet);
3. leaves no capability behind, with the PC as the hub and the phone as a first-class client over Tailscale (or an equivalent);
4. captures every data stream in near real time at maximum fidelity, with an event-type-driven policy for PII scrubbing, retention fidelity, licence/consent and per-user opt-in;
5. makes every node a mesh peer that keeps working without the internet, indefinitely.

Constraints: one PC is the hub; all installed software open source and commercially usable; software cost USD 0; privacy first; the generic hardware profile in `stack.json` is used here, with no personal hardware identifiers.

---

## 1. Architecture at a glance

```
                 ┌──────────────────────────── HUB PC (WSL2 / Docker) ───────────────────────────┐
 phone / tablet  │                                                                                │
 (PWA, Tailscale)│   Hub Gateway :9000 (FastAPI)  ── auth, SSE/WS, purpose-bound data API       │
        │        │        │                                                                       │
 laptop / node ──┼──► Mesh sidecar              ┌── Control plane (first-party glue)             │
        │        │    identity, event log,       │  agent registry · LangGraph runners · routines  │
 USB / LAN /     │    signed envelopes, sync      │  approvals · receipts/verifiers · scheduler     │
 mDNS            │        │                       └───────┬───────────────────┬────────────────────┘
                 │        ▼                               ▼                   ▼
                 │   Event platform            LiteLLM :4000         Activepieces :8080
                 │   raw append-only log ──►   (model router)         (triggers, MCP pieces, HITL)
                 │   policy engine ──►          │  │  │
                 │   derived Postgres+pgvector   │  │  └─► ComfyUI :8188 (media)
                 │   content-addressed blobs     │  └────► llama-general :8082 (MoE, background)
                 │                              └───────► llama-coder :8081 (GPU-resident, fast path)
                 │                                         llama-embeddings :8083 (CPU)
                 │                                         llama-router :8084 (optional)
                 │   Open WebUI :3000   OpenHands :8000   Postgres :5432   Valkey :6379
                 └────────────────────────────────────────────────────────────────────────────────┘
```

Three planes, deliberately separated:

1. **Inference plane** (existing clubs): llama.cpp servers on ports 8081-8084 behind LiteLLM, ComfyUI for media, OpenHands for coding sandboxes.
2. **Control plane** (new first-party glue, no new club): Hub Gateway, agent registry, orchestrator, routines, approval service, receipt/verifier service, memory service, policy engine, PWA. Runs as a FastAPI + LangGraph project in the existing `uv` environment on the hub, bound to `127.0.0.1:9000`.
3. **Data plane**: event-sourced capture of every stream into PostgreSQL (partitioned append-only event table + pgvector + full-text search) and content-addressed blobs on local NVMe. Every node keeps its own local event log so the mesh works without the hub or the internet.

Everything humans touch goes through the Hub Gateway (HTTPS over Tailscale inside the tailnet, or localhost on the PC). Internal containers stay on `127.0.0.1`; native GPU services bind `0.0.0.0` only because containers reach them via `host.docker.internal` (proved in `reports/red-team-runtime.md`).

---

## 2. Token latency minimisation

Mechanisms already encoded in `stack.json` (`latency_minimization`) and the unit examples:

### 2.1 Fast-path ladder

| Order | Lane | Model / port | When | Output cap |
|---|---|---|---|---|
| 0 | Deterministic | cache / template / retrieval only | exact cache hit, status lookup, known command | 0 tokens |
| 1 | Router (optional) | tiny 1-3B, port 8084, reasoning off | classify intent, pick lane, extract slots | 32 tokens |
| 2 | Interactive coder | GPU-resident instruct/coder, port 8081, reasoning off | chat, tool calling, coding, agent turns | 512 tokens |
| 3 | High-fidelity general | MoE, port 8082, experts in RAM (`--cpu-moe`) | hard reasoning, long-form, background jobs | 4096 tokens |
| 4 | Embeddings | CPU, port 8083 | retrieval, memory, dedup, clustering | n/a |

Routing is expressed as LiteLLM model aliases (`coder`, `general`, `embeddings`, optional `router`), so agents never hard-code ports. A request that needs the general model is queued or answered asynchronously; the interactive lane is never blocked waiting for MoE decoding.

### 2.2 Server and request tactics

- Interactive model fully GPU-resident (`--n-gpu-layers all`), one slot (`--parallel 1`), flash attention on, `q8_0` KV cache to fit working context in 12 GB VRAM, reasoning off, short context (8k).
- General MoE keeps experts in system RAM (`--cpu-moe`) with 16 threads; used off the hot path.
- Embeddings on CPU so vector work never evicts the coder model.
- Media jobs on demand; ComfyUI started with `--reserve-vram 5` so it does not displace the chat model.
- Stream every response (SSE/WebSocket). Stable prompt prefixes to hit llama.cpp's prompt cache. Context shaping: small context, fewer retrieved chunks (top-k 8), compression before injection.
- Token budgets per lane (`token_budgets` in `stack.json`), max output enforced at the gateway and LiteLLM.
- Optional: tiny router model; optional speculative decoding (`--spec-type draft-simple --spec-draft-model ... --spec-draft-n-max 4`) once measured.
- Batch lane: background runs (routines, indexing, summarisation, image jobs) run when interactive traffic is idle, or with lower concurrency.

### 2.3 Latency budget (design targets, unmeasured)

| Hop | Target |
|---|---|
| Gateway middleware (auth, policy check, route) | < 10 ms |
| PII policy decision (sync, rules + NER) | < 5 ms typical; fail-closed on timeout |
| Retrieval (CPU embedding + pgvector + FTS merge) | 20-80 ms for top-k 8 |
| TTFT, coder lane, p95 | ≤ 1500 ms including prefill of short context |
| Inter-token latency, coder lane, median | ≤ 50 ms |
| Background job start (general lane) | queued, not latency bound |
| Capture write to local event log | < 50 ms p50, < 1 s p95 |

Measured with `python3 supercomputer/bench_latency.py --model coder --runs 10 --max-tokens 128`. These are targets, not results; real measurements need the hardware run.

---

## 3. Agent harness design (synthesis of the studied harnesses)

### 3.1 Patterns distilled from the inspiration systems

The researched open-source projects are either harnesses or alternatives to commercial harnesses (GrokBot, OpenAI Dots, Meta Muse, Claude Duet). We take the *pattern*, not the dependency, unless an add-on is explicitly listed in §4.2.

| Inspiration | Pattern worth taking | How the hub implements it |
|---|---|---|
| OpenClaw | Personal assistant that acts across apps and platforms, own your data, reachable from everyday channels | Hub owns data; Gateway exposes one API to phone PWA and messengers; Activepieces bridges external channels |
| Hermes Agent | "Agent that grows with you": accumulating memory, skills and identity | Persistent agent profiles; memory write pipeline; skills library built from successful runs (procedural memory) |
| Claude / Claude Code | Strong tool-use loop, explicit permissions, skills, MCP, project context | Sandboxed tool runner with capability scopes; MCP registry; skills as versioned files; OpenHands handles coding projects |
| ChatGPT / Codex | Chat + coding agent + connectors + memory + scheduled tasks; model picker | Open WebUI chat; OpenHands coding; Activepieces connectors; routines; LiteLLM aliases as picker |
| Orca | Fleet of agents with own accounts/subscriptions, own workspaces, remote/mobile runtime, swarm orchestration | Agent registry with per-agent identity, model budget and git worktree workspace; PWA shows fleet; LangGraph supervisor/workers |
| StarNet | Local-first desktop agent harness, bring-your-own-model/router, multi-agent | Local-first hub, LiteLLM BYOM routing, no vendor account required |
| Suparagent | AI coworkers with instructions, memory, routines, own isolated computer, approval before acting | Agent definition object (§3.4): instructions, memory scopes, routines, sandbox profile, approval policy |
| Agentlas-OS | Receipt & verifier loops, scoped memory, BYOM for external coding harnesses, headhunting tiers | Every action produces a signed receipt; verifier pass/critic before completion; scoped memory namespaces; external harnesses pointed at LiteLLM |
| muse4ai | Lasting AI employees with identity, memory, skills; briefed over MCP/REST/CLI | Agents are durable records, not chat sessions; Gateway exposes REST/MCP/CLI briefing surfaces |
| deLoist | Agent team on Windows/Linux/Android; approval cards; many messengers; browser control; offline voice; Markdown memory | Approval cards in PWA; Activepieces/messenger bridges; browser-use optional; offline STT optional; human-readable Markdown exports of agent memory |
| DeepSeekBot | Multiple personal agents with persistent memory, identities, permissions, plugin surfaces | Agent identities with distinct ACLs and memory scopes; plugin registry via MCP |
| ruflo | Multi-player swarms, adaptive memory, federation, vector RAG, native harness interop | LangGraph swarms; federation = mesh peers; pgvector memory; external harness adapters |
| claude-mem | Compress and inject persistent context across sessions and harnesses | Memory compression worker: episode → summary → facts → injection pack per run |
| Graphify | Deterministic local AST/knowledge graph for code/docs/SQL/PDF, no vector store | Deterministic code/doc graph stored in Postgres next to pgvector; used for exact symbol/path queries before vector RAG |
| Celesto | Sandboxes for coding agents, CI and RL; browser/computer use patterns | OpenHands Docker sandbox + per-task ephemeral containers with egress policy |
| Commercial patterns (GrokBot, Dots, Meta Muse, Claude Duet) | Named coworkers, routines, isolated computers, approval gates, messenger-first access | Captured by the objects in §3.2-3.6; no dependency on these products |

### 3.2 Core objects

- **Agent**: durable identity (name, role, instructions, model lane, memory scopes, skills, tools, permissions, sandbox profile, approval policy, routines, budgets, notification routes, data purpose). Agents persist across sessions and have their own keys.
- **Thread/Session**: a conversation or work stream bound to an agent and user.
- **Task**: a unit of delegated work with owner, status, priority lane, parent task and acceptance criteria.
- **Run**: one execution of an agent graph, with steps, tool calls, model calls, cost/latency metrics and a terminal status.
- **Event**: immutable fact in the event log (message, tool call, approval, file, external trigger, sensor sample, policy decision).
- **Receipt**: signed record that an action happened (who/what/when/inputs hash/output hash/approval reference/verifier verdict).
- **Artifact**: file or blob produced or ingested, content-addressed, with provenance and policy tags.
- **Policy**: data policy (PII, fidelity, retention, licence, purpose, per-user opt-in) and action policy (approval, egress, spend, tool permissions).
- **Peer/Node**: a mesh participant (hub, phone, laptop, satellite) with an Ed25519 identity and local log.
- **Capability**: a registered tool, MCP server, skill, channel or model lane that an agent can be granted.

### 3.3 Mapping onto the 11 clubs

| Harness function | Implemented with | New code? |
|---|---|---|
| User chat, RAG knowledge bases | Open WebUI + LiteLLM + Postgres/pgvector | config only |
| Coding agents and sandboxes | OpenHands Agent Canvas + Docker | config only |
| Visual/business/social triggers, 280+ pieces as MCP, HITL | Activepieces Community | flows |
| Durable multi-agent graphs, checkpoints, interrupts | LangGraph + Postgres checkpointer | graph code in existing `uv` env |
| Gateway, auth, PWA, policy engine, event log, mesh sidecar | FastAPI + Postgres + Valkey (already installed) | first-party glue (not a new club) |
| Model routing, keys, spend, fallbacks | LiteLLM | config + aliases |
| Inference | llama.cpp (coder, general, embeddings, optional router) | unit files |
| Media | ComfyUI | API calls |
| Storage, vectors, queue | Postgres + pgvector, Valkey | schemas |
| Backups | Restic utility | schedule |

### 3.4 Agent definition (stored in Postgres, editable in PWA)

```yaml
id: research-analyst
name: Research Analyst
role: Find, verify and brief on topics the user asks about
instructions: |
  Cite sources with URLs. Separate facts from inference. Never publish externally.
model_lane: coder            # coder | general (background)
fallback_lane: general
memory_scopes: [user:owner, agent:research-analyst, shared:projects]
skills: [web-research, summarize, save-note]
tools:                       # MCP tools / Activepieces pieces / gateway tools
  - web.fetch (egress: allowlist)
  - files.read (root: /projects/research)
  - notes.write (scope: shared:projects)
permissions:
  filesystem: read-write:/projects/research
  network_egress: allowlist
  spend_limit_usd_per_day: 0
  approval_required_for: [publish, send_message, delete, payment]
sandbox: ephemeral-docker    # none | ephemeral-docker | openhands-project
routines:
  - cron: "0 8 * * *"        # digest every morning
    prompt: "Summarise overnight changes in watched topics."
notify: [pwa, telegram]      # channels the user opted into
data_purpose: research       # checked against per-stream policies
retention: standard
```

### 3.5 Execution loop with receipts and verifier

1. **Intake**: Gateway accepts a message, webhook, schedule or task delegation; writes an event; resolves user, agent, purpose and approval context.
2. **Route**: policy check → deterministic answer or model lane selection (router model optional).
3. **Assemble context**: scoped memory retrieval (recent episode + facts + relevant notes + code graph hits if coding); apply memory compression; inject only what the purpose allows.
4. **Act**: model emits tool calls; the tool runner enforces permission scopes, sandbox and egress policy. Irreversible actions (publish, pay, delete, send) pause for approval when the agent policy requires it.
5. **Verify**: verifier step checks acceptance criteria (tests for code, citations for research, schema for structured output, policy for outbound content). On failure, bounded retry or hand back.
6. **Receipt**: sign an append-only receipt with inputs/output hashes, approvals, model used, latency and token counts.
7. **Memory write**: propose durable facts/notes; dedupe against pgvector; apply user opt-in policy; store with provenance.
8. **Notify**: deliver result through PWA SSE/WebSocket and whatever push/messenger channels are available.

### 3.6 Memory architecture

| Layer | Content | Store | Write rule |
|---|---|---|---|
| Working | current thread context, tool outputs | Postgres / Valkey | ephemeral, retained per policy |
| Episodic | events, runs, messages, approvals | event log | append-only via capture pipeline |
| Semantic | facts, notes, summaries, embeddings | Postgres + pgvector + FTS | dedupe, provenance, opt-in |
| Procedural | skills, playbooks, learned routines | skills directory + registry | versioned, human-approved edits |
| Identity | user/agent profile, preferences | Postgres (sensitive class) | explicit updates, opt-in |
| Graph | code symbols, docs sections, SQL tables, PDF structure | Postgres graph tables | deterministic local parsing (Graphify pattern), no LLM |

Retrieval order: exact/graph lookup → full-text → vector → optional reranker on the general lane. Compression (claude-mem pattern): older episodes are summarised progressively; the run context receives an injection pack of summary + selected facts + citations, never the whole history. Every memory item carries source event ids so it can be deleted or downgraded when the user changes policy.

### 3.7 Multi-agent and external harnesses

- **Orchestration**: LangGraph supervisor graph delegates to worker agents with isolated scopes; workers cannot escalate privileges; each delegation is a Task and receipt.
- **Fleet**: multiple independent agents (like Orca's bots) each with their own identity, model lane and workspace. Coding agents get separate git worktrees/project folders.
- **Swarm option**: parallel same-role workers for batch research or fuzzing/red-teaming, merged by a verifier; never on the interactive lane.
- **External harnesses** (Claude Code, Codex, Gemini CLI, OpenCode, Cursor-style tools): point their OpenAI-compatible base URL at `http://127.0.0.1:4000` (LiteLLM) with a per-agent virtual key; they become clients, not cloud dependencies. Each gets a scoped workspace and their actions are captured through the gateway/tool shims.
- **MCP**: Activepieces exposes pieces as MCP; the Gateway exposes hub tools (memory, policy, tasks, mesh, approvals) as an MCP server so any harness can be "briefed" over MCP/REST/CLI.

---

## 4. Capability coverage — no capability left behind

### 4.1 Matrix

Status: **C** = covered by the 11 core clubs + glue; **A** = requires an optional add-on, each counted and licensed (§4.2); **I** = needs internet egress by nature (queued offline, executes when connectivity exists).

| Capability | Covered by / how | Status |
|---|---|---|
| Chat, personas, multi-user UI | Open WebUI + LiteLLM; agents as presets | C |
| RAG over documents, knowledge bases | Open WebUI knowledge, pgvector, FTS, CPU embeddings | C |
| Codebase/doc knowledge graph | deterministic parser into Postgres graph tables (Graphify pattern) | C |
| Coding agent with terminal/files | OpenHands Agent Canvas + Docker sandbox | C |
| Shell / script execution, data analysis | OpenHands sandbox, sandboxed tool runner | C |
| Tool use, skills, MCP plugins | Gateway tool registry, Activepieces MCP pieces, skills library | C |
| Browser automation / computer use | optional browser-use (MIT) and/or Playwright (Apache-2.0) in sandbox | A |
| Web search and page reading | Activepieces HTTP pieces + local summariser; search provider optional | C/A/I |
| Voice input (speech-to-text) | optional faster-whisper (MIT) local; phone share-sheet upload | A |
| Voice output (text-to-speech) | optional Kokoro (Apache-2.0) or llama.cpp TTS model | A |
| Vision / image understanding | llama.cpp multimodal GGUF with mmproj | C |
| Image/video generation | ComfyUI | C |
| Audio/video assembly | FFmpeg | C |
| Email read/send | Activepieces pieces (IMAP/SMTP/Gmail); PII filter before send | C/I |
| Calendar, contacts | Activepieces pieces; phone calendar via PWA/ICS | C/I |
| Messengers (Telegram, WhatsApp, Slack, Discord, Signal bridges) | Activepieces pieces + gateway channel adapters; deLoist-style breadth is a bridge catalogue, not 51 scripts on day one | C/I |
| Push notifications | PWA Web Push when internet exists; SSE/WebSocket in-app; messenger fallback | C/I |
| Social publishing and monitoring | Activepieces pieces + ComfyUI + approval gates + routine monitors | C/I |
| CRM/business workflows, forms | Activepieces + LangGraph + Postgres | C |
| Payments/invoicing | Activepieces pieces; approval required; receipts | C/I |
| Routines, schedules, heartbeats, watchers | Activepieces schedules + Gateway scheduler + LangGraph runs | C |
| Multi-agent orchestration, swarms | LangGraph + Task/receipt model | C |
| Named AI coworkers with durable identity | Agent registry (Suparagent/muse4ai pattern) | C |
| Persistent memory across sessions/harnesses | event log + pgvector + compression/injection | C |
| Human approvals and approval cards | Gateway approval service in PWA; Activepieces HITL | C |
| Receipts, verifier loops, audit trail | signed receipts, verifier step, event log | C |
| Observability, token/latency/cost metrics | LiteLLM logs/callbacks, event log, benchmark script | C |
| Evals and regression tests | LangGraph eval graphs + CI scripts; red-team suite | C |
| BYOM / model routing / fallbacks | LiteLLM aliases, optional external API via gateway | C |
| Secrets and ACLs | per-agent capability tokens, `.env`, sandbox scopes | C |
| Backups and restore | Restic encrypted backups + restore drills | C |
| Git/GitHub, webhooks | OpenHands/git in WSL; Activepieces webhooks; Tailscale Funnel/cloudflared optional | C/I |
| Data export, deletion, consent management | Gateway data API, per-user policy, crypto-shredding | C |
| Mobile access | PWA over Tailscale | C (+1 access utility) |
| Offline operation (no internet) | local services, mesh log, Headscale/local CA, mDNS | C (+ mesh glue) |
| Mesh sync across nodes | node sidecar + local logs + sync protocol | C (glue) |
| Real-time capture of all streams | event platform + collectors | C (glue) |
| PII scrubbing, fidelity/retention/licence policy | policy engine | C (glue) |
| Localization/accessibility | Open WebUI/i18n; PWA semantic HTML | C |

### 4.2 Optional add-ons and honest stack counting

Core stack remains `c = 11` clubs. First-party glue (Gateway, PWA, node sidecar, policy engine, LangGraph graphs) is our code, not a new club, but it is real software to build and maintain. Each third-party add-on below would add to the count if installed; we report the count transparently.

| Add-on | Licence (research; re-verify in stack scan) | Adds | Purpose |
|---|---|---|---|
| Tailscale client | BSD-3-Clause (coordination service has its own terms) | +1 access utility (c=11 + 1) | Phone↔hub private mesh and `tailscale serve` HTTPS |
| Headscale (alternative to Tailscale control plane) | BSD-3-Clause | +1 service if self-hosted instead of Tailscale SaaS | Offline/self-hosted coordination; no third-party dependency |
| browser-use | MIT | +1 club if installed | LLM-driven browser control |
| Playwright | Apache-2.0 | dependency of browser automation | Deterministic browser scripting |
| faster-whisper | MIT | +1 add-on | Local speech-to-text |
| Kokoro | Apache-2.0 | +1 add-on | Local text-to-speech |
| Graphify | Apache-2.0 | pattern only (or +1 club if adopted as-is) | Deterministic code/doc graph; we can implement the subset in glue |
| claude-mem | Apache-2.0 | pattern only | Compression/injection; we implement in glue |
| ruflo / Orca / Suparagent / Agentlas-OS / muse4ai / deLoist / DeepSeekBot / StarNet | per research: MIT / Apache-2.0 / NOASSERTION mix | pattern only (optional harness adapters) | Harness patterns, not required services |
| smallstep step-ca, mkcert, CoreDNS | Apache-2.0, BSD-3-Clause, Apache-2.0 | small local utilities | Offline TLS CA, local DNS |
| Syncthing | MPL-2.0 | optional utility | Peer file sync alternative; mesh protocol already covers events |

Minimum footprint for the full requirement: **c = 11 core + Tailscale (1 access utility) + glue**; browser automation, STT and TTS are opt-in add-ons that raise the count, each with a switch to disable.

---

## 5. Phone access via Tailscale (and its fallback)

### 5.1 Topology

- Hub runs `tailscaled`; phone runs the Tailscale app on the same tailnet.
- `tailscale serve --bg --https 443 http://127.0.0.1:9000` publishes only the Hub Gateway to tailnet peers over HTTPS with an automatic Tailscale certificate and MagicDNS name. Nothing is exposed to the public internet. Docker ports stay on localhost.
- Tailnet ACLs: phone tag `phone` may reach `hub:443` only; hub may reach phone only for opt-in capture endpoints; no other services (`5432`, `4000`, `8081`, etc.) are reachable from the phone.
- Tailscale Funnel is used only when an external provider needs a public webhook/OAuth callback (Activepieces), and can be toggled off.

### 5.2 Pairing and auth

1. On the hub, the owner opens the PWA (localhost) and generates a one-time pairing QR/code (short TTL).
2. Phone scans it over the tailnet, generates an Ed25519 device key in the browser/secure enclave, sends a signed enrolment request; Gateway stores the device public key, grants a scoped device token.
3. Every request is signed or carries a short-lived session token bound to the device key. Revocation is one tap.
4. Agent/device scopes: phone can chat, approve, capture, read permitted data; it cannot administer keys or approve its own enrolment.

### 5.3 PWA capabilities and limits

- Installable PWA with offline shell (service worker), IndexedDB outbox for messages/captures created offline, Web Share Target for links/text/photos/files/audio, and a background sync that drains when the hub is reachable.
- Live updates via SSE/WebSocket; notifications while open via Web Notifications; Web Push when internet is available (browser push service is an internet dependency); fallback: Activepieces/Telegram or local notification on next app open when the internet is down.
- Honest iOS limits: a PWA cannot run continuously in the background or capture the screen/mic unobtrusively. Capture on the phone happens through the share sheet, Shortcuts/voice memos, in-app recording, or explicit background location/health permissions where the OS allows. Do not promise always-on phone sensing.

### 5.4 Tailscale dependency and the no-internet fallback

Tailscale's coordination server is an internet service. Existing sessions may continue briefly, but new peers and key updates need it. For "no internet in perpetuity" we therefore design two fallbacks and keep them provisioned *before* the internet goes away:

1. **Headscale on the hub** (self-hosted, BSD-3) as a second control plane with pre-issued keys for all devices, or plain WireGuard configs with fixed keys and endpoints for LAN/direct use.
2. **LAN direct**: mDNS/DNS-SD discovery + direct HTTPS to the hub with certificates from a local CA (or pinned self-signed certs) on the same L2 network. Phone and hub find each other without any external service.
3. Optional third path: local hotspot from the phone with pinned certs (works even when home Wi-Fi/router is down).
4. USB/sneakernet bundles as the last resort (signed export/import files).

---

## 6. Data platform: capture everything, near real time, with event-type policy

### 6.1 Streams to capture

| Stream | Collector | Notes |
|---|---|---|
| User↔agent messages (WebUI, PWA, messengers) | Gateway middleware, Open WebUI, Activepieces | raw + redacted copies per policy |
| Model prompts, completions, token/latency metrics | LiteLLM callbacks / logs | linked to run/agent; includes model lane |
| Tool calls and results (MCP, pieces, shell) | Tool runner middleware | inputs/output hashes, egress destination |
| Agent actions, approvals, verifier verdicts, receipts | Control plane | immutable audit trail |
| Files, photos, audio, video, screenshots | Share-target ingest, OpenHands, ComfyUI outputs | blobs content-addressed, metadata event |
| Email, calendar, contacts, messengers | Activepieces pieces/channels | PII-heavy; default redact-on-persist |
| Browser pages, search results, downloads | browser-use/Playwright optional; share-sheet links | HTML snapshot + extracted text |
| Social posts/metrics, CRM/business events | Activepieces flows | licence tags per source |
| Voice memos, calls, transcripts | PWA upload, faster-whisper optional | transcript + source audio separately retained |
| Phone location, motion, health samples | PWA/Shortcuts, opt-in only | coarse by default; per-purpose opt-in |
| System/device telemetry, backups, service health | hub probes, logs | operational class; short retention |
| Routines, schedules, webhooks, heartbeats | scheduler, Activepieces | trigger + outcome |

### 6.2 Pipeline

```
collector → normalise envelope → append raw (vault, encrypted) + put blob (hash-addressed)
           → policy engine (event type + source + user policy + PII detect)
           → policy decision (transform, fidelity, retention, purposes, licence, egress rules)
           → write derived event + derived stores (working tables, pgvector, FTS, graph)
           → async enrichment (summaries, embeddings, entity links, memory candidates)
           → access layer (purpose-bound queries, gateway data API)
```

- **Near real time**: capture write is synchronous and local (target p95 < 1 s; typical < 50 ms). Policy decision is synchronous for redaction-critical fields (so unredacted data is never written to a shared store by accident), while enrichment is asynchronous.
- **Durability**: Postgres append-only partitioned `events` table + `blobs/` on NVMe; WAL archiving/backups via Restic. Valkey streams carry the hot queue. Every event carries a hash chain and signature.
- **Immutability**: raw vault entries are never edited; corrections are new events. Deletion is governed by retention/crypto-shredding (§6.7).

### 6.3 Event envelope

```json
{
  "event_id": "uuid-v7 (time ordered)",
  "ts": "2026-12-24T10:15:30.123Z",
  "hlc": "hybrid logical clock string for ordering across mesh peers",
  "node_id": "ed25519:pubkey fingerprint",
  "actor": { "type": "user|agent|service|peer", "id": "..." },
  "source": "pwa|open-webui|litellm|activepieces|openhands|phone|mesh|...",
  "stream": "chat|model|tool|approval|file|email|browser|social|location|system|...",
  "event_type": "chat.message.created|model.completion|tool.call|approval.granted|...",
  "session_id": "...",
  "run_id": "...",
  "correlation_id": "...",
  "purpose": "memory|rag|training|analytics|publishing|sharing|...",
  "policy": {
    "pii_class": "none|personal|sensitive|secret",
    "fidelity": "F5..F0",
    "retention": "ephemeral|30d|1y|indefinite",
    "licence": "user_owned|third_party_terms|public_web|licensed|generated",
    "purposes_allowed": ["memory", "rag"],
    "egress_allowed": false
  },
  "content_hash": "sha256:...",
  "blob_ref": "blake3:...",
  "prev_hash": "sha256:...",
  "signature": "ed25519:...",
  "payload_ref": "pointer to encrypted payload or inline only if non-sensitive"
}
```

### 6.4 Event-type policy engine

Decision inputs: event source and type, user/owner, actor, declared purpose, source licence tag, default policy table, per-user overrides, global safety floor (e.g., secrets never stored raw unless opted in), and detector results.

**PII classes and detectors**
- `secret`: API keys, passwords, tokens, private keys, card numbers, SSN/tax ids. Deterministic regex + checksum validators + entropy checks; fail-closed.
- `sensitive`: health, financial, location history, biometrics, relationships, legal, identity documents. Configurable detectors + local NER; fail-closed if detector errors.
- `personal`: names, emails, phones, addresses, handles, device ids. Regex + local NER; pseudonymise by default.
- `none`: operational and public content.

**Transform actions**
- `keep` (raw), `pseudonymise` (deterministic HMAC token per user + field, reversible only with the user's key), `redact` (remove spans), `generalise` (e.g., location to city, date to month), `tokenise` (store mapping in vault), `hash_only`, `drop`.

**Fidelity levels**

| Level | Meaning | Typical use |
|---|---|---|
| F5 | Raw full fidelity (payload, media, full text) | private vault, user-owned memory with full opt-in |
| F4 | Structured fields extracted; raw not kept in shared stores | CRM/business workflows |
| F3 | Pseudonymised (reversible with policy key) | cross-session memory, analytics with opt-in |
| F2 | Redacted (PII removed, rest intact) | RAG corpus, shared projects |
| F1 | Derived only (embeddings, aggregates, summaries; no recoverable text) | analytics, model training features |
| F0 | Receipt/hash only (existence, time, hashes) | audit trail |
| DROP | Not retained at all | ephemeral or opted-out streams |

**Default policy table (examples; stored as data, editable by owner)**

| Event type | Default PII handling | Default fidelity | Default retention | Default licence/purposes | Egress |
|---|---|---|---|---|---|
| `chat.message` | scrub secrets; pseudonymise personal in shared stores | F5 in vault, F2 in RAG | indefinite if user-owned | user_owned; memory+rag | no |
| `voice.memo` (audio) | keep audio in vault; transcript redacted | F5 audio, F2 transcript | 1y default | user_owned; memory | no |
| `model.prompt/completion` | scrub secrets; redact personal if stored in shared tables | F5 vault, F1 metrics | 1y metrics, 30d full | user_owned; analytics opt-in | no |
| `tool.call` (local) | redact secrets in args/outputs | F4 | 1y | user_owned; audit | no |
| `browser.page` | strip forms/auth headers; redact personal; metadata only for visited titles | F2/F4 | 30d | third_party_terms/public_web; rag only if opted in | no |
| `email` | redact body PII for derived stores; headers masked | F4 vault, F2 derived | 1y | third_party_terms; memory opt-in | no |
| `location.sample` | coarsen to neighbourhood by default | F1/F2 | 30d | user_owned; memory opt-in | no |
| `payment.record` | secret class for card data; keep last-4 only | F4 | 1y (legal) | business_terms; finance | no |
| `agent.receipt` | no PII in payload; hashes only | F0 | indefinite | user_owned; audit | no |
| `social.public_post` | content is public; strip account metadata | F4 | 1y | generated/user_owned; publishing | yes (to platform) |

### 6.5 Licensing and per-user opt-in

- **Licence tags per source**: `user_owned` (created by the user on their devices), `third_party_terms` (data from external APIs/emails/messengers — subject to provider terms and not automatically usable for training), `public_web` (scraped/visited public pages; check site terms), `licensed` (bought/licensed content with an attached licence record), `generated` (produced by local models; reuse allowed, note model-weight terms).
- **Purpose tags**: `memory`, `rag`, `training` (any local fine-tuning/dataset building), `analytics`, `publishing`, `sharing`, `finance`. Each stored item lists which purposes it is licensed for. A purpose not listed is denied.
- **Per-user opt-in policy**: default deny for `training`, `sharing`, `publishing`, phone sensors, and any egress. The user opts in per source/stream/purpose in a consent screen (PWA); each consent has version, timestamp, scope, expiry and is revocable. Changes take effect immediately; existing derived items are re-evaluated (re-embed/re-summarise or delete).
- **Enforcement at read time**: the Gateway issues purpose-bound reads (`GET /data?...&purpose=rag`). Every query joins against the policy view, filtering items whose purposes/fidelity/retention do not allow the caller's purpose. Agents declare purpose at run start; tools inherit it; LiteLLM egress calls pass through a policy check so cloud models (if ever enabled) never receive items not licensed for egress. Local model calls are not egress.
- **Consent receipts**: every change emits a receipt; export and deletion are self-service.

### 6.6 Example decision flow

`email.received` → source `activepieces`, user `owner`, purpose `memory`:
1. Policy lookup: default `third_party_terms`, PII-heavy, egress denied, training not allowed.
2. Detector: finds personal names, addresses, card-like number → marks `personal` + `secret`.
3. Transform: card-like number redacted (F4), body pseudonymised in derived store, raw email kept in vault classified F5 with vault encryption.
4. Retention: 1 year; raw vault item auto-expires unless user opts to keep.
5. Derived embedding: created from redacted text → F1/F2 for `memory` + `rag` (RAG only if user opted in).
6. Receipt: hashes + policy version + decision recorded.

### 6.7 Retention, deletion, crypto-shredding

- Per-user (and per-device) encryption keys wrap the vault payloads. Deleting data = delete derived rows + drop the wrapped key version (crypto-shred) so vault ciphertext is unrecoverable.
- Retention worker runs daily (Activepieces/LangGraph) and applies TTLs; it writes a receipt of what was purged without storing the content.
- Backups follow the same keys; key rotation is documented and tested in a restore drill.
- Export bundle: signed, policy-tagged event export (JSONL + blobs) that another node can import (also serves the mesh sneakernet path).

---

## 7. Mesh design: every node a peer, working without the internet

### 7.1 Principle

Each node (hub, phone, laptop, future satellite) runs a small **node sidecar** that owns: an Ed25519 identity, a local append-only event log (SQLite WAL on phones/laptops; the shared Postgres on the hub), a blob store, a peer address book, and the sync engine. The hub is a *super-node* (archive, relay, scheduler, inference) but the protocol does not require it to be the only source of truth. The mesh is for data, actions, approvals, messages and state; heavy inference still runs on the hub unless a peer has its own local model, and that limitation is stated plainly.

### 7.2 Identity, trust, signing

- Node ID = Ed25519 public key fingerprint. Agents and users also have keys.
- Pairing: QR/one-time code exchanged out-of-band; trust store records peer keys and granted scopes (which streams/flows each peer may sync).
- Every event is signed by its actor/node and hash-chained with its predecessor. Receipts chain approvals to actions.
- Revocation list replicated like any other CRDT fact. Stolen phone: revoke its key, drop its replication scopes, rotate affected per-user keys if needed.

### 7.3 CRDT and conflict model

- **Append-only facts** (messages, events, receipts, captures): grow-only set, unique ids (UUIDv7 + node id), merged by set union; no conflicts.
- **Mutable records** (settings, task status, tags, memberships): LWW register with hybrid logical clock, or OR-Set for tags/memberships; deterministic reducers.
- **Documents**: Markdown/notes use append-oriented blocks or a simple sequence CRDT; code uses git (each node has git repos; merge by git, not by the event CRDT).
- **Ordering**: hybrid logical clocks (HLC) for causal ordering; wall clock only for display. No external NTP dependency.
- **Snapshots**: periodic signed state snapshots + log segments so a new peer can bootstrap from a snapshot plus tail without replaying everything.

### 7.4 Discovery and transport ladder

| Path | Works when | Discovery / addressing | Security |
|---|---|---|---|
| Loopback / shared Postgres | same machine (hub services) | localhost / Unix socket | OS permissions, Unix socket |
| LAN direct | same L2 network, no internet | mDNS/DNS-SD (`_hub._tcp.local`), peer address book | TLS with local CA or pinned cert, peer key pinning |
| Tailscale/Headscale overlay | tailnet control plane reachable (Headscale on hub = no internet) | MagicDNS / tailnet IPs | WireGuard + tailnet ACLs, HTTPS via Tailscale certs or local CA |
| Direct WireGuard | pre-provisioned keys/endpoints | static config | WireGuard |
| Phone hotspot | router/internet dead | hotspot IP + pinned cert | local CA / pinning |
| Signed export bundle | nothing else works | USB/SD/AirDrop-style file transfer | signature + encryption at rest |
| Internet overlay (optional) | internet exists | Tailscale SaaS, VPS relay, object storage | end-to-end signatures; relay sees ciphertext |

No step depends on Docker Hub, public DNS, a certificate authority on the internet, a licence server, or a vendor account. Images, models, packages and update bundles are pre-cached locally.

### 7.5 Sync protocol

1. **Hello**: exchange node ids, protocol version, scopes, vector summary (latest HLC per stream + Merkle root of log segment hashes).
2. **Diff**: request missing ranges (by stream and cursor); exchange events in batches with blobs on demand (chunked, content-addressed, dedup).
3. **Verify**: check signatures, hash chain, HLC monotonicity; quarantine anomalies.
4. **Apply**: append to local log; update CRDT state; emit local events for policy re-evaluation (e.g., a peer's data may have different policy tags → local store re-applies).
5. **Ack & receipt**: signed receipt with cursors and hashes; retry with exponential backoff; store-and-forward mailbox on hub (and optionally on any always-on peer) holds events for offline peers until they return.
6. **Gossip** (optional): peers exchange summaries so a phone that met a laptop can relay to the hub later; constrained by replication scopes and quotas.
7. **Backpressure/quotas**: per-peer byte quotas, blob GC after all subscribed peers ack or retention expires.

Replication scopes: phone gets its own user's inbox/threads/approvals plus opt-in captures; a project laptop gets project streams; the hub keeps everything it is authorised to keep. End-to-end encryption per peer scope means the relay stores ciphertext (the hub's own data is encrypted at rest with local keys).

### 7.6 No-internet perpetuity checklist

- Local DNS (CoreDNS or hosts + mDNS `.local` names); no external resolver required.
- Local CA (step-ca/mkcert) with long-lived certs for LAN/Headscale names; renewal script local.
- Headscale on the hub + pre-issued device keys, or WireGuard static configs; Tailscale SaaS is optional convenience, not a dependency.
- All containers and system packages cached locally; updates fetched when internet exists and applied from signed local bundles offline.
- Models, embeddings, tokenizer and engine binaries stored locally with checksums.
- No telemetry, no licence checks, no cloud accounts.
- Time: device RTC + HLC; no NTP dependency (best-effort sync when internet is present).
- Backup to external disk (Restic) and printed/offline runbook; restore drill scheduled.
- Bootstrap kit stored offline: installer images, repo clone, release archive, keys, pairing QR, this design.
- Governance: document what happens when the hub is off; phone keeps queuing captures and approvals; agents that need inference wait or run small local fallbacks.

### 7.7 Failure scenarios

| Scenario | Behaviour |
|---|---|
| Internet down, LAN + hub up | Everything local works; phone reaches hub via LAN (mDNS/Headscale/WireGuard); external integrations queue outbound actions |
| Router/Wi-Fi down | Phone hotspot or direct phone↔hub path with pinned cert; mesh peers exchange via hotspot/bundle |
| Hub powered off | Phones/laptops still capture locally; mesh sync between peers if routable; inference and hub agents pause until hub returns (single-PC hub limit) |
| Phone offline | Local outbox, local read cache, approvals queued; syncs on reconnect |
| Disk failure | Restore from Restic backup + event log replay; peers hold recent events for the hub via store-and-forward |
| Split brain / restored backup | HLC + append-only log merges; duplicate facts idempotent by event id; snapshots reconciled |
| Compromised phone | Revoke node key, drop scopes, rotate user keys; receipts show what was synced |

---

## 8. Security, privacy and governance

- **Least privilege**: agents get per-agent virtual keys and capability scopes; tools declare permissions; sandbox containers have no host Docker socket and egress default-deny.
- **Approvals**: irreversible actions (publish, send external message, pay, delete, change permissions) require user approval when configured; approvals are signed and bound to payload hashes.
- **Prompt injection**: external content is treated as data, never instructions; tools that read external content cannot alone trigger high-risk actions; the verifier checks outbound content against policy; outbound egress passes PII redaction.
- **PII gate before egress**: any call to a third-party API or public post passes the policy engine; default redact and block secrets.
- **Transport**: Tailscale/WireGuard + HTTPS inside the tailnet; LAN uses local CA/pinned certs; no service bound to the public internet by default.
- **Secrets**: generated into `.env`, never committed; secrets are scrubbed from captured events by default.
- **Supply chain**: images pinned by digest, scripts validated, dependency additions deliberate and licence-checked.
- **Backups**: Restic encrypted; keys stored offline; restore tested.
- **Audit**: every action, policy change, consent and approval is a signed receipt; the user can export/delete.

---

## 9. Build plan on the 11 clubs

First-party glue is a small Python/FastAPI + LangGraph project in the existing `uv` environment plus a static PWA; it adds no new club. Phases are ordered so each delivers something usable.

**Phase 0 — baseline (done in repo).** 11-club stack, pinned images, red-team probes, latency-first unit examples, `bench_latency.py`, stack graph validation.

**Phase 1 — Hub Gateway, phone access, capture/policy MVP.**
Deliver: FastAPI Gateway on `127.0.0.1:9000` with SSE; device pairing and tokens; PWA shell with chat, approvals, capture share target and offline outbox; event envelope + append-only Postgres event table + blob store; LiteLLM callback collector and PWA chat capture; policy table schema + deterministic PII rules + default fidelity/retention/licence tags; audit receipts; Tailscale `serve` runbook (and Headscale/local CA notes); latency bench wired to CI.
Exit tests: phone reaches PWA over Tailscale; capture latency p95 < 1 s; a secret in a chat is redacted in the derived store; policy change invalidates derived reads; bench runs and reports TTFT/ITL.

**Phase 2 — agent harness.**
Deliver: agent registry (definitions, permissions, lanes, routines, approval rules); LangGraph runner with checkpoints; tool registry and MCP bridge (hub tools + Activepieces pieces); approvals in PWA; verifier step; receipts; routines/scheduler; memory service v1 (episode + facts + pgvector + injection pack); OpenHands task delegation; notification routing.
Exit tests: one agent completes a multi-step task with an approval gate; receipt chain verifies; unapproved public post is blocked; memory recall across sessions works and respects scopes.

**Phase 3 — full data platform.**
Deliver: collectors for email/calendar/messengers/social/browser/files/voice/location opt-ins; local NER detectors; full fidelity F5-F0 and transforms; per-user opt-in UI and consent versioning; purpose-bound data API; retention worker and crypto-shredding; export/delete; licence tags and egress filter; enrichment (summaries, embeddings, entities, Graphify-style code/doc graph).
Exit tests: PII leak suite (secrets in prompts/tool outputs/emails never appear in derived stores or egress); opt-out of training excludes items; deletion verifies; export/import round-trips.

**Phase 4 — mesh and offline perpetuity.**
Deliver: node sidecar (identity, local log, blob store, sync engine, CRDT state, HLC); signed envelopes and receipts; mDNS discovery; LAN HTTPS with local CA; Headscale + pre-issued keys and WireGuard fallback; store-and-forward mailbox; phone sidecar in PWA (IndexedDB log, outbox, sync); import/export bundles; offline runbook and bootstrap kit.
Exit tests (red-team): pull the WAN plug — phone↔hub works over LAN, agents run, approvals work, captures queue and sync, mesh peers converge; restore hub from backup and merge; new phone pairs with no internet; 72-hour offline soak.

**Phase 5 — capability add-ons and hardening (opt-in, counted).**
Browser-use/Playwright sandbox, faster-whisper STT, Kokoro TTS, messenger bridges, evals suite, dashboards, backup/restore drills, update bundles, model licence review.

---

## 10. Risks and open questions

1. **Single PC is a single point of failure**: mesh keeps data and captures alive on peers, but inference and hub agents stop when the PC is off. Mitigation: backups, spare parts, optional second inference node later.
2. **Tailscale is an internet service**: stock Tailscale alone does not satisfy "in perpetuity without internet"; Headscale/WireGuard/LAN mDNS must be provisioned before it is needed.
3. **iOS background limits**: phone capture is user-triggered or OS-permitted, not continuous; Web Push needs internet.
4. **PII detection is probabilistic**: fail-closed for secrets/sensitive; deterministic validators first; user review queue; never claim 100% recall.
5. **"Capture everything" storage growth**: tiered fidelity, retention TTLs, blob quotas, dedup, and crypto-shred make it sustainable; still needs capacity planning.
6. **Licensing**: model weights and scraped web content have separate terms from software; `training` purpose is opt-in and local only; external providers' terms apply to their data.
7. **Performance targets unmeasured**: no hardware run yet; TTFT/ITL targets may need model-size or context adjustments once benchmarked.
8. **Unverified mechanics**: Windows installer end-to-end, Windows↔WSL localhost forwarding, Tailscale serve on an actual host, and all new glue remain unbuilt/unverified.
9. **Complexity**: CRDTs and a mesh protocol are easy to get subtly wrong; start with append-only facts + simple scopes, keep documents and code merging in proven tools (Markdown blocks / git).
10. **Prompt injection and exfiltration**: mitigated by egress policy, content/data separation and approvals, but needs continuous red-teaming.

---

## Appendix A — Inspiration research snapshot (2026-12-24)

| Repo | Licence per research | Stars | Pattern used |
|---|---|---|---|
| openclaw/openclaw | MIT | 396,705 | personal agent across OS/apps, own-your-data |
| NousResearch/hermes-agent | NOASSERTION | 275,858 | agent that grows with memory |
| stablyai/orca | MIT | 209,578 | fleet of bots, worktrees, remote runtime |
| Graphify-Labs/graphify | Apache-2.0 | 164,523 | deterministic code/doc knowledge graph |
| thedotmack/claude-mem | Apache-2.0 | 124,003 | memory compression/injection |
| ruvnet/ruflo | MIT | 85,097 | swarms, federation, adaptive memory |
| Anil-matcha/suparagent | Apache-2.0 | 7,406 | AI coworkers: instructions, memory, routines, computer, approvals |
| andrew-babo/muse4ai | MIT | 2,835 | lasting AI employees, MCP/REST/CLI briefing |
| androoAGI/starnet | MIT | 2,125 | local-first desktop harness, BYOK, multi-agent |
| CelestoAI/celesto | Apache-2.0 | 2,138 | agent sandboxes, browser/computer use |
| Agentlas-ai/Agentlas-OS | Apache-2.0 | 1,419 | receipts, verifier loops, scoped memory, BYOM |
| BotHarness/DeepSeekBot | MIT | 1,132 | multiple personal agents, permissions, plugins |
| deloist/deloist | Other/NOASSERTION | 4 | approval cards, messengers, offline voice, browser control |

Commercial harness patterns referenced by these projects (GrokBot, OpenAI Dots, Meta Muse, Claude Duet) are treated as product-pattern inspiration, not dependencies. Licence/star data is from GitHub API research on 2026-12-24; re-verify before adopting any of these as a dependency. All listed adoptable add-ons (Tailscale, Headscale, Playwright, browser-use, faster-whisper, Kokoro, smallstep, mkcert, CoreDNS, Syncthing) need a fresh licence check in the repo's stack scanner before installation.

## Appendix B — API surface sketch (Hub Gateway)

- `POST /v1/chat` (SSE stream; agent_id, thread_id, purpose)
- `POST /v1/tasks`, `GET /v1/tasks/{id}`, `POST /v1/tasks/{id}/approve|reject`
- `GET /v1/agents`, `POST /v1/agents`, `PATCH /v1/agents/{id}`
- `POST /v1/capture` (raw event ingest from PWA/peers; signed)
- `GET /v1/data?purpose=rag&stream=chat&since=...` (purpose-bound reads)
- `GET /v1/policy`, `PUT /v1/policy/{user}/{stream}` (consent/opt-in)
- `GET /v1/receipts?run_id=...`, `GET /v1/export`, `POST /v1/delete`
- `POST /v1/pair/*`, `POST /v1/devices/*`
- `POST /v1/mesh/sync`, `GET /v1/mesh/peers`
- MCP endpoint `/mcp` exposing memory, tasks, approvals, mesh and capture tools.

## Appendix C — Mesh message types (sketch)

`hello` (node id, scopes, version, stream summaries) · `summary` (HLC ranges + Merkle roots) · `request_events` / `events` (batched signed envelopes + blob refs) · `request_blobs` / `blob_chunks` · `ack` (cursor, receipt signature) · `presence` · `revoke` · `snapshot_offer` / `snapshot_request` · `mailbox_deposit` / `mailbox_fetch` (store-and-forward).
