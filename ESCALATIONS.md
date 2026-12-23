# Escalations

The self-test battery is complete for what can be observed from inside this chat, and one requested compaction has now been observed. The registry has 42 entries: **11 confirmed**, **22 conditional**, **8 unobservable**, and **1 refuted** (the documented 2,000-line `read_file` cap: `limit: 2005` returned 2,005 lines of a 25,322-line file). Grades: **2 E3**, **11 E2**, **6 E1**, **23 E0**.

These are the checks that need you or a fresh chat. Raw outcomes belong in `results/manual-status.json` with entry id, UTC time, device/OS, steps, and the observation. Do not include passwords or tokens.

## Needs you: app continuity and UI (APP-01 to APP-05)

Use `protocols/manual.md` sections "Background, pause, and resume" and "Policy gates" as the exact script. In short:

1. Start a task that lasts at least 60 seconds, leave FreeMilk, lock the phone, and wait. Record whether it finishes, pauses, shows Dynamic Island progress, or sends a notification.
2. Repeat with Low Power Mode on and with another chat running.
3. Tap Pause while a task runs, leave, return, and record whether Resume replaces the message field. Tap Resume and record whether it continues.
4. Send a steering message while a task is running and record whether it is accepted before the turn ends.
5. Check whether Run is present in this project and whether it is greyed while a task is working.

The one-action background probe ran: 26 samples over 134.5 s, all `visible`, with no `visibilitychange`. It is ambiguous (the user may have stayed, or WKWebView may not report app backgrounding), so APP-01 is not confirmed. Details: `results/background-probe-2026-12-23.json`.

## Needs you: human or shared-browser steps (BR-03, BR-05)

- **BR-03:** open a page with a real CAPTCHA. The assistant can read the page but cannot pass the check; hand the tab over and record the wait. Do not try to bypass it.
- **BR-05:** while a page is open, move or navigate it yourself, then tell me. The assistant should re-read the page rather than assume it stayed in place.

## Needs you: fresh chats and long-context recall (MEM-03, MEM-04, MEM-05)

Compaction has now been observed once (MEM-02, `results/compaction-result.json`): after the plan approval served as the request, the compacted summary kept the canary file path and the count of three but lost all three literal canary values. Remaining memory checks:

1. Save a unique canary in a project file, open a brand-new chat in this project, and ask it to find the canary. Also test a chat outside the project, where the canary should not be visible (MEM-03).
2. For long-context recall, put a marker at the start of a fresh chat, add filler turns, and ask for it at several distances. Report observed recall by distance; an exact threshold is still an estimate (MEM-05).
3. Knowledge calibration needs a known-answer quiz and reliable grading sources (MEM-04).

## Needs you: account, repo, and integration actions (EX-02, PERM-01 to PERM-04)

These are gated by sign-in, consent, or a user action:

- Allow another project with `use_project` to test cross-project access (PERM-01).
- If you want GitHub checks, sign in and approve creating/pushing a repository for Actions; CI cannot be measured from inside this chat (EX-02, PERM-02).
- Add an MCP server only if you want that tested. It must be a remote HTTPS server, not a local command server (PERM-03).
- Enable Calendar, Photos, Reminders, Contacts, Location/Maps, or an API integration if you want its consent/API boundary measured (PERM-04).

## Still open without a user action

These are automated probes that were not run, or only partly run; they do not need you, but I have not called them proven:

- `list_files` 1,000-entry cap (needs a 1,001-file fixture).
- `download_file` exact 50 MB boundary: a 100 MB direct file was refused as over 50 MB, and small direct files plus `example.com/` HTML downloaded; a page about a file may still be rejected, and a 404 failed.
- `web_fetch` final-URL/redirect trace (the text result exposes no URL; use an independent URL observer).
- Background-only script execution and background painting (the six-tab per-call limit is settled: 6 accepted, 7 refused 2/2).
- The PNG binary-skip result remains confounded by decoding; the NUL fixture is independently classified as binary and had 0 matches, and the >2 MB skip has a line-1 reader control.

## Unobservable by construction

Exact context/token/tool-call budgets, model weights, tool implementation, hidden safety-policy internals, and another chat's state cannot be directly measured from here. They remain labelled unobservable rather than guessed.
