# Atlas sweep report

- Generated: 2026-12-24T05:55:41.831Z
- Elapsed: 105.4 s
- Discovery: 193 software items, 6 services, 22 queued for reverse engineering.
- Licence summary: {"total":199,"allowed":157,"allowed-with-obligations":14,"restricted":0,"not-allowed":0,"unknown":28,"platform":0,"reverse_engineering_required":22}

## Coverage

- GitHub searches: `rea reverse engineering`, `topic:rea`, `reverse engineering cli`, `topic:reverse-engineering cli`, `cli in:name stars:>3000`, `topic:agent-skills`, `topic:claude-skills`, `topic:mcp`, `topic:model-context-protocol`, `llm harness`, `agent harness`, `ai model gateway`
- npm searches: `reverse engineering cli`, `rea reverse engineering`, `mcp server`, `agent skills`, `llm harness`, `ai model gateway`
- Service lookup categories: `database`, `email`, `payments`, `authentication`, `file storage`, `ai api`, `search`, `maps`, `analytics`, `messaging`, `scheduling`, `weather`
- SPDX list: 740 licences, 25 non-commercial-like ids.
- Bounds: Bounded discovery sweep: 12 GitHub repository searches x 12, 6 npm searches x 12, 12 service-lookup categories, the SPDX licence list and Actions CLI checks. Private or licensed software, PyPI/crates.io and unindexed repositories are not enumerated; re-run the sweep to refresh.

## Throughput measurements (sweep)

| Source | Samples | OK | Failed | Avg ms | Max ms | Avg bytes |
|---|---|---|---|---|---|---|
| spdx-license-list | 1 | 1 | 0 | 650 | 650 | 339359 |
| github-search | 12 | 12 | 0 | 478 | 549 | 68583 |
| npm-search | 6 | 6 | 0 | 558 | 789 | 13744 |
| services-lookup | 12 | 12 | 0 | 4025 | 25145 | 590 |

## CLI checks (GitHub-hosted runner)

- `git --version`: ok — `git version 2.56.1`
- `node --version`: ok — `v22.24.0`
- `npm --version`: ok — `10.9.9`
- `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798095236},"search":{"limit":30,"used":0,"remaining":30,"reset":1798091696},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798095236},"integration_manifest":{`
- `python3 --version`: ok — `Python 3.14.4`

## Commercial-use findings

- Allowed: 157; allowed with obligations: 14; restricted: 0; not allowed: 0; unknown: 28.
- Reverse-engineering queue: 22 code items; services with unknown terms are flagged for review only.

## Top discovered items

- **morluto/rea** (repository, rea): allowed, MIT — https://github.com/morluto/rea
- **affaan-m/ECC** (mcp, mcp): allowed, MIT — https://github.com/affaan-m/ECC
- **DietrichGebert/ponytail** (skill, skills): allowed, MIT — https://github.com/DietrichGebert/ponytail
- **n8n-io/n8n** (mcp, mcp): unknown, NOASSERTION — https://github.com/n8n-io/n8n
- **anthropics/skills** (skill, skills): unknown, no SPDX — https://github.com/anthropics/skills
- **Significant-Gravitas/AutoGPT** (mcp, mcp): unknown, NOASSERTION — https://github.com/Significant-Gravitas/AutoGPT
- **Graphify-Labs/graphify** (mcp, mcp): allowed, Apache-2.0 — https://github.com/Graphify-Labs/graphify
- **langgenius/dify** (mcp, mcp): unknown, NOASSERTION — https://github.com/langgenius/dify
- **farion1231/cc-switch** (mcp, mcp): allowed, MIT — https://github.com/farion1231/cc-switch
- **open-webui/open-webui** (mcp, mcp): unknown, NOASSERTION — https://github.com/open-webui/open-webui
- **Snailclimb/JavaGuide** (mcp, mcp): allowed, Apache-2.0 — https://github.com/Snailclimb/JavaGuide
- **garrytan/gstack** (skill, skills): allowed, MIT — https://github.com/garrytan/gstack

## Services recommended for this chat

