# Limitation Audit Lab

This project is a black-box audit of the assistant's operating limits in this FreeMilk chat: file/workspace reach, browser and web tools, execution workarounds, memory/context, app background behavior, permissions, and policy gates.

The registry in `registry/limitations.json` is the source of truth. `REPORT.md` is the readable snapshot. `probes/` holds repeatable browser and manual protocols, and `results/` holds captured evidence.

## Run the browser probe

1. In this chat, open a public HTTPS page with `browse` (the probe uses `https://example.com`).
2. Run the code in `probes/browser.js` as the `code` of a `browse` `eval` step on that page.
3. Save the returned JSON as a new `results/environment-*.json` and add the capture time.

The probe is self-contained; it needs no project files, accounts, or network service beyond the public page.

## Run the manual protocol

Use `protocols/manual.md` for limits that require the user, a new chat, app backgrounding, or device changes. Record outcomes by entry id in `results/manual-status.json`.

## Status vocabulary

- `confirmed`: repeated, controlled observation at evidence grade E2 or better.
- `conditional`: declared in the contract, observed once, or dependent on a platform/account/user action.
- `unobservable`: hidden internals or no safe way to measure from inside the chat.
- `refuted`: an expected limitation did not reproduce.

Evidence grades: E0 = contract only; E1 = single observation; E2 = repeated controlled observation; E3 = reproduced with more than one instrument.

## Validate and publish

- `index.html` is the publish entry point for the plain-files web app; it reads the registry and manual status live.
- GitHub Actions runs `node scripts/validate.mjs` on every push to check JSON validity, registry/report counts, evidence paths, index links and the public-release scrub.
  Run the same check locally with `node scripts/validate.mjs` after editing the audit.
- Device-identifying values were withheld for public release; see `PRIVACY.md`.

## Capability atlas

- `capabilities/atlas.json` holds the platform capabilities and connectors; `capabilities/channels.json` lists every connection channel; `capabilities/enablers.json` catalogues harnesses, models and AI enablers.
- `scripts/sweep.mjs` discovers connectable software, services and licences (GitHub, npm, SPDX, FreeMilk services lookup, Actions CLI checks) and writes `capabilities/discovered.json`, `capabilities/reverse-engineering-queue.json`, `capabilities/licenses.json` and `reports/atlas-sweep-report.md`. Run it locally with `node scripts/sweep.mjs`; GitHub Actions runs it on every push.
- `scripts/license.mjs` classifies licences into allowed, allowed-with-obligations, restricted, not-allowed and unknown; code without commercial permission goes to the reverse-engineering queue.
- `scripts/hour.mjs` runs the hour capability test (GitHub rate limits, service lookup, npm search, raw repository reads) and writes `capabilities/hour-metrics.json`, `capabilities/hour-findings.json` and the hour reports. Pushing a change to `capabilities/hour-trigger.txt` starts it in GitHub Actions.
- The dashboard reads all of these files live; the report and raw files stay under `reports/` and `capabilities/`. The hour-run findings and decisions are in `reports/session-report.md` and `reports/hour-run-report.md`.

## Supercomputer stack kit

`supercomputer/` holds a minimal single-PC Windows 11 + NVIDIA local AI stack: a machine-readable graph of clubs, prerequisites, dependencies, parents, children and licences (`supercomputer/stack.json`), a Docker Compose stack for the CPU services, a Windows installer (`supercomputer/install.ps1`), a WSL2 provisioning script and a README. The graph and deployment kit cover chat/RAG, coding agents, automation, multi-agent orchestration, social media and media generation using commercially usable open-source software. Run `node scripts/validate-stack.mjs` locally; the stack workflow checks the graph, Compose file, shell scripts and the Windows installer dry run on every push.
