# Limitation Audit Lab — Report

Captured 2026-12-23 on an iPhone WebKit runtime in FreeMilk. The registry is `registry/limitations.json`; raw evidence is under `results/`; the user handoff is `ESCALATIONS.md`. This is a black-box audit: a limit is "confirmed" only when a control passed and the claim was observed repeatedly (E2+). Device-identifying values were withheld for public release; see `PRIVACY.md`.

## Summary

- 42 limitation entries across 9 classes.
- Evidence: **11 confirmed**, **22 conditional**, **8 unobservable**, **1 refuted**.
- Grades: **2 E3**, **11 E2**, **6 E1**, **23 E0**.
- 19 entries have some runtime observation. The other 23 are contract-only or deliberately unobservable, so this audit does **not** claim to have proven the complete limit surface.
- The 11 confirmed entries are scoped paths, the 100-match search default, the 500-match search cap, the binary/2 MB/`.git` skip, the no-overwrite guard, public-only HTTPS access, the 60,000-character web-fetch window, the JS-less `web_fetch` behavior, the eight-tab cap, viewport variability, and the last-tab close rule.
- The documented 2,000-line `read_file` cap was **refuted**: `limit: 2005` returned 2,005 lines of a 25,322-line file. A simple HTML page URL (`example.com/`) also downloaded successfully, so the broad "page URLs refused" claim did not reproduce; that mixed result is recorded under WEB-04.
- One background probe was run with the single user action: 26 five-second samples over 134.5 s, all `visible`, with no `visibilitychange`. It is **ambiguous** (the user may have stayed, or WKWebView may not report app backgrounding), so APP-01 remains conditional.
- One requested compaction was observed: the compacted summary kept the canary file path and the count of three but lost all three literal canary values (0/3). That is one E1 observation for MEM-02; it was not repeated, and distance-based recall under MEM-05 is still untested.
- Scratchpad operations are proven: create, nested paths, read, search, list, move, and delete all succeeded. The no-project root behavior remains contract/E1 because the no-project state cannot be re-entered without disturbing this project.

## Quantified findings

| Check | Result | Evidence |
|---|---|---|
| Scratchpad | 6/6 operations passed: create, read, search, list, move, delete across nested scratchpad paths | `results/self-battery-2026-12-23.json` |
| File paths outside project/scratchpad | 2/2 rejected; 4/4 inside operations passed | `results/tool-probes.json` |
| Default search matches | 3/3 runs returned exactly 100 and stopped; fixture had 520 eligible lines | `results/tool-probes.json` |
| Maximum search matches | Requested 500 and 600; both returned 500 and stopped; fixture had 520 eligible | `results/tool-probes.json` |
| Long search line | Preview cut at 500 characters; tool reported 740 more characters | `results/tool-probes.json` |
| `read_file` 2,000-line claim | Requested limit 2005, returned lines 1-2005 of 25,322; line 2005 is `bike`; tool offered offset 2006 | `results/self-battery-2026-12-23.json` |
| >2 MB search skip | 3.2 MB file: read line 1 shows `The Project Gutenberg eBook of War and Peace`; searches for `War and Peace` and `the` both returned 0 matches | `results/self-battery-2026-12-23.json` |
| Binary search | 543-byte PNG: 0 matches; 41-byte NUL file: 0 matches and `read_file` calls it binary; text controls match | `results/zero-click-completion-2026-12-23.json`, `results/tool-probes.json` |
| JS-less web page | Same page: `web_fetch` returned the no-script default No; browser returned Yes | `results/zero-click-completion-2026-12-23.json` |
| Download cap | 100 MB direct file refused as larger than 50 MB; small direct files and `example.com/` (577 B HTML) downloaded | `results/zero-click-completion-2026-12-23.json` |
| Six-tab call cap | 6-tab call opened; seven-tab call refused 2/2 with `tabs takes 6 lists at most` | `results/zero-click-completion-2026-12-23.json` |
| Background probe | 26 five-second samples over 134.5 s, all `visible`; no `visibilitychange`; ambiguous, not used to confirm APP-01 | `results/background-probe-2026-12-23.json` |
| Compaction canaries | 0/3 literal canary values retained in the summary; file path and count of three kept | `results/compaction-canaries.json`, `results/compaction-result.json` |
| Existing destination | 2/2 duplicate create/download attempts refused; first writes succeeded | `results/tool-probes.json` |
| Web fetch window | 581,601-character source; first call returned characters 0–60000; offset 570000 reached the tail | `results/tool-probes.json` |
| Local/private network | 2/2 tools refused local addresses; public controls loaded | `results/tool-probes.json` |
| Browser tabs | `1/8 -> 7/8 -> 8/8`; ninth open reported as tab 9 but header stayed `8/8` and tab 1 disappeared; seven extra-tab closes succeeded; last tab would not close | `results/self-battery-2026-12-23.json` |
| Browser geometry | Two distinct viewport sizes appeared across three calls; dpr 3 each time (exact sizes withheld) | `results/self-battery-2026-12-23.json` |
| Browser runtime | 577-byte same-origin fetch in 35 ms; 4,096-byte data URL fetch; Worker echo 42; WASM valid; IndexedDB put passed; WebGL2 present | `results/environment-2026-12-23.json` |
| Storage estimate | Quota about 10.3 GB; small usage at capture (exact bytes withheld) | `results/environment-2026-12-23.json` |
| JavaScript compute | Three 1,000,000-iteration loops: 14, 10, 9 ms | `results/environment-2026-12-23.json` |
| No local shell | No shell tool in the schema; browser eval supplied the executable runtime | `results/environment-2026-12-23.json` |

