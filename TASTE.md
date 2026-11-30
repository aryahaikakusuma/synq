---
name: SYNQ Taste
version: 1.0.0
date: 2026-11-30
purpose: What "good" feels like for SYNQ, and every UI failure we already shipped once, so no agent ships it twice.
reads-with: PRODUCT.md (why), IA.md (what), DESIGN.md (how it looks)
---

# SYNQ Taste

DESIGN.md says what the tokens are. TASTE.md says what to do with them, and what went wrong when we did not.

Read **§3 Failure log** before building any screen. Every entry happened in an earlier attempt (`archive/ia-v3-attempt`, and the original app on `main`).

---

## 1. The feel in one paragraph

SYNQ should feel like **a calm night of studying with a friend who is honest with you**.

- The shell is familiar and quiet, like a library you already know (Quizlet).
- The course is a road you can see yourself on (Brilliant).
- One moment per session is allowed to be dramatic: when your estimate and your evidence meet, and the gap between them is drawn.

Everything else gets out of the way.

**Three words:** warm · confident · honest.

**It is not:** a dashboard, a game, a test paper, a chat app, or an "AI product".

---

## 2. Taste principles

1. **One focal element, one primary action.** Before building a screen, name both in one line. If you cannot, the screen is not designed yet.
2. **Fill groups, lines separate only when they must.** Tonal steps do the grouping. A border is a last resort (inputs, the citation stamp).
3. **Press means edge; information means flat.** The 4 px tactile edge is a promise that something can be pressed. Never break that promise.
4. **Big numbers, small words.** Estimates are the loudest type on the screen. Labels around them are short and quiet.
5. **Status is a shape before it is a word.** Marks carry status on the Roadmap and in the course nav. Words appear on focus and on the topic result.
6. **Recompose; don't patch.** When a screen feels wrong, rebuild its composition. Stacking one more block on top is the failure mode.
7. **Show it, don't explain it.** A caption explaining the layout means the layout failed.
8. **The product is real inside the UI.** Build status lives in README and docs, never on screen. No state switchers or debug controls ship.
9. **Motion only where meaning changes.** Signature moments move; everything else simply responds.
10. **Familiar beats clever in the shell; distinct beats familiar at the Roadmap and the reveal.** Spend boldness in those two places only.
11. **Room on demand.** Side panes are help, not furniture. Reading and quizzing get the full width whenever the student wants it.

---

## 3. Failure log (recorded UI mismatches)

Each entry records what we saw, why it happened, and the rule that now prevents it.

