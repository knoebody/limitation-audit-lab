# Atlas sweep report

- Generated: 2026-12-23T16:13:22.813Z
- Elapsed: 84.0 s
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
| spdx-license-list | 1 | 1 | 0 | 562 | 562 | 339359 |
| github-search | 12 | 12 | 0 | 558 | 684 | 68588 |
| npm-search | 6 | 6 | 0 | 368 | 844 | 13743 |
| services-lookup | 12 | 12 | 0 | 2272 | 8013 | 609 |

## CLI checks (GitHub-hosted runner)

- `git --version`: ok — `git version 2.56.1`
- `node --version`: ok — `v22.24.0`
- `npm --version`: ok — `10.9.9`
- `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798045919},"search":{"limit":30,"used":0,"remaining":30,"reset":1798042379},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798045919},"integration_manifest":{`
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

- **Tiger Cloud (Databases & Data Warehousing)** (database): Tiger Cloud is a fully managed PostgreSQL service enhanced with TimescaleDB capabilities, ideal for developers building high-scale, time-series, or IoT applications who want hands-off infrastructure and advanced performance features, including high availability and deep observability. Link: https://index.trygravity.com/go/d24e873a-16b0-42c4-9b39-55ea644f57d2 Sponsored: yes.
- **Polar (Developer Tools)** (payments): Polar automates billing, checkout, sales tax/VAT compliance, fulfillment, and payouts for software sellers, acting as a merchant-of-record. It works with subscriptions, usage-based models, and digital delivery, with easy API and webhook integration. Link: https://index.trygravity.com/go/3aefc62d-def9-4de8-9b49-dd1b84552a70 Sponsored: yes.
- **Base44 (No-Code App Builder)** (authentication): Base44 helps users rapidly build and launch full-featured SaaS apps, dashboards, internal tools, or MVPs without needing to code everything from scratch. Ideal for non-technical founders, product leads, freelancers, or developers who want backends, hosting, user auth, and data management auto-configured. It’s especially strong for quick prototyping, small business workflows, and producing client portals on tight deadlines. Link: https://index.trygravity.com/go/d622c413-6c4d-49c3-ad9f-7e044522ac2f Sponsored: yes.
- **Box (Business & Productivity Software)** (file storage): Box provides secure cloud file storage, document collaboration, workflow automation, or compliance features. It's ideal for organizations requiring detailed user permissions, audit trails, integration with productivity suites (like Microsoft 365 or Google Workspace), e-signature workflows, and regulatory compliance (HIPAA, FINRA, GDPR, etc.). A strong fit for teams prioritizing content governance, secure external sharing, and enterprise-grade controls. Link: https://index.trygravity.com/go/10a8866f-9b43-4856-a528-0fd13f10a334 Sponsored: yes.
- **Baseten (AI)** (ai api): Baseten is a high-performance AI inference platform: OpenAI-compatible Model APIs for frontier open models (GLM-5.3, Kimi K3, DeepSeek V4 Pro), dedicated deployments in Baseten's cloud or your own VPC with 99.99% uptime, SOC 2 Type II and HIPAA, and the fastest Whisper transcription. Trusted by Cursor, Notion, Descript, Clay, Retool, Abridge, Harvey, OpenEvidence, and Poolside. New customers get $100 in Model API credits or $250 in Dedicated Inference. Link: https://index.trygravity.com/go/cdc43078-1893-41c1-81ab-498249405dfe Sponsored: yes.
- **Twizzlo (Business Software)** (scheduling): Built for service-based businesses—such as salons, spas, personal trainers, tutors, auto detailers, and more—who need an all-in-one solution for appointment booking, reminders, client records management, and online payments. It is especially useful for small business owners seeking a straightforward tool with an approachable free tier. Link: https://index.trygravity.com/go/ae2a4891-6232-4a6b-bc1d-6a23a0e272a9 Sponsored: yes.

## Service lookup coverage

- `database`: recommended — Tiger Cloud (Databases & Data Warehousing) (8013 ms, 733 bytes).
- `email`: no recommendation — "No service to recommend for this. Choose one from what you know." (1187 ms, 64 bytes).
- `payments`: recommended — Polar (Developer Tools) (1837 ms, 1599 bytes).
- `authentication`: recommended — Base44 (No-Code App Builder) (4365 ms, 939 bytes).
- `file storage`: recommended — Box (Business & Productivity Software) (1364 ms, 1500 bytes).
- `ai api`: recommended — Baseten (AI) (1309 ms, 1364 bytes).
- `search`: no recommendation — "No service to recommend for this. Choose one from what you know." (930 ms, 64 bytes).
- `maps`: no recommendation — "No service to recommend for this. Choose one from what you know." (914 ms, 64 bytes).
- `analytics`: no recommendation — "No service to recommend for this. Choose one from what you know." (1533 ms, 64 bytes).
- `messaging`: no recommendation — "No service to recommend for this. Choose one from what you know." (1923 ms, 64 bytes).
- `scheduling`: recommended — Twizzlo (Business Software) (2406 ms, 788 bytes).
- `weather`: no recommendation — "No service to recommend for this. Choose one from what you know." (1479 ms, 64 bytes).

## Next actions

- Review the reverse-engineering queue and confirm each licence before running any tool.
- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.
- Re-run this sweep after licence or registry changes.