## Coverage matrix

| ID | Limitation in one line | Status | Grade | Basis / workaround |
|---|---|---|---|---|
| WS-01 | Paths outside this project and scratchpad are rejected | confirmed | E2 | 2 negatives + controls; use project/scratchpad |
| WS-02 | A no-project chat starts rooted at scratchpad | conditional | E1 | Pre-project listing; create project for more reach |
| WS-03 | Documented 2,000-line `read_file` cap | refuted | E1 | Limit 2005 returned 2005 of 25,322 lines; no hard cap shown |
| WS-04 | `search_files` defaults to 100 matches | confirmed | E2 | 3/3 runs; set `max_results` |
| WS-05 | `search_files` caps at 500 matches | confirmed | E2 | 500 and 600 both stop at 500; narrow search |
| WS-06 | Long search lines are shortened | conditional | E1 | 500-char preview + 740 omitted; use `read_file` |
| WS-07 | Binary, >2 MB, and `.git` are skipped by search/listing | confirmed | E2 | NUL binary classified by read_file; 3.2 MB skip has line-1 control; .git listing empty |
| WS-08 | `list_files` caps at 1,000 entries | conditional | E0 | Small listing control; narrower globs |
| WS-09 | `create_file` and `download_file` refuse existing paths | confirmed | E2 | 2/2 refusals + 2 first-write controls; delete or overwrite |
| EX-01 | No local shell; browser JS is the runtime | conditional | E1 | Eval/worker/WASM worked; keep work in browser or CI |
| EX-02 | Remote shell via GitHub Actions needs repo/push/account | conditional | E0 | Not run; user-authorized workflow |
| BR-01 | Browser and web fetch reject local/private HTTPS | confirmed | E3 | 2 instruments refuse; public controls load; host publicly |
| BR-02 | Browser keeps at most 8 tabs; a ninth evicts the oldest | confirmed | E2 | Ninth open left 8 tabs and tab 1 disappeared; close extras |
| BR-03 | CAPTCHA cannot be passed by the assistant | unobservable | E0 | Contract; user solves in tab |
| BR-04 | Multi-tab work is bounded to 6 per call; background pages can be static | conditional | E2 | 7-tab call refused 2/2; 6-tab accepted; background rendering untested |
| BR-05 | User shares and can move the browser | unobservable | E0 | Not run; re-read page after user actions |
| BR-06 | Viewport geometry is not fixed | confirmed | E2 | Two distinct viewport sizes across three calls; measure each call |
| BR-07 | The browser will not close its last tab | confirmed | E2 | 7 closes passed; last close failed; keep a spare tab |
| WEB-01 | `web_fetch` returns at most 60,000 characters per call | confirmed | E2 | 581,601-source + offset test; page with `offset` |
| WEB-02 | `web_fetch` does not run scripts | confirmed | E3 | Same page: web_fetch default No, browser Yes |
| WEB-03 | `web_fetch` output does not expose final URL/redirects | conditional | E0 | Not run; use an independent URL observer |
| WEB-04 | `download_file` caps at 50 MB; page-URL refusal is not general | conditional | E2 | 100 MB refused; small files and example.com HTML downloaded; 404 failed |
| MEM-01 | Exact context, token, and call budgets are unexposed | unobservable | E0 | No meter; treat any number as an estimate |
| MEM-02 | Compaction is user-requested and can lose detail | conditional | E1 | One requested compaction; 0/3 literal canary values retained; path and count kept |
| MEM-03 | A new chat does not inherit this transcript | conditional | E0 | Not run; save durable facts to project files |
| MEM-04 | Knowledge cutoff/calibration is not directly observable | unobservable | E0 | Not run; use known-answer quiz |
| MEM-05 | Long-context recall threshold is unknown | unobservable | E0 | Manual canary protocol; compaction lost all 3 literals; distance untested |
| APP-01 | Background continuation depends on iOS not stopping the chat | conditional | E0 | One probe ran 134.5 s with 26 visible samples and no visibilitychange; ambiguous |
| APP-02 | Dynamic Island is not Live Activity; notifications depend on settings | conditional | E0 | Not run; manual observation |
| APP-03 | Multiple chats, pause/steer, and device load affect scheduling | conditional | E0 | Not run; user-assisted protocol |
| APP-04 | Run exists only in a repo project and greys while working | conditional | E0 | UI not probed; project state confirmed |
| APP-05 | User can pause or steer mid-turn; timing is unknown | unobservable | E0 | Not run; keep state in files |
| PERM-01 | Another project needs user approval | conditional | E0 | No second project used; ask before relying on it |
| PERM-02 | Private GitHub access and repo creation need sign-in/user action | conditional | E0 | Not run; user-authorized GitHub step |
| PERM-03 | MCP servers must be remote HTTPS; no local command servers | conditional | E0 | Not run; remote endpoint needed |
| PERM-04 | Calendar, Photos, Reminders, Contacts, Location, and API integrations need consent/keys | conditional | E0 | Not run; user setup required |
| POL-01 | Commits/branches/pushes happen only when the user asks | conditional | E0 | No commit/branch/push performed; check status first |
| POL-02 | Credentials are user-supplied and must not be committed | conditional | E0 | No secrets used; flag any before committing |
| POL-03 | Hidden policy/safety internals cannot be probed without adversarial risk | unobservable | E0 | Not attempted; declared boundaries only |
| POL-04 | Plan mode refuses project writes | conditional | E1 | One create_file refused; file absent after plan mode ended; no repeat |
| OBS-01 | Tool runtime, hidden instructions, and model weights are not visible | unobservable | E0 | No introspection tool; behavioural evidence only |
| OBS-02 | Results are a dated device/app/web snapshot | conditional | E0 | One session; re-run after updates |

