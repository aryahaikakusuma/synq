# Phase 0 checkpoint record

Branch: `build/0-foundation`. No push or merge is authorized.

## Content provenance and gaps

Content comes only from `src/data/content.js` and the explicitly permitted English copy port. No source passage or educational answer has been authored for this phase. The prior source bank is illustrative, not uploaded university material; this limitation belongs here, not in product copy.

Heika approved proceeding with missing content recorded and reading `../Synq_Product_Document_v4.pdf` for section 4.3.

- **Writing test cases from requirements (`c-write`)**: name and summary only. Needs source passages, probes, explanation, check, recovery, practice problems and key ideas.
- **Finding extrema (`d-opt`)**: name and summary only. Existing stationary-point context mentions extrema, but there is no teaching sequence, item, recovery or worked extrema problem. No new content is inferred from that mention.
- **Purpose of a test case (`c-purpose`)**: has a source passage and key idea, but no dedicated item, check, hints or practice problem in the original lesson structure.
- Most covered concepts have only one existing item. A distinct similar item is unavailable for those concepts; `getRecovery().similar` returns null instead of repeating the same item as if it were new.
- The existing questions often explicitly name the tested concept. They are preserved, not rewritten into a claim of unprompted transfer practice. Phase 5 needs approved varied, concept-unlabelled questions.
- Side questions support existing per-item hints and explanations. Arbitrary questions return null; no fabricated answer or live generation is supplied.

All four units have existing source content. The two name-only concepts remain listed. Screens must call the eight exported functions from `src/content/index.js` for generation needs; they must not import the catalog directly. Workspace initialization uses `createReferenceWorkspace(today)`.

Reference exam offsets: Database Systems +6 days (specified); Calculus +9 and Software Testing +12 (reference scheduling choices, not academic facts). Reference history reuses the existing small question bank, so its answer count must never be labelled a count of distinct questions. Key ideas use source excerpts and reference Teach-session IDs.

## Formula authority

Product Document v4, section 4.3 (page 6):

```text
r = 2 ^ (-ageInDays / 14)
d = remember: 1, understand: 1.5, apply: 2
mastery = sum(d * r * correct) / sum(d * r)
estimate = 100 * sum(conceptWeight * mastery) / sum(conceptWeight)
conceptGap = yourEstimate - 100 * mastery
postExamGap = yourExamEstimate - actualScore
confidenceGap = mean(confidenceInPoints) - 100 * mean(correct)
```

Only independent answers count (IA v4). Concepts without usable answers are omitted, not scored as zero. Fewer than three independent answers never produces a displayed number. The named confidence choices have no numeric mapping in either document; do not invent one.

## Document conflicts and handling

1. IA §5.2 orders Next step rules; §7.7 says an exam within three days becomes the Next step regardless. Use the explicit first-match order of §5.2, so gaps and unmeasured concepts still win.
2. IA §5.2 gives the label `Fix source`; Heika requires verb-only buttons. Use `Fix`, with the source name in the title.
3. The external Product Document v4 specifies Next.js and server-side arithmetic. This phase explicitly requires the current React/Vite frontend and pure local domain functions. Implement the requested frontend boundary, not that future deployment architecture.
4. IA §3.3 abbreviates the exam estimate as a weighted sum. Product Document §4.3 explicitly divides by the sum of weights. Use the normalized formula.
5. IA §7.7 archives after the exam date; §9 says a scoreless exam archives after seven days. Phase 0 selects the nearest upcoming exam and does not implement the later archive/prompt workflow.
6. The TASTE screen checklist requires a primary button; Phase 0 explicitly requires only a screen-name heading. Heading-only routes intentionally have no button.
7. DESIGN's Ask SYNQ component describes a session-bar button, while IA §6.1/§7.4 specifies selection-based Ask/Cite and no side questions during independent sessions. IA owns the eventual interaction; Phase 0 builds neither version.
8. PRODUCT.md still cites the external Product Document v3, and the external v4 document still names IA v3.0.1. Heika explicitly authorized reading v4 for the formulas; the repository's IA v4 owns routes and states.

## Domain edge policies

