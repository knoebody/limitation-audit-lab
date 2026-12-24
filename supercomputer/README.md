# Supercomputer stack kit

A single Windows 11 PC with one NVIDIA CUDA GPU, large RAM and NVMe storage can run the full local AI stack: chat and RAG, coding agents, automation, multi-agent orchestration, social-media workflows, business workflows and media generation. Everything stays on the PC, runs on open-source software that permits commercial use, and costs nothing in software licences.

The machine-readable graph is `stack.json` (nodes, licences, prerequisites, parents, children, dependencies, golf workloads and counts). `scripts/validate-stack.mjs` enforces the graph rules; `.github/workflows/stack.yml` tests the graph, the shell scripts, the Compose file and the Windows installer dry run.

## What it installs (clubs)

| Role | Project | Licence | Notes |
|---|---|---|---|
| Linux substrate | Ubuntu 24.04 LTS on WSL2 | mixed / MIT | systemd + CUDA; cap memory in `.wslconfig` |
| Containers | Docker Engine + Compose | Apache-2.0 | avoids Docker Desktop subscription terms |
| Database + vectors | PostgreSQL + pgvector | PostgreSQL | one database for apps, usage logs and embeddings |
| Queue | Valkey | BSD-3 | required by Activepieces; licence-simple Redis fork |
| Inference | llama.cpp (`llama serve`) | MIT | GGUF, CUDA offload, CPU MoE experts, embeddings, multimodal/TTS |
| Gateway | LiteLLM | MIT core | one OpenAI-compatible endpoint, usage and cost tracking |
| UI / RAG | Open WebUI | Open WebUI License (BSD-3-style) | keep Open WebUI branding above 50 users in 30 days |
| Automation / business / social | Activepieces Community | MIT (ee separate) | 280+ pieces as MCP servers, AI agents, human-in-the-loop |
| Coding agent | OpenHands Agent Canvas | MIT | Docker sandbox, automations, local models via LiteLLM |
| Multi-agent code | LangGraph | MIT | durable stateful graphs with PostgreSQL checkpoints |
| Media | ComfyUI | GPL-3.0 | image/video generation API for social content |

`c = 11` clubs. Platform prerequisites (Windows 11, NVIDIA driver, firmware virtualization) are mapped separately. Swapping Activepieces for n8n removes Valkey (`c = 10`) but n8n uses the source-available Sustainable Use License, not OSI open source. Other alternatives (Ollama, vLLM, LibreChat, Dify, n8n, CrewAI, Qdrant and more) are in `stack.json` with their licences.

## Swings

- **s = 1 setup swing** when the machine already has Windows 11, the NVIDIA driver and firmware virtualization: run the installer once as administrator. It enables WSL2, schedules its own continuation, reboots if required, installs Ubuntu, Docker, the Compose stack, llama.cpp, uv, LangGraph and ComfyUI.
- **s = 1 swing per job** (one task or prompt through one entry point), **0 swings** for scheduled or webhook-triggered jobs.

## Quick start

1. Install the current NVIDIA Windows driver and make sure SVM/VT-x is enabled in BIOS.
2. Keep this `supercomputer` folder on the Windows PC (for example `C:\supercomputer`) and run an elevated PowerShell:

   ```powershell
   Set-ExecutionPolicy -Scope Process Bypass
   .\install.ps1
   ```

   Test the installer without changing the system:

   ```powershell
   .\install.ps1 -DryRun
   ```

3. When the script finishes, open from Windows:
   - Open WebUI: http://localhost:3000
   - Activepieces: http://localhost:8080
   - OpenHands Agent Canvas: http://localhost:8000/canvas
   - LiteLLM gateway: http://localhost:4000

4. Start model servers on localhost ports 8081-8083 (each pulls a GGUF on first run):

   ```bash
   llama serve -hf <coder-model-gguf-repo> --host 0.0.0.0 --port 8081
   llama serve -hf <general-moe-gguf-repo> --host 0.0.0.0 --port 8082
   llama serve -hf <embedding-gguf-repo> --host 0.0.0.0 --port 8083
   ```

   Copy `config/llama-coder.service.example`, `config/comfyui.service.example` to `/etc/systemd/system/` for boot-time services. `config/litellm.yaml` already maps the model names `coder`, `general` and `embeddings` to those ports.

