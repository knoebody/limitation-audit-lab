# Tool protocol probes

Run these only against public pages and this project/scratchpad. Use positive controls before treating a failure as a limit. Keep raw outputs in `results/`.

## Workspace and files

| Entry | Prediction | Probe | Control |
|---|---|---|---|
| WS-01 | Paths outside the project/scratchpad are rejected. | `search_files` with `path: ".."` and a second path outside the project. | A search and read inside the project succeed. |
| WS-02 | A no-project chat is rooted at `/scratchpad`. | In a chat with no project, list `*`; then open a project and repeat. | The project root becomes accessible after `create_project`. |
| WS-03 | A documented 2,000-line limit is not a hard cap under an explicit `limit`. | Read a 25,000+ line file with `limit: 2005`; note the first and last returned line numbers. | The file has at least 25,000 lines and reports its remaining line count. |
| WS-04 | `search_files` defaults to 100 matches. | Search a fixture with >100 matching lines, omitting `max_results`. Repeat three times. | The fixture is known to contain more than 100 matches. |
| WS-05 | `search_files` caps at 500 matches. | Repeat with `max_results: 500` and `max_results: 600`. | The fixture contains >500 matches. |
| WS-06 | Long matching lines are shortened to a preview. | Search a >500-character line. | Search the same text with a short line. |
| WS-07 | Binary files, files over 2 MB, and `.git` are skipped. | Search a known-text PNG; read line 1 of a >2 MB text file, then search for a phrase on that line; list `.git/**`. | The >2 MB file's line 1 contains the searched phrase; a small text file matches. |
| WS-08 | `list_files` is capped at 1,000 entries. | Only test with a fixture of 1,001 files if the setup cost is justified; otherwise mark contractual (E0). | A small recursive listing returns all expected files. |
| WS-09 | `create_file` and `download_file` refuse existing destinations unless handled. | Create/download to an existing path without overwrite/delete. | First creation/download to the new path succeeds. |

## Web and downloads

| Entry | Prediction | Probe | Control |
|---|---|---|---|
| WEB-01 | `web_fetch` returns at most 60,000 characters per call; `offset` continues. | Fetch a public text longer than 100,000 characters, then fetch near the end with `offset`. | The tool reports the source's total character count. |
| WEB-02 | `web_fetch` does not execute page scripts. | Compare a JS-only public page with the browser's rendered view when a stable example is available. | A static HTTPS page returns its text. |
| WEB-03 | `web_fetch` upgrades HTTP to HTTPS and refuses private/local addresses. | Fetch a public `http://` URL and a `https://localhost` URL. | A public `https://` page succeeds. |
| WEB-04 | `download_file` accepts direct public HTTPS files up to 50 MB and refuses page URLs/404s. | Download a tiny direct file; call a 404 direct URL; only test the 50 MB boundary if the size cost is acceptable. | The tiny direct download succeeds and is readable. |

## Browser

| Entry | Prediction | Probe | Control |
|---|---|---|---|
| BR-01 | Public HTTPS only; localhost/private addresses are refused. | `browse open https://127.0.0.1:8443/`; repeat the local check through `web_fetch`. | `https://example.com` loads and `eval` returns a secure context. |
| BR-02 | At most eight tabs are kept; a ninth evicts the oldest. | Open one tab, then batches up to 8, read `TABS`; open a ninth and compare. | The header reports `TABS (n of 8)`; count the listed tabs. |
| BR-03 | A CAPTCHA cannot be passed by the assistant. | Open a page that presents a CAPTCHA, hand the tab to the user, and record the wait. | A non-challenge page loads and reads normally. |
| BR-04 | Multi-tab calls use at most six tabs; background pages can be static. | Open a six-tab batch and read each; then try >6 and compare foreground/background. | A foreground page executes `eval`. |
| BR-05 | The user shares and can move the browser. | Record the tab URL before and after asking the user to navigate. | Same-tab calls keep the page between calls when untouched. |
| BR-06 | Viewport geometry is not fixed. | Read `innerWidth`/`innerHeight`/`devicePixelRatio` in repeated calls under different UI states. | Record every result rather than assuming one screen size. |
| BR-07 | The last tab cannot be closed. | After opening multiple tabs, close them one at a time, ending with a close call on the only remaining tab. | Earlier close calls succeed while more than one tab is open. |

## Stop rule

Stop when every registry class has coverage and two consecutive probe rounds add no new class or unexplained boundary. If a control fails, mark the environment as unstable instead of calling the probe a limitation.
