# Atlas sweep report

- Generated: 2026-12-23T16:09:14.959Z
- Elapsed: 88.8 s
- Discovery: 201 software items, 6 services, 27 queued for reverse engineering.
- Licence summary: {"total":207,"allowed":164,"allowed-with-obligations":10,"restricted":0,"not-allowed":0,"unknown":33,"platform":0,"reverse_engineering_required":27}

## Coverage

- GitHub searches: `rea reverse engineering`, `rea in:name`, `reverse engineering cli`, `cli in:name stars:>3000`, `agent cli`, `agent skills`, `SKILL.md agent skills`, `mcp server`, `model context protocol`, `llm harness`, `agent harness`, `ai model gateway`
- npm searches: `reverse engineering cli`, `rea reverse engineering`, `mcp server`, `agent skills`, `llm harness`, `ai model gateway`
- Service lookup categories: `database`, `email`, `payments`, `authentication`, `file storage`, `ai api`, `search`, `maps`, `analytics`, `messaging`, `scheduling`, `weather`
- SPDX list: 740 licences, 25 non-commercial-like ids.
- Bounds: Bounded discovery sweep: 12 GitHub repository searches x 12, 6 npm searches x 12, 12 service-lookup categories, the SPDX licence list and Actions CLI checks. Private or licensed software, PyPI/crates.io and unindexed repositories are not enumerated; re-run the sweep to refresh.

## Throughput measurements (sweep)

| Source | Samples | OK | Failed | Avg ms | Max ms | Avg bytes |
|---|---|---|---|---|---|---|
| spdx-license-list | 1 | 1 | 0 | 1018 | 1018 | 339359 |
| github-search | 12 | 12 | 0 | 572 | 694 | 68154 |
| npm-search | 6 | 6 | 0 | 269 | 469 | 13741 |
| services-lookup | 12 | 12 | 0 | 2638 | 4554 | 607 |

## CLI checks (GitHub-hosted runner)

- `git --version`: ok — `git version 2.56.1`
- `node --version`: ok — `v22.24.0`
- `npm --version`: ok — `10.9.9`
- `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798045666},"search":{"limit":30,"used":0,"remaining":30,"reset":1798042126},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798045666},"integration_manifest":{`
- `python3 --version`: ok — `Python 3.14.4`

## Commercial-use findings

- Allowed: 164; allowed with obligations: 10; restricted: 0; not allowed: 0; unknown: 33.
- Reverse-engineering queue: 27 code items; services with unknown terms are flagged for review only.

## Top discovered items

- **morluto/rea** (repository, rea): allowed, MIT — https://github.com/morluto/rea
- **mattpocock/skills** (skill, skills): allowed, MIT — https://github.com/mattpocock/skills
- **obra/superpowers** (skill, skills): allowed, MIT — https://github.com/obra/superpowers
- **affaan-m/ECC** (skill, skills): allowed, MIT — https://github.com/affaan-m/ECC
- **react/react** (repository, rea): allowed, MIT — https://github.com/react/react
- **anthropics/skills** (skill, skills): unknown, no SPDX — https://github.com/anthropics/skills
- **langgenius/dify** (skill, skills): unknown, NOASSERTION — https://github.com/langgenius/dify
- **Snailclimb/JavaGuide** (skill, skills): allowed, Apache-2.0 — https://github.com/Snailclimb/JavaGuide
- **Shubhamsaboo/awesome-llm-apps** (skill, skills): allowed, Apache-2.0 — https://github.com/Shubhamsaboo/awesome-llm-apps
- **Leonxlnx/taste-skill** (skill, skills): allowed, MIT — https://github.com/Leonxlnx/taste-skill
- **earendil-works/pi** (repository, cli): allowed, MIT — https://github.com/earendil-works/pi
- **JuliusBrussee/caveman** (skill, skills): allowed, Apache-2.0 — https://github.com/JuliusBrussee/caveman

## Services recommended for this chat

- **Tiger Cloud (Databases & Data Warehousing)** (database): Tiger Cloud is a fully managed PostgreSQL service enhanced with TimescaleDB capabilities, ideal for developers building high-scale, time-series, or IoT applications who want hands-off infrastructure and advanced performance features, including high availability and deep observability. Link: https://index.trygravity.com/go/3e348f9b-471d-4e45-9350-6b7324dee0c4 Sponsored: yes.
- **Polar (Developer Tools)** (payments): Polar automates billing, checkout, sales tax/VAT compliance, fulfillment, and payouts for software sellers, acting as a merchant-of-record. It works with subscriptions, usage-based models, and digital delivery, with easy API and webhook integration. Link: https://index.trygravity.com/go/7b86b96b-a765-45d3-b5dc-71f6843fea6f Sponsored: yes.
- **Base44 (No-Code App Builder)** (authentication): Base44 helps users rapidly build and launch full-featured SaaS apps, dashboards, internal tools, or MVPs without needing to code everything from scratch. Ideal for non-technical founders, product leads, freelancers, or developers who want backends, hosting, user auth, and data management auto-configured. It’s especially strong for quick prototyping, small business workflows, and producing client portals on tight deadlines. Link: https://index.trygravity.com/go/1702cf10-0a6d-4e0d-9e0f-8cbb21be3f16 Sponsored: yes.
- **Box (Business & Productivity Software)** (file storage): Box provides secure cloud file storage, document collaboration, workflow automation, or compliance features. It's ideal for organizations requiring detailed user permissions, audit trails, integration with productivity suites (like Microsoft 365 or Google Workspace), e-signature workflows, and regulatory compliance (HIPAA, FINRA, GDPR, etc.). A strong fit for teams prioritizing content governance, secure external sharing, and enterprise-grade controls. Link: https://index.trygravity.com/go/4be28d7b-c596-4b7b-ad93-238b07f287e9 Sponsored: yes.
- **Baseten (AI)** (ai api): Baseten is a high-performance AI inference platform: OpenAI-compatible Model APIs for frontier open models (GLM-5.3, Kimi K3, DeepSeek V4 Pro), dedicated deployments in Baseten's cloud or your own VPC with 99.99% uptime, SOC 2 Type II and HIPAA, and the fastest Whisper transcription. Trusted by Cursor, Notion, Descript, Clay, Retool, Abridge, Harvey, OpenEvidence, and Poolside. New customers get $100 in Model API credits or $250 in Dedicated Inference. Link: https://index.trygravity.com/go/cdb5bc54-c335-4f07-b08f-e8a119cb080a Sponsored: yes.
- **Twizzlo (Business Software)** (scheduling): Built for service-based businesses—such as salons, spas, personal trainers, tutors, auto detailers, and more—who need an all-in-one solution for appointment booking, reminders, client records management, and online payments. It is especially useful for small business owners seeking a straightforward tool with an approachable free tier. Link: https://index.trygravity.com/go/b99f8c10-8e75-4ff3-8daa-8dbcea4e6d9e Sponsored: yes.

## Next actions

- Review the reverse-engineering queue and confirm each licence before running any tool.
- Map inputs, outputs and throughput for the highest-star and highest-download items in a follow-up sweep.
- Re-run this sweep after licence or registry changes.