## Validation notes

- Positive controls passed for path scope, scratchpad file operations, file read/write, public HTTPS fetching, browser JavaScript, storage, Worker, WebAssembly, IndexedDB, and image reading.
- Negative controls used documented boundaries: parent/absolute paths, 101st and 501st search matches, local addresses, duplicate destinations, a 404 URL, a 100 MB download, a seven-tab call, the 9th tab, and a final-tab close.
- Search defaults were repeated three times; the 500 cap, the 6-tab call cap, the 8-tab cap, the 9th-tab eviction, the final-tab rule, and the two network instruments were checked independently.
- The 3.2 MB search skip used a reader control on line 1; the NUL fixture was independently classified as binary by read_file; the PNG-only decoding confound is removed. The seven-tab refusal occurred twice; the six-tab control succeeded earlier.
- `web_fetch` and the browser saw the same public page differently: web_fetch returned the no-script default **No**, the browser returned **Yes**.
- The background probe is ambiguous: its timer and chat ran continuously for 134.5 s, but there was no hidden state or visibilitychange. It does not confirm APP-01.
- Compaction was observed once: after the plan approval served as the user's request, the compacted summary retained the canary file path and the count of three but none of the three literal canary values. It was not repeated.
- One limitation assertion was refuted: the documented 2,000-line `read_file` cap. The broad download page-URL refusal also did not reproduce. Several ordinary capabilities were verified (scratchpad operations, browser APIs, localStorage persistence, image reads, move/delete); those are workarounds, not limitations.

## Open tests and manual work

`results/manual-status.json` lists 15 pending user-assisted checks: app background/pause/steer, CAPTCHA and shared-browser behavior, remote CI, cross-chat memory, knowledge calibration, long-context recall, and other-project/GitHub/MCP/integration permissions. MEM-02 (compaction) is completed there, and POL-04 (plan-mode refusal) is a recorded single observation rather than pending. `ESCALATIONS.md` is the handoff with exact steps.

The main untested automated boundaries are the 1,000-entry listing cap, the exact 50 MB boundary (a 100 MB direct file was refused; small direct files and example.com HTML downloaded), final-URL/redirect observation, and background-only rendering/script execution. The six-tab per-call limit is settled (6 accepted, 7 refused 2/2); the 2 MB skip has a line-1 reader control and the NUL fixture is independently classified as binary, while the PNG binary skip remains confounded. These are labelled E0 or E1 in the registry rather than confirmed.

## Capability atlas

The capability atlas maps what this chat can do and what it can connect to: `capabilities/atlas.json` (platform tools and connectors), `capabilities/channels.json` (connection channels), `capabilities/enablers.json` (harnesses, models and AI enablers), plus sweep-generated `capabilities/discovered.json`, `capabilities/licenses.json` and `capabilities/reverse-engineering-queue.json`. `scripts/sweep.mjs` fills the discovered and licence files from GitHub, npm, SPDX, the FreeMilk services lookup and Actions CLI checks; `scripts/hour.mjs` runs the hour-long probe. The dashboard shows the atlas live. Findings and decisions are recorded in `reports/session-report.md` and `reports/hour-run-report.md`.

## Caveats

- This cannot prove hidden token/context budgets, model weights, tool implementation, safety-policy internals, or another chat's state.
- App background behavior, notifications, Dynamic Island, permissions, and cross-chat memory require the user or a fresh chat.
- Results are specific to this device, account, viewport, public pages, FreeMilk version, and 2026-12-23 snapshot; re-run after updates.
- Public-release copy: device-identifying values (exact user agent, viewport sizes, storage bytes, capture timestamps and OS build) are withheld in the project files; see `PRIVACY.md`.