| # | What we shipped | Why it happened | Rule now |
|---|---|---|---|
| F1 | **Six header layers** before the first concept: demo toolbar, breadcrumb, eyebrow "STATIC DEMO SOURCES", H1, description, tabs, section title, description, helper sentence. Content started ~590 px down. | IA "content order, top to bottom" was read as vertical stacking; every block got its own header | Header budget: course name + section pills in one row. No eyebrow, no description unless it adds a fact. |
| F2 | **The Map was a grid of identical tactile cards** joined by snaking arrows (3NF pointing backwards). | Free-graph metaphor + an old card component reused; no layout logic | The Path: units of stations on one line; nothing points backwards (IA §5, DESIGN Layout). |
| F3 | **Every node and card wore the 4 px tactile edge.** The page read as eight equal buttons. | The edge was the identity, so it went everywhere | Edge only on pressables (DESIGN Elevation). |
| F4 | **The Map had no Next step** on a new course; the screen had no action. | The required Next step was missed while rebuilding | Every screen names its primary action in the screen contract (IA §5.1). |
| F5 | **Next step shown twice**: a "NEXT IN THIS COURSE" band *and* a callout under the node, each with a blue "Resume session". | A new element was added without removing the old one | One primary button per screen. No duplicate intent. |
| F6 | **The callout was squeezed** to node width: a 5-line reason and a 2-line button label. | Callout sized by its anchor, not its content | The Next step card is at least 320 px wide; button labels never wrap. |
| F7 | **Status shown in four channels at once**: fill colour, border style (solid/double/dashed), icon and text label on every node. A rainbow with no hierarchy; the orange "you are here" was the smallest thing on screen. | Each status added its own treatment | Status = one shaped mark. Orange "you are here" is the strongest element on the Path. |
| F8 | **Two maps on one page** (the old grid above the new graph). | Variants were rendered in the product page and the old version was not removed | Variants live on a dev-only route and are deleted before commit. |
| F9 | **52 build-status disclaimers in UI copy**: "Synthetic study story · not live estimates", "This prototype uses prepared explanations only", "Statuses are prepared for this demo snapshot", "SYNQ · Demo. All displayed sources… are examples." | Honesty rules for *reporting to Heika* were applied to *UI copy* | Banned words in UI (IA §4). Build status goes to README "Prototype limits". A copy check should fail on them. |
| F10 | **Explanatory helper text**: "Arrows lead from a prerequisite to the concept that builds on it", "Your understanding, connected", "Start with the foundations. Follow the connections…" | Text used to compensate for an unclear layout | No UI text that explains the UI. |
| F11 | **The demo toolbar took ~150 px** of product space, with two sentences of explanation. | Treated as a feature, not a dev control | No state switcher in the product at all. States are reached through real flows; screenshots use development-only fixtures (IA §10). |
| F12 | **Default scenario S1** (everything "Not measured") made the first impression monochrome and empty. | States were ordered by time, and the first one became the default | SYNQ opens on the reference workspace, mid-semester. Design the rich state first, then the empty course. |
| F13 | **Side-tab accent bars** (a coloured border on one side of rounded boxes) in active nav and learning blocks (original `pages.css:306`, `learning.css:286-304`). | Old "orange bar = position" rule | Banned. Use a fill step, a leading mark, or the you-are-here ring. |
| F14 | **Light clinical desk** (#F6F7FB + white cards + hairlines on everything + tactile edges on cards). It read as an admin dashboard. | Inherited from the first design system; never challenged | Light stays, but as white panes on a pale indigo canvas, big type, glyph tiles, and hairlines only around panes (DESIGN Elevation). |
| F15 | **Section labels as implementation terms** ("Static demo sources", "Demo scenarios") reached the UI. | Internal names reused as visible labels | Name things by what the student controls and recognises (IA §4 terms only). |
| F16 | **Agents defaulted to the safest rendition**: "refine, don't redesign", "existing tokens only", "ask before new values", ponytail-minimal edits on UI. | Guardrails without a direction; three layers all saying "change little" | Direction first (this file + DESIGN Overview). "Smallest change" limits scope, never ambition. |
| F17 | **Dark navy canvas with saturated royal blue** everywhere. It read as a Quizlet copy, and Heika asked for indigo on a white base. | The dark-first decision and a blue token taken too literally from the references | Light-first white base, indigo brand, orange "you". References set structure, never colour. |
| F18 | **Broken glyphs**: the dot and the quarter shapes spilled outside the icon and overlapped neighbours in the sidebar. | Shapes were positioned freely, with no tile or clip | Every glyph is a contained `indigo-wash` tile with clipped shapes inside a safe padding (DESIGN Glyphs). |
| F19 | **Heading-only screens**: Setup survey and the Normalization topic showed only a title, so the build looked broken during review. | Phases deferred content and left placeholders reachable | Every reachable route shows real content from the content module, even in a plain layout; unbuilt flows are not linked. |
| F20 | **Native scrollbars and scroll arrows** in the sidebar and rail. | Overflow left at the browser default | No visible scrollbar unless the content overflows, then a thin hover scrollbar. |
| F21 | **Large circular pane toggles floating over the content** at both screen edges. | Collapsed panes were drawn as floating buttons | A collapsed pane folds into a slim strip on the canvas with one icon button. |

---

## 4. Anti-references

| Looks like | Why it is wrong for SYNQ |
|---|---|
| Admin dashboard: KPI tiles, data tables as home, sidebar full of metrics | SYNQ is a study partner, not monitoring |
| Gamified streak app: XP, flames, leaderboards, confetti, hearts | Pressure is exactly what makes students avoid self-testing |
| Exam portal: red X marks, "7/10", percentage grades | A gap is information, not a verdict |
| Generic AI SaaS: purple gradients, glass, glow, sparkle icons, "Powered by AI" | Hides the product's real mechanism behind a costume |
| Chat-first app: a big empty prompt box as the home screen | The Next step is the home; Ask SYNQ is secondary |

---

## 5. Pre-flight checklist (run before every screen commit)

- [ ] I can name this screen's **one focal element** and **one primary action** in one line.
- [ ] Exactly one indigo-filled button is visible, and no two actions share an intent.
- [ ] No header stack: at most a title row and pills above the content.
- [ ] The tactile edge appears only on pressables.
- [ ] No outlines on panels, no side-stripe accents, no decorative dots, no section-number eyebrows.
- [ ] Orange appears only for "you" (estimate, you-are-here, citation dot, Gap found mark), and the you-are-here ring is the largest orange element.
- [ ] Every estimate shows Your → SYNQ → Gap, has "Based on", or says "Not enough evidence yet".
- [ ] No UI string mentions demo, prototype, static, synthetic, mock, simulated, or "not live".
- [ ] No UI string explains the layout.
- [ ] No em-dash or en-dash characters in UI copy.
- [ ] Button labels fit on one line at 1280 px (and still at 375 px).
- [ ] Status is understandable without colour.
- [ ] Checked on an empty course and on the reference workspace at 1440 px and 1280 px in the light theme; smoke-checked at 375 px and in dark.
- [ ] With the logo covered, the screen could not pass for Quizlet.
- [ ] No screen in the build shows only a heading; every route shows real content.
- [ ] Inside a course: checked with both side panes open, both closed, and each one alone; nothing overlaps and the centre stays readable.
- [ ] Reduced motion gives the same information instantly.
- [ ] Variants, dev routes, state switchers and debug UI are gone from the product build.

---

## 6. How agents should use their skills here

- **impeccable** owns the build:
  - `shape` before a new screen
  - `new-work` for signature surfaces
  - `critique` after each core screen
  - `polish` last
  - `document` (refresh) after the first full build to turn DESIGN.md from seed into record
- **design-taste-frontend** is an independent audit of the landing page and the signature moments: em-dash, eyebrow, duplicate CTA, wrap and anti-tell checks. It never rewrites tokens.
- **frontend-design** is the "remove one accessory" self-critique on the Roadmap and the calibration reveal: one bold idea, everything else quiet.
- When a design choice has two or three good answers, show variants and let Heika pick. Never pick silently, and never ship the variants.
