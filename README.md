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
