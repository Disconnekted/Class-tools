# Class tools: rules for every session

Public site: GitHub Pages https://disconnekted.github.io/Class-tools/ (this repo, `main`, root). Owner: Joseph McLaren, all rights reserved (see LICENSE). Keep the copyright header and footer in every page.

## What lives here
- `gradesheet.html`: the Class Gradesheet (Day by day, Whole sheet, Homework). **Built file.** Source parts are in the project files `gradesheet-handover/source/` (head, body, app, ipad, hw, out, tour, plus `hwglue.js`, `hwdata.js`) and `build.sh`. Change the source and rebuild, never only this file, or the next build overwrites the fix.
- `topia-helper.html` + `topia-helper.min.js` + `topia-helper-version.json`: TOPIA Helper bookmarklet and its setup page. Build it from `gradesheet-handover/source/mkext.sh` (Copy students code is in `copy-students.js` there); never patch `topia-helper.min.js` by hand, or the next build drops it (happened with v112-v115). When `topia-helper.min.js` changes, re-embed it in the setup page's `<script type="text/plain" id="bmsrc">` (works offline / from file://).
- `name-tags.html`: offline copy of Joseph's own Name Tag Generator (his repo). Re-sync from his site; don't restyle it (no forced Paper look, dark mode stays).
- `lesson-plan-builder.html` + `lesson-planner-sw.js`: redirect only. Lesson Planner moved to its own repo Disconnekted/lesson-planner (https://disconnekted.github.io/lesson-planner/). The old worker clears its cache and unregisters. Make Lesson Planner changes there, not here.
- `sw.js`: offline cache for the Home Screen app. Bump `VERSION` whenever a cached file changes.
- **Not here:** Class Prep Station (`class-prep.html`) is download-only (Grade Prep Station.zip in project files) because it bundles word tests. Word tests, answer keys, monthly tests, syllabi and class or student data must never be pushed to this public repo.

## Product rules
- iPad first (most teachers), PC second. Keep taps and typing minimal. Test at iPad size.
- Every UI string needs a Korean version (hotkey L / 한 button). Copied homework text stays English.
- Must work standalone, offline and from file:// (no claude.ai-only APIs, libs are local in `libs/`).
- Paper look is the only theme; dark mode stays.
- Every gradesheet supports adding/removing students mid-semester and has a Room field.
- Changing a class's subject asks first, then converts and keeps as much data as possible.
- Score maximums: Participation /10, vocab tests /10, TOEFL Vocab /25, Grammar and Writing vocab /100, L1/L2 Grammar also an Idioms (숙어) Test /10 (TOPIA group `idioms`), Language Arts /20.
- Never generate word tests; only serve the teacher's own files.

## Working rules
- Explore first; post a plan and wait for John's OK before big changes. Small safe fixes can go ahead.
- Other project threads edit these files: work on your own branch, coordinate before touching their areas.
- Files on iPad/iPhone go through `saveFile`/`saveFiles` (share sheet with the file itself; PDFs pre-made by `cachedPDF` so the tap does not expire; no pop-up boxes, John 2026-12-30). Never use a bare blob download link there: the Home Screen app shares the blob address as a dead github.io link (404).
- Verify before reporting: no console errors, screenshots at iPad size and in Korean.
- After any change to a bundled file, the Prep thread re-bundles Grade Prep Station.zip.
- When a mistake recurs, add a rule here and to project memory.