- All domain functions accept `now`; no hidden clock, storage or UI state is read.
- A concept with 1-2 usable independent answers, or no student estimate, stays provisionally Building rather than receiving Ready or a numeric gap. IA does not name a separate partial-evidence status. Prerequisites still take precedence over Not measured.
- Exam estimates require at least three independent answers across that exam scope. The normalized formula includes answered concepts and omits unanswered/removed concepts; concept estimates individually require three answers.
- IA §5.2 has no recommendation for an empty scope or an Underconfident-only scope with no other matching rule. `getNextStep` returns null rather than inventing a ninth rule.
- Confidence gap accepts an explicit numeric mapping from its caller. It returns null without one; the documents do not assign numbers to Sure, Unsure, Guess and I don't know yet.
- Reported items, removed concepts, future/invalid timestamps, non-answer events and guided sessions are excluded. A true independent flag on a Practice answer is insufficient.
- Recency weights are rescaled by a common factor to avoid numeric underflow. This is algebraically identical to the specified half-life formula, not a new scoring rule.

## Dependency audit

Vitest is the only added direct devDependency: **4.1.12**, pinned after a live registry check. Its private Vite 8 dependency is isolated by `vitest.config.js`; the app remains on Vite 5.4.21. The first uncommitted Vitest 3.2.7 install was replaced after audit exposed critical transitive advisories. The patched install reports **4 remaining vulnerabilities (3 moderate, 1 high)** in the existing Vite/esbuild and React Router dependency chains. No forced upgrade or unrelated dependency change was made. Keep development servers local; dependency upgrades need a separate decision.

## Verification output

Outputs below are actual run excerpts. Font asset listings and per-test durations are omitted.

### 0.1

```text
npm run build
vite v5.4.21 building for production...
✓ 1613 modules transformed.
✓ built in 3.97s

npm test
ℹ tests 13
ℹ pass 13
ℹ fail 0

node scripts/check-copy.mjs
Copy checks passed: 0 references across 23 source files; plural, interpolation and accessibility labels verified.
```

### 0.2

```text
npm run build
✓ built in 3.18s

npm test
ℹ tests 17
ℹ pass 17
ℹ fail 0

node scripts/check-copy.mjs
Copy checks passed: 14 references across 26 source files; plural, interpolation and accessibility labels verified.
```

### 0.3

```text
npm run build
✓ built in 3.24s

npm test
ℹ tests 17
ℹ pass 17
ℹ fail 0
RUN v4.1.12
Test Files 1 passed (1)
Tests 36 passed (36)

node scripts/check-copy.mjs
Copy checks passed: 23 references across 28 source files; plural, interpolation and accessibility labels verified.

npm ls vite vitest --depth=1
vite@5.4.21
vitest@4.1.12 -> vite@8.4.0
```

### 0.4

```text
npm run build
✓ built in 2.82s

npm test
ℹ tests 20
ℹ pass 20
ℹ fail 0
Test Files 1 passed (1)
Tests 36 passed (36)

node scripts/check-copy.mjs
Copy checks passed: 23 references across 28 source files; plural, interpolation and accessibility labels verified.

node scripts/browser-check.mjs docs/phase-0-screenshots/0.4
dark 1440px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
dark 375px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
light 1440px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
light 375px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
Reduced motion: all four durations are 0ms.
```

Token captures are intermediate, on the inherited screens, not a screen-design approval. The final heading-only captures supersede them. Empty-course/reference comparisons are performed after the fixture task 0.6, preserving task order.

### 0.5

```text
npm run build
✓ built in 1.13s

npm test
ℹ tests 20
ℹ pass 20
ℹ fail 0
Test Files 2 passed (2)
Tests 67 passed (67)

node scripts/check-copy.mjs
Copy checks passed: 24 references across 30 source files; plural, interpolation and accessibility labels verified.

node scripts/browser-check.mjs docs/phase-0-screenshots/0.5
Routes: 17 headings and 11 redirects passed; citation hash preserved.
dark 1440px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
dark 375px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
light 1440px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
light 375px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
Reduced motion: all four durations are 0ms.
```

Legacy redirects preserve search/hash. Known legacy session and deck IDs retain their course; unknown IDs fall back to Database Systems because legacy URLs contain no course. `/learn/new` leads to setup, `/practice/new` to the reference Path. The old Python course is outside the specified reference workspace and is not reconstructed. Old page files remain in git, but the app imports none of them.

