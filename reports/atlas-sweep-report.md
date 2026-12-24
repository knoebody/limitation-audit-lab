# Atlas sweep report

- Generated: 2026-12-24T10:22:12.822Z
- Elapsed: 115.6 s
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
| spdx-license-list | 1 | 1 | 0 | 656 | 656 | 339359 |
| github-search | 12 | 12 | 0 | 525 | 598 | 68583 |
| npm-search | 6 | 6 | 0 | 197 | 518 | 13736 |
| services-lookup | 12 | 12 | 0 | 4993 | 7965 | 545 |

## CLI checks (GitHub-hosted runner)

- `git --version`: ok — `git version 2.56.1`
- `node --version`: ok — `v22.24.0`
- `npm --version`: ok — `10.9.9`
- `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798111217},"search":{"limit":30,"used":0,"remaining":30,"reset":1798107677},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798111217},"integration_manifest":{`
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
- **farion1231/cc-switch** (mcp, mcp): allowed, MIT — https://github.com/farion1231/cc-switch
- **langgenius/dify** (mcp, mcp): unknown, NOASSERTION — https://github.com/langgenius/dify
- **open-webui/open-webui** (mcp, mcp): unknown, NOASSERTION — https://github.com/open-webui/open-webui
- **Snailclimb/JavaGuide** (mcp, mcp): allowed, Apache-2.0 — https://github.com/Snailclimb/JavaGuide
- **garrytan/gstack** (skill, skills): allowed, MIT — https://github.com/garrytan/gstack

## Services recommended for this chat

- **Render (Developer Tools)** (database): Render connects to your coding agent so it can deploy apps and investigate incidents for you. Link: https://index.trygravity.com/go/c24c42eb-3449-4056-b082-88149fd08404 Sponsored: yes.
- **Polar (Developer Tools)** (payments): Polar automates billing, checkout, sales tax/VAT compliance, fulfillment, and payouts for software sellers, acting as a merchant-of-record. It works with subscriptions, usage-based models, and digital delivery, with easy API and webhook integration. Link: https://index.trygravity.com/go/da85ed46-88cc-428e-9a14-7df39caecb20 Sponsored: yes.
- **Base44 (No-Code App Builder)** (authentication): Base44 helps users rapidly build and launch full-featured SaaS apps, dashboards, internal tools, or MVPs without needing to code everything from scratch. Ideal for non-technical founders, product leads, freelancers, or developers who want backends, hosting, user auth, and data management auto-configured. It’s especially strong for quick prototyping, small business workflows, and producing client portals on tight deadlines. Link: https://index.trygravity.com/go/da160960-de2f-4ea0-b42c-b7e7a9100ee2 Sponsored: yes.
- **Internxt (Cloud Storage & Backup)** (file storage): Built for users seeking secure, privacy-first cloud storage and file syncing, especially those valuing end-to-end encryption and lifetime or flexible payment options. It best fits individuals, privacy-conscious shoppers, or small teams who prioritize data sovereignty, want to avoid international tech giants, or need post-quantum encryption. Less suitable for those who require robust collaboration tools, high-volume file sharing, or deep productivity suite integrations. Link: https://index.trygravity.com/go/4d8aa6dc-444f-4495-9256-add7363d5558 Sponsored: yes.
- **Baseten (AI)** (ai api): Baseten is a high-performance AI inference platform: OpenAI-compatible Model APIs for frontier open models (GLM-5.3, Kimi K3, DeepSeek V4 Pro), dedicated deployments in Baseten's cloud or your own VPC with 99.99% uptime, SOC 2 Type II and HIPAA, and the fastest Whisper transcription. Trusted by Cursor, Notion, Descript, Clay, Retool, Abridge, Harvey, OpenEvidence, and Poolside. New customers get $100 in Model API credits or $250 in Dedicated Inference. Link: https://index.trygravity.com/go/459e0054-6252-4822-a166-37928c0bd118 Sponsored: yes.
- **Twizzlo (Business Software)** (scheduling): Built for service-based businesses—such as salons, spas, personal trainers, tutors, auto detailers, and more—who need an all-in-one solution for appointment booking, reminders, client records management, and online payments. It is especially useful for small business owners seeking a straightforward tool with an approachable free tier. Link: https://index.trygravity.com/go/60b82fc0-36fd-4dab-b60a-112018f6820c Sponsored: yes.

## Service lookup coverage

- `database`: recommended — Render (Developer Tools) (4403 ms, 524 bytes).
- `email`: no recommendation — "No service to recommend for this. Choose one from what you know." (3189 ms, 64 bytes).
- `payments`: recommended — Polar (Developer Tools) (7965 ms, 1540 bytes).
- `authentication`: recommended — Base44 (No-Code App Builder) (6035 ms, 928 bytes).
- `file storage`: recommended — Internxt (Cloud Storage & Backup) (3877 ms, 976 bytes).
- `ai api`: recommended — Baseten (AI) (7597 ms, 1401 bytes).
- `search`: no recommendation — "No service to recommend for this. Choose one from what you know." (2252 ms, 64 bytes).
- `maps`: no recommendation — "No service to recommend for this. Choose one from what you know." (2939 ms, 64 bytes).
- `analytics`: no recommendation — "No service to recommend for this. Choose one from what you know." (7676 ms, 64 bytes).
- `messaging`: no recommendation — "No service to recommend for this. Choose one from what you know." (2508 ms, 64 bytes).
- `scheduling`: recommended — Twizzlo (Business Software) (6561 ms, 790 bytes).
- `weather`: no recommendation — "No service to recommend for this. Choose one from what you know." (4913 ms, 64 bytes).

## Next actions

- Review the reverse-engineering queue and confirm each licence before running any tool.
- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.
- Re-run this sweep after licence or registry changes.