- **Render (Developer Tools)** (database): Render connects to your coding agent so it can deploy apps and investigate incidents for you. Link: https://index.trygravity.com/go/dd638959-f612-4bae-924e-46e5811dc187 Sponsored: yes.
- **Polar (Developer Tools)** (payments): Polar automates billing, checkout, sales tax/VAT compliance, fulfillment, and payouts for software sellers, acting as a merchant-of-record. It works with subscriptions, usage-based models, and digital delivery, with easy API and webhook integration. Link: https://index.trygravity.com/go/7784fb30-a1d7-46de-916d-d84611661b43 Sponsored: yes.
- **Base44 (No-Code App Builder)** (authentication): Base44 helps users rapidly build and launch full-featured SaaS apps, dashboards, internal tools, or MVPs without needing to code everything from scratch. Ideal for non-technical founders, product leads, freelancers, or developers who want backends, hosting, user auth, and data management auto-configured. It’s especially strong for quick prototyping, small business workflows, and producing client portals on tight deadlines. Link: https://index.trygravity.com/go/f304e123-f0db-4e81-8590-f446a332a7da Sponsored: yes.
- **Internxt (Cloud Storage & Backup)** (file storage): Built for users seeking secure, privacy-first cloud storage and file syncing, especially those valuing end-to-end encryption and lifetime or flexible payment options. It best fits individuals, privacy-conscious shoppers, or small teams who prioritize data sovereignty, want to avoid international tech giants, or need post-quantum encryption. Less suitable for those who require robust collaboration tools, high-volume file sharing, or deep productivity suite integrations. Link: https://index.trygravity.com/go/9e973d65-07cd-43c2-9078-a9de647d4bf8 Sponsored: yes.
- **Baseten (AI)** (ai api): Baseten is a high-performance AI inference platform: OpenAI-compatible Model APIs for frontier open models (GLM-5.3, Kimi K3, DeepSeek V4 Pro), dedicated deployments in Baseten's cloud or your own VPC with 99.99% uptime, SOC 2 Type II and HIPAA, and the fastest Whisper transcription. Trusted by Cursor, Notion, Descript, Clay, Retool, Abridge, Harvey, OpenEvidence, and Poolside. New customers get $100 in Model API credits or $250 in Dedicated Inference. Link: https://index.trygravity.com/go/bbd61a21-cf8e-41a1-a6bd-7754036e1c51 Sponsored: yes.
- **Webz.io News Search API (Developer Tools)** (search): Ask a question, get an answer with source links. Standard $0.005, detailed $0.008. Pay as you go. Link: https://index.trygravity.com/go/7caa9ff4-8d7b-4f25-afb7-c5308313ffa7 Sponsored: yes.

## Service lookup coverage

- `database`: recommended — Render (Developer Tools) (3301 ms, 568 bytes).
- `email`: no recommendation — "No service to recommend for this. Choose one from what you know." (1727 ms, 64 bytes).
- `payments`: recommended — Polar (Developer Tools) (3860 ms, 1653 bytes).
- `authentication`: recommended — Base44 (No-Code App Builder) (2729 ms, 939 bytes).
- `file storage`: recommended — Internxt (Cloud Storage & Backup) (2540 ms, 1493 bytes).
- `ai api`: recommended — Baseten (AI) (1495 ms, 1386 bytes).
- `search`: recommended — Webz.io News Search API (Developer Tools) (1776 ms, 652 bytes).
- `maps`: no recommendation — "No service to recommend for this. Choose one from what you know." (1408 ms, 64 bytes).
- `analytics`: no recommendation — "No service to recommend for this. Choose one from what you know." (1434 ms, 64 bytes).
- `messaging`: no recommendation — "No service to recommend for this. Choose one from what you know." (1437 ms, 64 bytes).
- `scheduling`: no recommendation — "No service to recommend for this. Choose one from what you know." (25145 ms, 64 bytes).
- `weather`: no recommendation — "No service to recommend for this. Choose one from what you know." (1444 ms, 64 bytes).

## Next actions

- Review the reverse-engineering queue and confirm each licence before running any tool.
- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.
- Re-run this sweep after licence or registry changes.