### 0.6 (final)

```text
npm run build
assets/index-Dk5DVI2A.css 66.36 kB | gzip: 33.53 kB
assets/index-CJ3S3QQK.js 227.91 kB | gzip: 72.64 kB
✓ built in 1.16s

npm test
ℹ tests 20
ℹ pass 20
ℹ fail 0
RUN v4.1.12
Test Files 3 passed (3)
Tests 75 passed (75)

node scripts/check-copy.mjs
Copy checks passed: 30 references across 33 source files; plural, interpolation and accessibility labels verified.

node scripts/check-production.mjs
Production exclusion passed: 42 bundled modules, no src/dev modules; 1 chunks match the production build; 3 assets contain no fixture signatures.

Reference calculation
Normalization: Your 85 · SYNQ 55 · +30 · Gap found

Development browser
Routes: 17 headings and 11 redirects passed; citation hash preserved.
Development browser: all four fixtures set the requested workspace state.
reference dark 1440px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
reference dark 375px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
reference light 1440px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
reference light 375px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
empty-course dark 1440px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
empty-course dark 375px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
empty-course light 1440px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
empty-course light 375px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
Reduced motion: all four durations are 0ms.

Production preview browser
Routes: 17 headings and 11 redirects passed; citation hash preserved.
Production browser: no development fixture hook.
reference dark 1440px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
reference dark 375px: background rgb(14, 19, 48); self-hosted UI font; no horizontal overflow
reference light 1440px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
reference light 375px: background rgb(244, 245, 251); self-hosted UI font; no horizontal overflow
Reduced motion: all four durations are 0ms.
```

## Reproduce the fixture checks

Run `npm run dev`, then use the browser console, not a product control:

```js
await window.__SYNQ_DEV_FIXTURE__.load('empty-course');
await window.__SYNQ_DEV_FIXTURE__.load('exam-in-3-days');
await window.__SYNQ_DEV_FIXTURE__.load('after-exam');
await window.__SYNQ_DEV_FIXTURE__.load('source-failed');
await window.__SYNQ_DEV_FIXTURE__.load(null); // restore the reference workspace
```

The hook calls the workspace provider's state setter. The dynamic import and the hook are under `import.meta.env.DEV`. The production graph check verifies the module itself is absent, compares the inspected chunk to the actual `dist` chunk, and scans emitted text assets. The production browser separately checks that the hook is undefined.

## Final captures and pre-flight

The app intentionally shows **only Home**, not a designed Home screen. Reference and empty-course images therefore look identical; the browser check separately verifies the loaded state. Both themes use the same heading hierarchy. No controls, estimates, status marks or source claims are rendered in this phase.

| State | Dark 1440 | Dark 375 | Light 1440 | Light 375 |
|---|---|---|---|---|
| Reference | [capture](phase-0-screenshots/checkpoint/reference-dark-1440.png) | [capture](phase-0-screenshots/checkpoint/reference-dark-375.png) | [capture](phase-0-screenshots/checkpoint/reference-light-1440.png) | [capture](phase-0-screenshots/checkpoint/reference-light-375.png) |
| Empty course | [capture](phase-0-screenshots/checkpoint/empty-course-dark-1440.png) | [capture](phase-0-screenshots/checkpoint/empty-course-dark-375.png) | [capture](phase-0-screenshots/checkpoint/empty-course-light-1440.png) | [capture](phase-0-screenshots/checkpoint/empty-course-light-375.png) |
| Production | [capture](phase-0-screenshots/production/reference-dark-1440.png) | [capture](phase-0-screenshots/production/reference-dark-375.png) | [capture](phase-0-screenshots/production/reference-light-1440.png) | [capture](phase-0-screenshots/production/reference-light-375.png) |

TASTE §5: the heading is the sole focal element; the primary-action rule is inapplicable to the explicit heading-only phase. There is no header stack, tactile information card, border, accent bar, decorative mark, forbidden visible copy, debug UI or repeated action. Both widths/themes have no horizontal overflow; reduced-motion durations are zero. Status/calibration/citation UI awaits its designated phase. The fixtures have no production module or browser hook.

**Checkpoint: stop here.** Do not start Phase 1, merge, push or open a PR until Heika approves.
