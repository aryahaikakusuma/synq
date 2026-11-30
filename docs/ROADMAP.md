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

Re-planned on 2026-11-30 after the Phase 1 review:

- The UI moves to **light-first indigo on a white base**.
- The plan is **web first, mobile complementary**.
- **Content is visible early**: the topic page moves ahead of the Roadmap.
- **No backend and no LLM** until the web UI is approved.

| Phase | Status | Focus | Output | Skills | Gate (Heika) |
|---|---|---|---|---|---|
| **0. Code foundation** | done | Groundwork | See the Phase 0 detail below | impeccable | passed |
| **1. Shell + course workspace** | built, not merged | Navigation and the three-pane course | Global sidebar, top bar, Home, Your courses, course workspace with collapsible panes | impeccable, design-taste-frontend | Superseded by 1R |
| **1R. Retheme and shell fixes** | next | Make the shell match the new DESIGN.md | See the Phase 1R detail below | impeccable, design-taste-frontend, frontend-design | Light indigo shell at 1440 and 1280; glyphs clean; no scrollbars or floating toggles; no heading-only screens |
| **2. Topic page** | | The core of the product, with real content. Agents write the Database Systems topics first, then Software Testing and Calculus (AGENTS.md, Course content) | GitBook-style topic page with the Predict box, sections with inline images and citations, and key ideas; "I'm ready" → flashcards (skippable) → re-estimate → required quiz with Recovery → topic result; Previous/Next; selection toolbar with Ask and Cite | impeccable, frontend-design | Normalization reads well and the one-minute story works: 85 → 55 → Reteach → the gap shrinks |
| **3. Roadmap** | | Signature moment | Units and stations with glyph tiles, status marks, grey-when-done, the you-are-here ring and the Next step card; header with exam chip, readiness and calibration pair; Calibration view | impeccable (`shape`, then `generate` 2-3 variants), frontend-design | **Heika picks a variant** |
| **4. Setup survey** | | Signature moment | Upload, confidence dial, quick quiz with confidence and "Your thinking", "Where you stand", the Roadmap reveal | impeccable, frontend-design | Clickable from "New course" to the revealed Roadmap |
| **5. Tools and Library** | | NotebookLM-style studio | Quiz tool (scope, length, Guided or Exam conditions), Flashcards tool, Ask SYNQ thread, Learn toward a goal; Library rows, filters and History; Exam sheet | impeccable | Every quiz and card flow runs end to end |
| **6. Supporting screens** | | Completeness | Source reader, source states, Settings, Help, Landing (`/welcome`) | impeccable, design-taste-frontend (landing) | Every link works |
| **7. Web finish** | | Quality at 1280-1440 | `harden` (IA §9), `audit` (a11y, contrast), design-taste audit, `polish`, finish-reviewer, `document` refresh | all three | Ready to present on web |
| **7M. Mobile pass** | | Complementary | `adapt` to 375 px: sheets, vertical Roadmap, the reading column | impeccable | Works and reads well on a phone |
| **8. LLM architecture** | later | After the web UI is approved | Generation provider, backend and source processing; replaces the content-module functions | planner agent | Heika's decision |

## Why this order

- **1R first.** Every later screen inherits the shell's colour, glyphs and panes. Fixing them once now avoids repainting every phase.
- **The topic page before the Roadmap.** Heika needs to see real material on screen to judge the product, and the topic page is where most time is spent.
- **The Roadmap and Survey stay signature moments.** They get variants and Heika picks.
- **Mobile is a dedicated pass after the web finish**, so it never pulls desktop decisions down.
- **The LLM plugs into the content-module seam** from Phase 0, after the UI is approved.

## Phase 1R detail

| Task | What |
|---|---|
| 1R.1 | **Tokens.** Rewrite `src/styles/tokens.css` from the DESIGN.md v4 frontmatter. Light is the default; dark lives under `[data-theme="dark"]`. Remove every old blue and navy value, and grep for leftovers. |
| 1R.2 | **Shell.** Canvas with white panes and 12 px gutters; sidebar rows with the `indigo-wash` active state; top bar with a neutral "+"; no visible scrollbars except a thin hover scrollbar on real overflow. |
| 1R.3 | **Glyphs.** Rebuild `Glyph.jsx` as a contained `indigo-wash` tile with 2 clipped shapes inside a safe padding, deterministic per seed, plus a greyed variant for done topics. Add a test that no shape exceeds the tile bounds. |
| 1R.4 | **Panes.** White rounded panes with a pane header and collapse button. A collapsed pane is a 44 px strip with one icon button. Remove the floating circular handles. Keep `[`, `]`, the remembered state and the responsive drawers. |
| 1R.5 | **No heading-only screens, and the Normalization material.** Write the full Normalization topic (AGENTS.md, Course content): Predict, sections, SVG/table figures, key ideas, cards and quiz items. Render it in a plain reading column, then **stop for Heika's content review**. The setup survey renders a working step 1; Tools shows the four tool tiles and the empty Library. Other topics show their existing excerpts until Phase 2. |
| 1R.6 | **Review.** Run `critique` on Home and the course workspace. Screenshots at 1440 and 1280 (light), plus a 375 smoke shot. |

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
