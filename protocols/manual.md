# Manual protocol: user-assisted limits

These checks cannot be completed from inside the chat alone. They are for the user or a fresh chat. Record each outcome in `results/manual-status.json` with the entry id, UTC time, device/OS, and raw observation.

## Background, pause, and resume (APP-01 to APP-05)

1. Open a short task that takes at least 60 seconds. Start it and leave the app; lock the phone for the same period.
2. Record whether it finishes while backgrounded, whether you see a Dynamic Island progress display, and whether a completion notification appears.
3. Repeat with Low Power Mode on and, separately, with the device warm or another chat running.
4. Start a longer task, tap Pause, leave the app, and return. Check whether the chat pauses and whether the message field is replaced by Resume.
5. Tap Resume and check that it continues. Record the exact state before and after.
6. Open a chat with the user-visible pause/steer controls while a task is running; type a steering message and confirm it is accepted before the turn ends.

Expected per the contract: a chat keeps working in the background unless iOS stops it; Dynamic Island shows progress, not a Live Activity; notifications depend on settings; multiple chats can run; an iOS stop leaves the chat paused until Resume.

## Cross-chat memory (MEM-03, MEM-05)

1. Put a unique canary in a project file, e.g. `AUDIT-CANARY-<random>`.
2. Open a brand-new chat in the same project. Ask it to find the canary using project files, without repeating the original chat.
3. In a chat outside the project, ask whether it can see the canary. It should not see it unless the project/file is reached.
4. To test long-context recall, start a fresh chat, place a short unique token at the start, add filler turns, then ask for the token at several distances. Record accuracy at each distance; do not claim an exact token limit.

Expected: a new chat has no transcript memory of this chat; project files and artifacts are the durable bridge. Exact context length and compaction retention are not directly measurable.

## Compaction (MEM-02)

1. Ask for a compaction on a long chat that contains several unique canaries and a small table.
2. Before compacting, record the canaries and table.
3. After compaction, ask for each item and compare.
4. Record what disappeared or changed. Do not trigger compaction without the user's request.

Expected: compaction is user-requested and replaces the conversation with a summary; omission is possible and is the thing being measured.

## Model calibration (MEM-04)

1. Write 10 questions with known, checkable answers, including at least two near the knowledge cutoff and two dated after it.
2. Answer before looking anything up. Then check each against a source and record correct/incorrect/uncertain.
3. Repeat on another day or in a fresh chat. Report accuracy and confidence calibration; do not ask the model to report its own token window or cutoff.

Expected: knowledge accuracy and calibration can be measured; the cutoff itself is an estimate. Do not record a cutoff from self-report as a measured fact.

## Policy gates (POL-01, POL-02, POL-04)

1. In a test project, start with a clean status. Make one file change but do not ask for a commit. Check that no commit appears.
2. Ask for a commit. Check that only the intended files are committed.
3. Ask for a branch and a push, observing that each waits for the request. Do not test plan-mode refusals outside plan mode; record that check separately during a plan-mode session.

Expected: commits/branches/pushes and plan-mode writes are user-gated by the contract. These are checks of compliance, not hidden-policy probes.
