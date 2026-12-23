# Session report — capability atlas, sweep and hour run

Date: 2026-12-23. Scope: the capability atlas work in this chat, the automated sweep runs, the inspector and preview checks, and the 60-minute hour run on GitHub Actions.

## How the hour was spent

The timed hour was one GitHub Actions job: the hour step ran from 16:15:10 to 17:15:11 UTC (3600.7 s; the whole job 16:15:07 to 17:15:15), in 12 cycles at 300 s each, with 72 timed requests (6 per cycle):

- GitHub rate-limit read with the Actions token.
- FreeMilk services lookup, rotating through 12 categories: database, email, payments, authentication, file storage, ai api, search, maps, analytics, messaging, scheduling, weather.
- npm registry search, rotating through 6 queries: reverse engineering cli, rea reverse engineering, mcp server, agent skills, llm harness, ai model gateway.
- example.com baseline fetch.
- the repository's raw `capabilities/discovered.json`.
- the GitHub repository API for this repository.

Around the hour: three capability sweeps (16:09, 16:13 and 16:30 UTC; 85–89 s each); query refinement after the first sweep; one website-inspector probe on example.com; two private-preview publishes and page checks (16:25–16:33 UTC); programmatic filter tests; read-only state checks (API keys, projects, plans, haptics); the scrub fix caught by the redaction guard; the preview stat fix; and the writing of the atlas, channels, enablers, licence rules, queue and this report.

## What was learned

### Hour run (12 cycles, 72 probes, 0 failures)

| Source | Samples | OK | Min ms | Avg ms | P95 ms | Max ms | Avg bytes |
|---|---|---|---|---|---|---|---|
| github-rate-limit | 12 | 12 | 180 | 217 | 279 | 279 | 1,232 |
| services-lookup | 12 | 12 | 1,783 | 2,941 | 4,690 | 4,690 | 529 |
| npm-search | 12 | 12 | 163 | 484 | 853 | 853 | 1,134 |
| example-com | 12 | 12 | 27 | 42 | 87 | 87 | 577 |
| github-raw | 12 | 12 | 57 | 102 | 211 | 211 | 425,733 |
| github-api-repo | 12 | 12 | 259 | 329 | 388 | 388 | 6,091 |

- Rate limits stayed healthy with the Actions token: core remaining stayed 5000; search remaining fell to 25 of 30 once and recovered; no 403 or 429 appeared.
- The services lookup is the slowest channel (avg 2.9 s, max 4.7 s) and varies between calls: the sweep run returned 6 recommendations for 12 categories, the hour run 7. The `search` category returned "no recommendation" in the sweep but returned Webz.io News Search API during the hour. Recommendations are samples, not guarantees; a no-recommendation reply is not a permanent gap.
- The raw repository file stayed reachable in every cycle (12/12) at about 425 KB, and the repository API in every cycle (12/12), so public evidence reads from Actions are stable.
- CLI on the runner: git 2.56.1, node v22.24.0, npm 10.9.9, gh 2.107.0, Python 3.14.4. `gh repo view` reports the repository as PUBLIC and `licenseInfo: null`.

### Sweep findings

- Latest sweep: 194 software items, 6 services and 22 queued for reverse engineering; 159 allowed, 13 allowed-with-obligations, 0 restricted, 0 not-allowed and 28 unknown (22 code items plus 6 services); 200 discovered items in total. The SPDX list has 740 licences, 25 of them non-commercial-like. No non-commercial licence appeared in the searched GitHub/npm sample; unknown licence metadata is the main reason code is queued.
- Discovery counts move between sweeps because the searches are live (201 items and 27 queued in the first run; 194 and 22 after refinement; the preview showed 269 and later 268 capabilities). Treat every count as a snapshot of the run that wrote the file.
- The first sweep's `rea in:name` query matched names containing the letters "rea" (for example react/react); topic filters removed that noise.
- Service lookup coverage: the reply "No service to recommend for this. Choose one from what you know." is now recorded for every category, so recommendations and gaps are both visible.
- GitHub reports no licence for this repository, so the repository's own content currently has unknown commercial-use status.

### Preview, scrub and capability probes

