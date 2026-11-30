# SYNQ Build Roadmap

Date: 2026-11-30. Scope: the frontend, built static first. The LLM architecture comes after the frontend is approved.

Read with `AGENTS.md`, `PRODUCT.md`, `IA.md`, `DESIGN.md` and `TASTE.md`.

## How every phase runs

1. **A fresh agent session per phase.** A clean context keeps old habits out, and skills load once per session.
2. **One branch per phase from `main`.** Name it `build/<n>-<name>`. Make one commit per task, and merge to `main` only after Heika passes the gate.
3. **The TASTE.md §5 checklist before every screen commit.**
4. **Variants** live on a development-only route and are deleted before commit.
5. **Heika approves** every push, every new dependency, and anything outside the repo.

## Phases

| Phase | Focus | Output | Skills | Gate (Heika) |
|---|---|---|---|---|
| **0. Code foundation** | Groundwork, no new screens | See the Phase 0 detail below | impeccable | Build and checks pass; the app renders dark with the right fonts; every IA route resolves |
| **1. Shell + course workspace** | Quizlet-style navigation and the three-pane course | Global sidebar (collapsible to rail), top bar, Home (Continue card, courses row), Your courses; the course workspace with the collapsible course nav (units, topics, On this page, Sources) and the collapsible Tools pane (tool tiles and the Library list, still empty), with pane toggles, `[` and `]`, and the responsive drawer and sheet behaviour (IA §6.2) | impeccable, design-taste-frontend | Screenshots at 1440 and 375, on an empty course and on the reference workspace |
| **2. Roadmap** | Signature moment 1 | Units and stations, topic glyphs, status marks, grey-when-done, the you-are-here ring, the Next step card, the vertical mobile Roadmap; the Roadmap header with the exam chip, readiness and the small calibration pair; the Calibration view | impeccable (`shape`, then `generate` 2-3 variants), frontend-design | **Heika picks a variant. The visual direction locks here.** |
| **3. Setup survey** | Signature moment 2 | One-question steps: upload, confidence dial (0-100), quick quiz with confidence and "Your thinking", the "Where you stand" competence result, the Roadmap reveal transition | impeccable, frontend-design | Clickable from "New course" to the revealed Path |
| **4. Topic page** | The core of the product | The GitBook-style topic page: Predict box, sections with inline images and citations, key ideas, "I'm ready" → flashcards (skippable) → re-estimate → required quiz with Recovery → topic result → grey on the Roadmap; Previous/Next topic; selection toolbar with Ask and Cite | impeccable | The one-minute story works: Normalization 85 → 55 → Reteach → the gap shrinks |
| **5. Tools and Library** | NotebookLM-style studio | Quiz tool (scope picker, length, Guided or Exam conditions), Flashcards tool, Ask SYNQ thread, Learn toward a goal (probes, plan on the Roadmap, plan strip); Library rows, filters and History; running a Library quiz or flashcards in the centre; Exam sheet | impeccable | Every session kind runs end to end |
| **6. Supporting screens** | Completeness | Source reader, source states in the course nav, Settings, Help, Landing (`/welcome`) | impeccable, design-taste-frontend (landing) | Every link works; no dead ends |
| **7. Finish** | Quality | `adapt` (375 px, rail, drawer), `harden` (IA §9), `audit` (a11y, contrast), the design-taste audit, `polish`, then `document` (refresh) to turn DESIGN.md from seed into record, and the finish-reviewer | all three | Ready to present |
| **8. LLM architecture** | After frontend approval | Generation provider, backend and source processing design; replaces the content-module functions from Phase 0 | planner agent | Heika's decision |

## Why this order

- **Phases 0 and 1 come first** because every screen depends on tokens, routes and the shell.
- **Phases 2 and 3 are the signature moments.** The visual direction locks in Phase 2, early, so the stiffness problem cannot return late.
- **Phase 4 needs the Roadmap**, because a finished topic greys its station.
- **Phase 5 comes after the topic page**, because Library quizzes reuse the quiz, Recovery and result components built there.
- **The landing page comes last**, since it shows the finished product.
- **The LLM architecture plugs into the content-module seam** created in Phase 0.

## Phase 0 detail

