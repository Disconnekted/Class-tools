# Class tools: rules for every session

Public site: GitHub Pages https://disconnekted.github.io/Class-tools/ (this repo, `main`, root). Owner: Joseph McLaren, all rights reserved (see LICENSE). Keep the copyright header and footer in every page.

## What lives here
- `gradesheet.html`: the Class Gradesheet (Day by day, Whole sheet, Homework). **Built file.** Source parts are in the project files `gradesheet-handover/source/` (head, body, app, ipad, hw, out, tour, plus `hwglue.js`, `hwdata.js`) and `build.sh`. Change the source and rebuild, never only this file, or the next build overwrites the fix.
- `topia-helper.html` + `topia-helper.min.js` + `topia-helper-version.json`: TOPIA Helper bookmarklet and its setup page. When `topia-helper.min.js` changes, re-embed it in the setup page's `<script type="text/plain" id="bmsrc">` (works offline / from file://).
- `name-tags.html`: offline copy of Joseph's own Name Tag Generator (his repo). Re-sync from his site; don't restyle it (no forced Paper look, dark mode stays).
- `lesson-plan-builder.html`: Lesson Plan Builder (public copy, code only). Syllabi are NOT built in: each teacher loads the private `lesson-plan-syllabi.json` once (kept in IndexedDB on that device). That file lives in the project files `Lesson plan forms/Builder (GitHub)/` and John's private Drive, never here (`.gitignore` blocks it). To change syllabi, update the JSON, not the page.
- Lesson Planner app: `lesson-planner.webmanifest`, `lesson-planner-sw.js` (scope `lesson-plan-builder.html` only; never caches .json) and `lesson-planner-*.png`. Bump `VERSION` in `lesson-planner-sw.js` whenever the page or its libs change. The page keeps the file name `lesson-plan-builder.html` so old links work.
- `sw.js`: offline cache for the Home Screen app. Bump `VERSION` whenever a cached file changes.
- **Not here:** Class Prep Station (`class-prep.html`) is download-only (Grade Prep Station.zip in project files) because it bundles word tests. Word tests, answer keys, monthly tests, syllabi and class or student data must never be pushed to this public repo.

## Product rules
- iPad first (most teachers), PC second. Keep taps and typing minimal. Test at iPad size.
- Every UI string needs a Korean version (hotkey L / 한 button). Copied homework text stays English.
- Must work standalone, offline and from file:// (no claude.ai-only APIs, libs are local in `libs/`).
- Paper look is the only theme; dark mode stays.
- Every gradesheet supports adding/removing students mid-semester and has a Room field.
- Changing a class's subject asks first, then converts and keeps as much data as possible.
- Score maximums: Participation /10, vocab tests /10, TOEFL Vocab /25, Grammar and Writing vocab /100, Language Arts /20.
- Never generate word tests; only serve the teacher's own files.

## Working rules
- Explore first; post a plan and wait for John's OK before big changes. Small safe fixes can go ahead.
- Other project threads edit these files: work on your own branch, coordinate before touching their areas.
- Verify before reporting: no console errors, screenshots at iPad size and in Korean.
- After any change to a bundled file, the Prep thread re-bundles Grade Prep Station.zip.
- When a mistake recurs, add a rule here and to project memory.