5. In Open WebUI and Activepieces, create the first admin account immediately. In LiteLLM use `${LITELLM_MASTER_KEY}` from `.env` as the API key. In Activepieces add credentials for your social networks and business tools.

## Operating notes

- **Ports:** Docker publishes its services on 127.0.0.1. Native GPU services (llama.cpp on 8081-8083, ComfyUI on 8188, an optional LangGraph/FastAPI wrapper) must listen on 0.0.0.0 so containers can reach them through `host.docker.internal`; WSL2's NAT keeps those ports off the LAN in the default network mode. Windows reaches the published Docker ports through WSL2 localhost forwarding. If Windows localhost cannot reach a port, check the WSL2 firewall/forwarding rule or use `wsl hostname -I` to test from Windows.
- **Memory:** the installer caps WSL2 at total RAM minus 32 GB (minimum 32 GB) and leaves 4 logical processors for Windows. The 12 GB GPU runs small dense models and ComfyUI; large MoE models run with experts in RAM through llama.cpp.
- **Backups:** the stack is one PC, so run Restic on a schedule against an external disk or object store. Back up `~/stack/.env`, a `pg_dump` of the databases, and Docker volumes (`postgres_data`, `activepieces_cache`, `openwebui_data`, `openhands_state`).
- **Webhooks and OAuth:** localhost is enough for outbound API calls. When a provider needs a public callback URL, expose Activepieces through Tailscale Funnel or `cloudflared` and set `AP_FRONTEND_URL` in `.env` to that HTTPS URL.
- **Licences:** every club is allowed or allowed-with-obligations for commercial use; see `stack.json` and `capabilities/stack-scan.json` for the underlying licence checks. Model-weight licences are separate from software licences; check each model card before commercial use (prefer Apache-2.0/MIT weights; Flux dev weights are non-commercial, Flux schnell is Apache-2.0).
- **Security:** change the generated secrets only by editing `.env` and restarting Compose; keep `.env` out of git (`.gitignore`).
- **Projects permissions:** OpenHands Agent Canvas runs as uid 10001 inside its container. The projects folder must be writable by that uid (`provision.sh` runs `chmod -R a+rwX ~/stack/projects`). If you add project folders later, apply the same permissions or the container will restart with "Workspace directory is not writable: /projects".
- **First-boot network use:** Open WebUI downloads its default MiniLM embedding model from Hugging Face on first boot, and Activepieces fetches piece metadata on first boot. For fully local RAG, point the embedding engine in Open WebUI's admin settings at LiteLLM's `embeddings` endpoint (or pre-seed the cache). Inference, chats and workflow data stay on the PC, but first install and social/business APIs need internet.
- **Pinned images:** Compose pins each image by tag and sha256 digest (see `reports/red-team-images.md`). To update, run `docker buildx imagetools inspect <image>`, replace the digest in the image line, then `docker compose up -d`. Do not remove the digest and run an unpinned `:main` image in production.
- **OpenHands isolation:** the Compose service runs Agent Canvas in one container with `/projects` mounted (Option 2 in its README). If you need one Docker sandbox per conversation, use the host-side Agent Canvas multi-sandbox mode (Node 24 + Docker socket) instead.
- **Valkey warning:** `provision.sh` sets `vm.overcommit_memory=1` with a sysctl drop-in so Valkey's background saves do not warn.
- **First-boot wait:** LiteLLM runs its database migrations on first start and can take a minute or two before `http://localhost:4000/health/liveliness` answers; Open WebUI may report `health: starting` until its model cache loads. Wait for the endpoints before opening the UIs.

## Verified in CI (red-team checks)

- `reports/red-team-images.md`: all six pinned image references resolve to digests; a container reaches a host listener on `0.0.0.0` through `host.docker.internal` but not one bound to `127.0.0.1` (why native GPU services bind `0.0.0.0`).
- `reports/red-team-runtime.md`: Compose boots on a clean Ubuntu runner and the health endpoints answer on localhost for LiteLLM, Open WebUI, Activepieces and OpenHands (after the readiness wait).
- Not verified in CI: GPU/CUDA inference speed, Windows-to-WSL localhost forwarding, the complete Windows installer run, and model-weight behaviour.
