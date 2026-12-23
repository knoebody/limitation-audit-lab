# Public-release privacy notes

This repository is a public snapshot of the Limitation Audit Lab. Before publishing, device-identifying values were withheld from the project files so the audit's findings stay intact without carrying a device fingerprint. The unredacted originals are kept in the chat's private scratchpad at `/scratchpad/limitation-audit-private/`, outside this repository.

## What was withheld

- The full browser user-agent string (OS build and mobile build tokens).
- Exact viewport dimensions; the finding that geometry varies and the dpr value (3) are kept.
- Exact storage quota and usage byte counts; about 10.3 GB is kept.
- Exact capture timestamps and the exact OS version string; the date 2026-12-23 is kept.

Kept unchanged: every limitation claim, status, grade, metric, count, evidence grade, canary value (random test strings), fixture content (public-domain or public-license downloads), and the public URLs used for probes.

## What this repository does not contain

No name, email address, phone number, postal address, location, credentials, API keys, cookies, chat transcript, or private-network URL. Evidence comes only from public pages and public raw files (example.com, Project Gutenberg, public GitHub raw files, PokeAPI sprites).

## What a public GitHub repository still shows

- The owner account and the repository URL (the account handle is public).
- Commit author metadata as recorded by GitHub and the app's git tooling.
- GitHub Actions logs, if enabled.

## Guarding the scrub

`scripts/validate.mjs` checks the audit's consistency and fails CI if a withheld literal reappears in a project text file. Run it locally with `node scripts/validate.mjs`.
