# Atlas sweep report

- Generated: 2026-12-23T17:22:42.202Z
- Elapsed: 87.4 s
- Discovery: 194 software items, 6 services, 22 queued for reverse engineering.
- Licence summary: {"total":200,"allowed":159,"allowed-with-obligations":13,"restricted":0,"not-allowed":0,"unknown":28,"platform":0,"reverse_engineering_required":22}

## Coverage

- GitHub searches: `rea reverse engineering`, `topic:rea`, `reverse engineering cli`, `topic:reverse-engineering cli`, `cli in:name stars:>3000`, `topic:agent-skills`, `topic:claude-skills`, `topic:mcp`, `topic:model-context-protocol`, `llm harness`, `agent harness`, `ai model gateway`
- npm searches: `reverse engineering cli`, `rea reverse engineering`, `mcp server`, `agent skills`, `llm harness`, `ai model gateway`
- Service lookup categories: `database`, `email`, `payments`, `authentication`, `file storage`, `ai api`, `search`, `maps`, `analytics`, `messaging`, `scheduling`, `weather`
- SPDX list: 740 licences, 25 non-commercial-like ids.
- Bounds: Bounded discovery sweep: 12 GitHub repository searches x 12, 6 npm searches x 12, 12 service-lookup categories, the SPDX licence list and Actions CLI checks. Private or licensed software, PyPI/crates.io and unindexed repositories are not enumerated; re-run the sweep to refresh.

## Throughput measurements (sweep)

| Source | Samples | OK | Failed | Avg ms | Max ms | Avg bytes |
|---|---|---|---|---|---|---|
| spdx-license-list | 1 | 1 | 0 | 345 | 345 | 339359 |
| github-search | 12 | 12 | 0 | 511 | 662 | 68588 |
| npm-search | 6 | 6 | 0 | 363 | 580 | 13741 |
| services-lookup | 12 | 12 | 0 | 2488 | 5036 | 574 |

## CLI checks (GitHub-hosted runner)

- `git --version`: ok — `git version 2.56.1`
- `node --version`: ok — `v22.24.0`
- `npm --version`: ok — `10.9.9`
- `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798050076},"search":{"limit":30,"used":0,"remaining":30,"reset":1798046536},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798050076},"integration_manifest":{`
- `python3 --version`: ok — `Python 3.14.4`

## Commercial-use findings

- Allowed: 159; allowed with obligations: 13; restricted: 0; not allowed: 0; unknown: 28.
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

- **Tiger Cloud (Databases & Data Warehousing)** (database): Tiger Cloud is a fully managed PostgreSQL service enhanced with TimescaleDB capabilities, ideal for developers building high-scale, time-series, or IoT applications who want hands-off infrastructure and advanced performance features, including high availability and deep observability. Link: https://index.trygravity.com/go/8c41faf4-f49e-468c-bfe9-3e4c2c18bb90 Sponsored: yes.
- **Polar (Developer Tools)** (payments): Polar automates billing, checkout, sales tax/VAT compliance, fulfillment, and payouts for software sellers, acting as a merchant-of-record. It works with subscriptions, usage-based models, and digital delivery, with easy API and webhook integration. Link: https://index.trygravity.com/go/00b8255e-868a-4bb4-8117-2bdf7d90644b Sponsored: yes.
- **Base44 (No-Code App Builder)** (authentication): Base44 helps users rapidly build and launch full-featured SaaS apps, dashboards, internal tools, or MVPs without needing to code everything from scratch. Ideal for non-technical founders, product leads, freelancers, or developers who want backends, hosting, user auth, and data management auto-configured. It’s especially strong for quick prototyping, small business workflows, and producing client portals on tight deadlines. Link: https://index.trygravity.com/go/5c7429ff-2946-49c4-ae22-e2fb5730a1c0 Sponsored: yes.
- **Box (Business & Productivity Software)** (file storage): Box provides secure cloud file storage, document collaboration, workflow automation, or compliance features. It's ideal for organizations requiring detailed user permissions, audit trails, integration with productivity suites (like Microsoft 365 or Google Workspace), e-signature workflows, and regulatory compliance (HIPAA, FINRA, GDPR, etc.). A strong fit for teams prioritizing content governance, secure external sharing, and enterprise-grade controls. Link: https://index.trygravity.com/go/fc25487f-2af1-445a-b645-92926898fe5e Sponsored: yes.
- **Baseten (AI)** (ai api): Baseten is a high-performance AI inference platform: OpenAI-compatible Model APIs for frontier open models (GLM-5.3, Kimi K3, DeepSeek V4 Pro), dedicated deployments in Baseten's cloud or your own VPC with 99.99% uptime, SOC 2 Type II and HIPAA, and the fastest Whisper transcription. Trusted by Cursor, Notion, Descript, Clay, Retool, Abridge, Harvey, OpenEvidence, and Poolside. New customers get $100 in Model API credits or $250 in Dedicated Inference. Link: https://index.trygravity.com/go/a9abb463-52af-4b54-aad7-feb2f9d38dfa Sponsored: yes.
- **Twizzlo (Business Software)** (scheduling): Built for service-based businesses—such as salons, spas, personal trainers, tutors, auto detailers, and more—who need an all-in-one solution for appointment booking, reminders, client records management, and online payments. It is especially useful for small business owners seeking a straightforward tool with an approachable free tier. Link: https://index.trygravity.com/go/09225389-9e33-4eb6-84f3-27c9f8b65126 Sponsored: yes.

## Service lookup coverage

- `database`: recommended — Tiger Cloud (Databases & Data Warehousing) (2928 ms, 733 bytes).
- `email`: no recommendation — "No service to recommend for this. Choose one from what you know." (1756 ms, 64 bytes).
- `payments`: recommended — Polar (Developer Tools) (5036 ms, 1664 bytes).
- `authentication`: recommended — Base44 (No-Code App Builder) (3022 ms, 929 bytes).
- `file storage`: recommended — Box (Business & Productivity Software) (2852 ms, 1539 bytes).
- `ai api`: recommended — Baseten (AI) (3115 ms, 847 bytes).
- `search`: no recommendation — "No service to recommend for this. Choose one from what you know." (1519 ms, 64 bytes).
- `maps`: no recommendation — "No service to recommend for this. Choose one from what you know." (1717 ms, 64 bytes).
- `analytics`: no recommendation — "No service to recommend for this. Choose one from what you know." (1628 ms, 64 bytes).
- `messaging`: no recommendation — "No service to recommend for this. Choose one from what you know." (1786 ms, 64 bytes).
- `scheduling`: recommended — Twizzlo (Business Software) (3006 ms, 791 bytes).
- `weather`: no recommendation — "No service to recommend for this. Choose one from what you know." (1494 ms, 64 bytes).

## Next actions

- Review the reverse-engineering queue and confirm each licence before running any tool.
- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.
- Re-run this sweep after licence or registry changes.
