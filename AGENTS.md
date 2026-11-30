# SYNQ agent rules

These rules extend the user-scope instructions for this repository. Where they conflict on SYNQ product, UI or design work, this file wins.

## Branches

- `main`: the original app code (Indonesian UI, session-first) plus the foundation documents. Start each build task on a short-lived branch from `main` (e.g. `build/path`) unless Heika names another branch.
- `archive/ia-v3-attempt` (local only): an abandoned attempt. Do not merge it. You may copy specific pieces from it, and only when the task asks:
  - the English copy module (`src/copy/en.js`)
  - the copy and disclaimer check scripts (`scripts/`)

## Sources of truth

| File | Owns |
|---|---|
| `PRODUCT.md` | who, why, positioning, brand commitments, evidence |
| `IA.md` | objects, routes, navigation, terms, flows, session anatomy, UI copy rules |
| `DESIGN.md` | visual tokens, components, layout, motion (seed until the first build) |
| `TASTE.md` | feel, principles, the failure log, the pre-flight checklist |
| `docs/foundation/STRATEGY-BRIEF.md` | the reasoning behind the foundation |
| `docs/reference/` | the original design system and visual references (evidence, not authority) |
| `docs/ROADMAP.md` | build phases, gates and the Phase 0 task list |

Each file wins for the thing it owns. Do not invent source excerpts, research results, validation numbers, testimonials or usage claims.

## Course content (reference workspace)

Agents **write the teaching material** for the reference courses (Database Systems, Software Testing, Calculus), because the existing content module only holds short excerpts.

- **What to write:** standard, verifiable textbook material, at undergraduate level, in English. Per topic:
  - a Predict question
  - 3-6 sections
  - inline figures
  - key ideas
  - flashcards
  - quiz items with Recovery hints and worked examples
- **Grounding:**
  - A passage built on an existing source excerpt carries that citation.
  - Everything else carries the grounding label "Extra explanation".
  - Never attach a citation to text the source does not support, and never invent a page or slide number.
- **Figures** are authored, not stock: example tables (for instance a relation before and after 2NF), dependency diagrams and worked steps, as accessible SVG or HTML tables with alt text and captions. There are no screenshots of real slides unless Heika supplies them.
- **Review gate:** write **Normalization first** (Database Systems) and stop for Heika's review before writing other topics.
- **No facts about real people, institutions or results.** Examples use neutral, realistic data (course codes, student IDs, product orders).

## Skills

- UI and design work loads **impeccable**.
- When Heika explicitly names several skills, load and use all of them.
- The roles of design-taste-frontend and frontend-design on this project are in `TASTE.md` §6.

## Build scope (current)

- **Frontend first.** Build every surface and flow from `IA.md` as a static frontend:
  - course content, items, explanations and key ideas come from static content files
  - interactions and session progress run on local state
- **Do not build these yet:** a backend, LLM calls, source processing, or the system architecture for generation. That architecture is designed after the frontend is approved.
- **Keep generation-shaped boundaries.** Where a real product would generate (concept extraction, probes, explanations, practice problems, side-question replies), read from one content module through a small function per need, so a provider can replace it later without touching screens.
- **Write it as the real product.** The UI and the product docs never describe SYNQ as a demo.

## Product copy

- Write UI copy as if SYNQ works as designed.
- Never put build status in the UI. Banned in interface text: demo, prototype, static, synthetic, mock, simulated, not live, "not connected yet", "prepared for this snapshot", "coming soon".
- Build status goes in the README section "Build status", in `docs/`, and in reports to Heika.
- No state switcher, scenario picker or debug control in the product UI. Development-only fixtures for screenshots must be excluded from the production build (IA §10).
- The grounding labels "From your sources", "Extra explanation" and "Not backed by a source", and the citation states, are product features, not disclaimers.
- No UI text that explains the UI. No em-dash or en-dash characters in UI copy.

## Composition

- "Smallest change" limits which screen you touch. It never limits visual ambition. Inside your screen, recompose freely.
- `IA.md` §5.1 lists content by priority, not as a vertical stacking order.
- Every screen has one focal element and one primary action.
- The tactile edge belongs only to things you press.
- When a visual choice has several good answers, show 2-3 variants (`impeccable generate` or a dev-only route) and wait for Heika. Delete the variants before committing.
- Run the `TASTE.md` §5 checklist before every screen commit.

## Before a commit

- `npm run build` passes, and every check in `scripts/` passes (when present).
- UI changes get screenshots at 1440 px and 1280 px in the light theme, on an empty course and on the reference workspace, plus one 375 px smoke screenshot. **Web is the priority; mobile is complementary.**
- Never leave a reachable route that shows only a heading. Show real content from the content module, or don't link the route yet.
- Ask Heika before pushing, opening a PR, adding a dependency, or touching anything outside this repository.
