# Hour run report

- Started: 2026-12-23T16:15:10.966Z
- Completed: 2026-12-23T17:15:11.621Z
- Elapsed: 3600.7 s (target 3600 s)
- Cycles: 12 at 300 s each
- Probes: 72 timed requests

## How the hour was spent

- Every cycle probed GitHub rate limits, one FreeMilk service-lookup category, one npm registry query, example.com, the repository raw file and the GitHub repository API.
- Service categories rotated through: database, email, payments, authentication, file storage, ai api, search, maps, analytics, messaging, scheduling, weather.
- npm queries rotated through: reverse engineering cli, rea reverse engineering, mcp server, agent skills, llm harness, ai model gateway.

## What was learned

| Source | Samples | OK | Failed | Min ms | Avg ms | P95 ms | Max ms | Avg bytes |
|---|---|---|---|---|---|---|---|---|
| github-rate-limit | 12 | 12 | 0 | 180 | 217 | 279 | 279 | 1232 |
| services-lookup | 12 | 12 | 0 | 1783 | 2941 | 4690 | 4690 | 529 |
| npm-search | 12 | 12 | 0 | 163 | 484 | 853 | 853 | 1134 |
| example-com | 12 | 12 | 0 | 27 | 42 | 87 | 87 | 577 |
| github-raw | 12 | 12 | 0 | 57 | 102 | 211 | 211 | 425733 |
| github-api-repo | 12 | 12 | 0 | 259 | 329 | 388 | 388 | 6091 |

- Rate limits observed: minimum core remaining 5000, minimum search remaining 25.
- Raw repository file reachable: yes.
- Services recommended during the hour: 12 (7 recommended, 5 no recommendation).
- Endpoint failures: none.

## Decisions and implementation from these findings

- All probed endpoints stayed reachable; keep the 5-minute cycle and 12-category rotation as the standard hour run.
- Service lookup returned recommendations during the hour; keep them in the atlas as services with unknown commercial terms until reviewed.
- Some service categories returned no recommendation; record them as coverage gaps rather than failures.
- Hourly metrics remain inside the repository as evidence and are refreshed by later hour runs.

- Findings are stored in capabilities/hour-findings.json and capabilities/hour-metrics.json; the atlas dashboard reads the same capability files.

## CLI and harness checks

- [start] `git --version`: ok — `git version 2.56.1`
- [start] `node --version`: ok — `v22.24.0`
- [start] `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- [start] `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798046111},"search":{"limit":30,"used":0,"remaining":30,"reset":1798042571},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798046111},"integration_manifest":{`
- [start] `gh repo view knoebody/limitation-audit-lab --json name,visibility,licenseInfo,stargazerCount`: ok — `{"licenseInfo":null,"name":"limitation-audit-lab","stargazerCount":0,"visibility":"PUBLIC"}`
- [end] `git --version`: ok — `git version 2.56.1`
- [end] `node --version`: ok — `v22.24.0`
- [end] `gh --version`: ok — `gh version 2.107.0 (2026-12-10) https://github.com/cli/cli/releases/tag/v2.107.0`
- [end] `gh api rate_limit`: ok — `{"resources":{"core":{"limit":5000,"used":0,"remaining":5000,"reset":1798049711},"search":{"limit":30,"used":0,"remaining":30,"reset":1798046171},"graphql":{"limit":5000,"used":0,"remaining":5000,"reset":1798049711},"integration_manifest":{`
- [end] `gh repo view knoebody/limitation-audit-lab --json name,visibility,licenseInfo,stargazerCount`: ok — `{"licenseInfo":null,"name":"limitation-audit-lab","stargazerCount":0,"visibility":"PUBLIC"}`