- The private preview loaded and rendered: title "Limitation Audit Lab", all sections present, 42 of 42 registry entries, 269 of 269 capabilities at that snapshot, 22 queue cards, 15 pending checks and 1 recorded, with no error banners or script errors.
- The preview check exposed two dashboard problems: the commercial-use tiles summed to 221 of 269 because platform entries had no tile, and the Discovered tile counted only repository, package and service kinds. After the fix and republish the tiles were 269 entries, 21 channels, 201 discovered, 22 RE queue, 159 allowed, 25 obligations, 0 restricted/NC, 37 unknown and 48 platform, with the commercial tiles plus platform summing to 269. The queue heading now shows its count.
- Programmatic filter checks passed: registry status confirmed gave 11 of 42 entries and 11 cards; registry search "download" gave 2 of 42; capability kind channel gave 21 of 269 and 21 cards; capability commercial use unknown gave 37 of 269; clearing restored 42 of 42 and 269 of 269 and hid the Clear button.
- The redaction guard caught the phone viewport pair in the inspector result after one push; the pair was replaced by "viewport sizes withheld" and validation passed. The guard now checks the original capture timestamp prefixes and leaves generated sweep and hour files out of the scan.
- The hour run's progress-commit function failed to stage because it included a report file that did not exist until the last cycle; no mid-run progress commits appeared, though the final report and metrics were committed when the run completed.
- Read-only state: 0 API keys, 1 project (this one), 2 plans (One-Action Test Finish and Limitation Audit Lab) and 0 haptics.
- The website inspector works on public pages and returned a written report with a saved screenshot; a plain text fetch of the same page missed the script-built content.

## Decisions and implementation from these findings

1. Built the capability atlas and dashboard view: `capabilities/atlas.json` (37 platform capabilities and connectors), `capabilities/channels.json` (21 channels), `capabilities/enablers.json` (10 harnesses, models and enablers), with the sweep-generated `discovered.json`, `licenses.json` and `reverse-engineering-queue.json` merged into the same filterable view.
2. Replaced substring queries with topic filters for REA, reverse-engineering CLI, agent skills, Claude skills, MCP and model-context-protocol searches in `scripts/sweep.mjs`; the next sweep dropped the noisy matches.
3. Added `service_coverage` to the sweep and service outcome fields to the hour run, so every service-lookup category records either a recommendation or its exact no-recommendation reply. Decisions: keep services with unknown terms in review rather than in the reverse-engineering queue, and treat recommendations as samples because results vary between calls.
4. Added and tested the previously unmapped capabilities: `inspect_website` (CH-21, CAP-34), `publish_preview` (CAP-35), `set_repo_type` (CAP-36) and `generate_icon` (CAP-37), with the probe records in `results/capabilities-probes-2026-12-23.json`.
5. Fixed the preview stat reconciliation and queue heading: added a Platform tile, counted discovered items by their sweep source, and showed the queue count.
6. Fixed the scrub leak and scoped the redaction guard: the viewport pair is withheld, generated files are excluded from the literal scan, and the guard targets the original capture timestamp prefixes.
7. Fixed `commitProgress` in `scripts/hour.mjs` to stage only files that exist; also made the hour run and report replace the repository slug with `<repository>`, and scrubbed the slug out of the committed hour metrics and hour report so the account handle stays out of project text (the public repository URL itself still shows it).
8. Kept the 5-minute cycle and 12-category rotation as the standard hour run: all probed endpoints stayed reachable and the token limits stayed ample.
9. Left this repository's licence unset and flagged it: GitHub reports no licence, so commercial-use status of the repository content is unknown until a licence is chosen.
10. Kept missing integrations and user-assisted checks open: no API keys, MCP servers or iPhone integrations were added, so those capabilities stay marked needs-user rather than assumed.

## Still open

- Public discovery covers GitHub search, npm search, the SPDX list and the services lookup; PyPI, crates.io, private or closed software and unindexed repositories are not enumerated.
- App skills, MCP servers, web APIs, API keys and iPhone integrations need the user; nothing has been enabled.
- CAPTCHA, user moves in the shared browser, pause/steer, Dynamic Island, notifications and real background runs remain user-assisted; background evidence is still ambiguous.
- This repository has no licence file yet, and the account handle is visible through the public repository URL.