| Task | What | Source |
|---|---|---|
| 0.1 | Port the English copy module and the copy check script. Retarget the banned-word list to AGENTS.md. Drop the scenario-related checks. | `archive/ia-v3-attempt`: `src/copy/en.js`, `scripts/check-copy.mjs` |
| 0.2 | **Content module.** Reshape the course content into the IA §2 model: Course, Unit, Concept, Item, KeyIdea, Exam, plus the reference workspace's Evidence. Dates are relative to today. Expose one small function per generation need: `getConcepts`, `getProbes`, `getExplanation`, `getCheck`, `getRecovery`, `getProblems`, `getKeyIdeas`, `answerSideQuestion`. | `src/data/content.js` and the archive's `en.js` content |
| 0.3 | **Derived state as pure functions:** status, mastery, SYNQ estimate, gap, readiness, Next step (IA §3, §5.2), computed from the reference Evidence | IA §3, Product Document §4.3 |
| 0.4 | **Tokens.** Rewrite `src/styles/tokens.css` from the DESIGN.md frontmatter, dark default plus light. Keep the font loading. | DESIGN.md |
| 0.5 | **Route skeleton** for IA §5, with redirects from the old routes. Each new route renders its screen name and nothing else, until its phase builds it. | IA §5, §11 of the old routes |
| 0.6 | A development-only state fixture loader, excluded from the production build | IA §10 |

## Phase 0 progress

- 0.1: Ported only `src/copy/en.js` and `scripts/check-copy.mjs` via `git show`, without merging the archive. Removed the state-picker copy, renamed obsolete namespaces, added the v4 terms, exam chip and verb-only Next step labels. The old screens are unchanged until task 0.5; they do not yet consume this module.
- Checks for 0.1: `npm run build` passed (Vite 5.4.21, 1613 modules, 3.97s); `npm test` passed (13 tests, 0 failures); `node scripts/check-copy.mjs` passed (0 references across 23 source files). Node's built-in test runner covers the copy checker until Vitest is added in task 0.3.

- 0.2: Added the reference workspace, IA-shaped content and eight generation boundaries. Heika approved continuing with missing content listed in `docs/PHASE-0.md`. Build passed (3.18s), 17 tests passed, copy check passed (14 references across 26 files).

- 0.3: Added pure, clock-injected scoring/status/readiness/Next step functions and 36 Vitest tests. Normalization derives 85 / 55 / +30 / Gap found. Build passed (3.24s), 17 Node tests and 36 Vitest tests passed, copy check passed (23 references across 28 files).

- 0.4: Replaced tokens from DESIGN frontmatter, added reduced-motion zeroing and the self-hosted mono 600 weight. The legacy preference default is now dark. Build passed (2.82s); 20 Node tests and 36 Vitest tests passed; copy check passed. Browser checks passed at 1440/375 in both themes and confirmed all motion durations zero under reduced motion. These intermediate captures still show the old app; 0.5 disconnects it. Empty-course/reference comparisons wait for the ordered fixture task 0.6.

- 0.5: All IA routes now render one screen-name heading. Added 11 redirects, including legacy session subroutes and card collections; old pages and CSS are no longer imported. Build passed (1.13s), 20 Node tests and 67 Vitest tests passed, copy check passed (24 references across 30 files). Browser verified 17 headings, all redirects, citation hash preservation, both themes and widths. TASTE pre-flight: heading is the sole focal element; actions, status marks and calibration are deliberately absent per Phase 0. No panels, outlines, decorative marks or debug UI.

- 0.6: Added a DEV-gated console fixture loader and connected reference workspace state. All four fixtures are tested, and production exclusion is checked against Rollup's module graph and the actual emitted chunks. Final build passed (1.16s); 20 Node tests and 75 Vitest tests passed; copy check passed (30 references across 33 files); production exclusion passed (42 modules, no development modules). Captures cover reference and empty-course states at both widths/themes. Final verification and capture links are in `docs/PHASE-0.md`. Phase 0 stops here for Heika's approval; no push or merge.

## Gotchas

- The harness opened the parent workspace, not the nested app repository. The first document reads failed and impeccable context inspected that parent. Located the six documents, read them in order, checked the nested repository was clean on `main`, and moved the session into `synq-study-app` before editing app files. Do not infer missing product context from the parent folder.
- The archive copy included a state-picker namespace and obsolete assumptions that recovery or assisted practice could move the estimate. Removed the picker labels and corrected that recovery/independent-check wording during the port; do not reuse old status transitions as domain rules.
- Direct PDF reading is unsupported by this model. The installed PyMuPDF extracted the authorized Product Document, but the first console print failed on Windows' default encoding. Re-ran Python with `-X utf8`; section 4.3 was then readable. No PDF dependency was added.
- Choosing Vitest 3 for direct compatibility with Vite 5 introduced audited critical transitive vulnerabilities. Replaced it before committing with patched Vitest 4.1.12 and a separate test config. Only Vitest was added directly; the app's Vite version was not changed. Always audit the selected version, not just its compatibility range.
- The old HTML bootstrap independently defaulted to light and declared Indonesian, even after the token/store default changed. Corrected `index.html` in the route cutover to dark/English and sourced the document title from the English module. Check the pre-React bootstrap as well as CSS and React preferences.
- Final boundary review found that an arbitrary side question supplied with an item ID could receive the item's default explanation. Added an explicit free-text-question guard and regression assertion: unsupported questions return null instead of an unrelated canned reply.
