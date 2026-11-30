# SYNQ agent rules

These rules extend the user-scope instructions for this repository. Where they conflict on SYNQ product, UI or design work, this file wins.

## Branches

- `main`: the original prototype code (Indonesian UI, session-first) plus the foundation documents. Start each build task on a short-lived branch from `main` (e.g. `build/path`) unless Heika names another branch.
- `archive/ia-v3-attempt` (local only): an abandoned attempt. Do not merge it. You may copy specific pieces from it, and only when the task asks:
  - the English copy module (`src/copy/en.js`)
  - the copy and disclaimer check scripts (`scripts/`)
  - scenario fixtures

## Sources of truth

| File | Owns |
|---|---|
| `PRODUCT.md` | who, why, positioning, brand commitments, evidence |
| `IA.md` | objects, routes, navigation, terms, flows, session anatomy, UI copy rules |
| `DESIGN.md` | visual tokens, components, layout, motion (seed until the first build) |
| `TASTE.md` | feel, principles, the failure log, the pre-flight checklist |
| `docs/foundation/STRATEGY-BRIEF.md` | the reasoning behind the foundation |
| `docs/reference/` | the original design system and visual references (evidence, not authority) |

Each file wins for the thing it owns. Do not invent educational claims, source excerpts, research results or validation numbers.

## Skills

- UI and design work loads **impeccable**.
- When Heika explicitly names several skills, load and use all of them.
- The roles of design-taste-frontend and frontend-design on this project are in `TASTE.md` §6.

## Product copy

- Write UI copy as if SYNQ works as designed.
- Never put build status in the UI. Banned in interface text: demo, prototype, static, synthetic, mock, simulated, not live, "not connected yet", "prepared for this snapshot", "coming soon".
- Build status goes in the README section "Prototype limits", in `docs/`, and in reports to Heika.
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
- UI changes get screenshots at 1440 px and 375 px, in scenarios S1 and S3, in the dark theme (light when touched).
- Ask Heika before pushing, opening a PR, adding a dependency, or touching anything outside this repository.
