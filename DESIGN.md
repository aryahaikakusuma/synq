---
name: SYNQ
description: Readiness you can trust. A dark, warm study workspace where your estimate meets your evidence.
status: seed (directional). Written before the first build of this world; refresh with impeccable document after the first build.
version: 3.0.0-seed
date: 2026-11-30
colors:
  ink-night: "#0E1330"
  ink-raised: "#1F2650"
  ink-lifted: "#2A3263"
  ink-selected: "#36407A"
  ink-edge: "#090C22"
  chalk: "#F3F5FF"
  chalk-soft: "#B1B8DA"
  chalk-faint: "#8D95BD"
  line-control: "#7C87BF"
  signal-blue: "#4361F5"
  signal-blue-press: "#3A56E6"
  signal-blue-edge: "#2A3DB0"
  signal-blue-text: "#9CB0FF"
  you-orange: "#FF8A3D"
  you-orange-text: "#FFAE73"
  on-orange: "#0E1330"
  evidence-green: "#5EDBA8"
  alert-rose: "#FF8FA3"
  focus-ring: "#9CB0FF"
  light-canvas: "#F4F5FB"
  light-surface: "#FFFFFF"
  light-lifted: "#E9ECF8"
  light-text: "#141A3C"
  light-text-soft: "#4D5580"
  light-line-control: "#7A83A8"
  light-blue: "#3B55F0"
  light-blue-text: "#2F47D6"
  light-orange: "#F27D38"
  light-orange-text: "#A4470F"
  light-orange-wash: "#FFEBDD"
  light-green: "#13704C"
  light-rose: "#B42F4F"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  ui:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  figure:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum' 1"
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
rounded:
  stamp: "6px"
  field: "14px"
  tile: "20px"
  panel: "28px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-primary-press:
    backgroundColor: "{colors.signal-blue-press}"
  button-secondary:
    backgroundColor: "{colors.ink-lifted}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  pill-filter:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "40px"
  pill-filter-active:
    backgroundColor: "{colors.ink-night}"
    textColor: "{colors.chalk}"
  surface-panel:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.panel}"
    padding: "24px"
  path-station:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.tile}"
    size: "120px"
  path-station-focus:
    backgroundColor: "{colors.ink-lifted}"
    size: "152px"
  survey-choice:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.tile}"
    padding: "20px 24px"
  field:
    backgroundColor: "{colors.ink-lifted}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "52px"
  citation-stamp:
    textColor: "{colors.chalk}"
    rounded: "{rounded.stamp}"
    padding: "4px 10px 4px 8px"
    height: "32px"
---

# SYNQ Design System (seed)

> **Status: seed.** This file sets the direction for the first build of the new world. It is not yet a description of shipped code.
>
> - The colour and type tokens above are contrast-checked (see Colors) and binding.
> - Component sizes are starting points.
> - After the first build, run `impeccable document` (refresh) so this file describes what actually shipped.
> - Taste rules and recorded failures live in `TASTE.md`. Structure and copy live in `IA.md`.

## Overview

**Creative north star: The Night Desk Path.** It is a student's evening study session, seen through a familiar library shell (Quizlet), with a course drawn as a road to the exam (Brilliant). One signature moment sits at the centre: your estimate and your evidence, placed side by side, with the gap between them drawn as a measured span.

**Physical scene.** A student on a laptop at night in a dorm room or library, plus a projector in a bright judging room. Dark-first serves the evening. The contrast floors below are chosen so the dark theme survives a washed-out projector. Light is a derived theme with the same hierarchy.

**Feel: warm, confident, honest.** A study partner who tells you the truth kindly. Never a dashboard, never a game, never a test paper.

**How it should look with the logo covered:**

- deep ink-navy ground
- big, heavy, rounded-geometric titles
- filled tonal surfaces with no outlines
- pills for every choice
- one blue for action
- one orange that always means "you"
- dashed citation stamps
- mono numerals for every estimate

**Spend boldness in two places only.** The calibration reveal and the Path get the craft budget. Everything else is quiet, familiar library UI.

**Dials** (from the taste skill, for app surfaces):

| Dial | Value | Meaning |
|---|---|---|
| Variance | 5 | familiar shell, expressive Path and reveal |
| Motion | 5 | quiet everywhere, choreographed signature moments |
| Density | 4 | airy daily-app spacing |

The landing page runs at 7 / 6 / 3.

## Colors

**Strategy: restrained, with two meaningful accents.** Tinted ink neutrals carry about 90% of every screen. Blue and orange each have one job. Green and rose are feedback only.

### Roles

| Token | Role | Rule |
|---|---|---|
| `ink-night` | page ground | the only full-bleed colour in the app |
| `ink-raised` | panels, sidebar, cards, stations, choice tiles | grouping is done by fill, not by outline |
| `ink-lifted` | hover, inputs, secondary buttons, the focus station | one step up from raised |
| `ink-selected` | selected rows, pressed tiles | never used for text backgrounds below `chalk-soft` |
| `ink-edge` | the 4 px lower edge on pressables | shape, not shadow |
| `chalk` / `chalk-soft` / `chalk-faint` | text tiers | faint only on `ink-night` and `ink-raised` (meta, timestamps) |
| `line-control` | the rare outline: inputs on focus, dashed citation, unselected radio | ≥ 3:1 on raised and lifted. The only other outlines in the system are the active section pill (2 px chalk) and selected or checked answer options. |
| `signal-blue` | primary action fill, selected pill indicator, progress fill, SYNQ estimate marker | exactly one blue-filled button per screen |
| `signal-blue-text` | links and blue text on dark | |
| `you-orange` | "you": Your estimate marker, the you-are-here ring on the focus station, citation dot, the gap span's start, and the Gap found mark (a gap is your estimate running ahead of your evidence) | never a button, never a warning, never text on `ink` (use `you-orange-text`). The you-are-here ring is always the largest orange element on screen. |
| `evidence-green` | correct answer, Ready mark | feedback only |
| `alert-rose` | chosen-wrong answer, failed source, destructive actions | **not** used for Gap found; a gap is not a failure |

### Measured contrast (WCAG 2.1)

| Pair | Ratio |
|---|---|
| chalk / ink-night | 16.73 |
| chalk / ink-raised | 13.31 |
| chalk / ink-lifted | 11.13 |
| chalk-soft / ink-raised | 7.40 |
| chalk-soft / ink-selected | 4.95 |
| chalk-faint / ink-night | 6.21 |
| chalk-faint / ink-raised | 4.94 |
| white / signal-blue | 4.92 |
| white / signal-blue-press | 5.75 |
| signal-blue-text / ink-raised | 6.94 |
| you-orange-text / ink-raised | 7.96 |
| on-orange / you-orange | 7.76 |
| evidence-green / ink-raised | 9.22 |
| alert-rose / ink-raised | 7.35 |
| line-control / ink-raised | 3.92 |
| line-control / ink-lifted | 3.28 |
| focus-ring / ink-night | 8.72 |
| signal-blue / ink-night (non-text) | 3.70 |

**Light theme** (derived, verify in build):

| Pair | Ratio |
|---|---|
| light-text / canvas | 15.53 |
| light-text-soft / canvas | 6.59 |
| white / light-blue | 5.61 |
| light-blue-text / surface | 7.02 |
| on-orange / light-orange | 6.25 |
| light-orange-text / wash | 5.21 |
| light-green / surface | 6.09 |
| light-rose / surface | 6.07 |
| light-line-control / surface | 3.72 |

**Failing pairs** that must never ship:

- white text on `you-orange`
- `you-orange` as text on light surfaces
- `chalk-faint` on `ink-selected` (3.30)

## Typography

- **Faces** (brand-pinned): **Plus Jakarta Sans** for every word, **JetBrains Mono** for every number that matters (estimates, gaps, counts, locators, dates in metadata). Both are self-hosted.
- **Personality.** Personality comes from **weight and scale**, not from a second display face.
  - Titles are 800 weight and tight, at Quizlet's "Your library" scale.
  - Body is 500 weight, generous line height.
- **Figure style.** Estimates use the `figure` style: big mono numerals. "85" and "55" are the loudest type on any screen that shows them.

| Role | Use |
|---|---|
| display | Landing hero, the survey question, the Path reveal |
| headline | Page titles (Home, Your courses, course name) |
| title | Panel and unit titles, Concept sheet name |
| body | Explanations, reasons, tutor replies (max 68ch) |
| ui | Buttons, pills, nav, list rows |
| label | Metadata, helper text, status text |
| figure | Estimates and gap numbers |
| mono | Locators, counts, keyboard hints |

**Rules:**

- **Size and case.** Nothing below 13 px. No uppercase tracked eyebrows, except at most one per screen when it encodes something true. Sentence case everywhere.
- **Emphasis** stays in the same family: bold or a colour step. No mixed-family emphasis, no gradient text.
- **Measure.** Prompts are capped at 34ch. Prose is capped at 68ch.

## Layout

### Shell

| Element | Spec |
|---|---|
| Sidebar | 264 px, ink-night, no border; items are full-width rounded rows |
| Rail | 72 px with labels on hover/focus |
| Top bar | 72 px: search field (wide, filled), "+" round button (`ink-lifted` fill, chalk icon; never blue, so each screen keeps one blue button), avatar |
| Content | max 1200 px; page titles sit 48 px below the top bar |
| Session | focus mode; no sidebar; slim 56 px bar |

### Path (signature)

- **Units** stack vertically, each with a title row (unit name + "5 of 8 ready").
- **Inside a unit**, stations sit on **one horizontal line**: a 3 px connector in `ink-selected`, solid between completed stations and dotted ahead. The labels sit centred under each tile, at most 2 lines.
- **The focus station** is larger (152 vs 120 px), wears the orange you-are-here ring, and anchors the **Next step card** to its right: min 320 px wide, title + reason + one button whose label stays on one line.
- **Done stations** (Ready) turn grey with a check (see Shapes, status marks). Grey is reserved for done, so attention goes to what is left.
- **Out-of-scope stations** keep their colour; the connector into them is dotted.
- **Below 768 px** the line turns vertical: tiles at 88 px on the left, labels to the right, the Next step card full-width under the focus station.

### Survey (signature)

- Full-height focus layout on ink-night.
- A progress bar on top (signal-blue fill on ink-raised, no track borders).
- The question sits at `display` scale, left-aligned, at about 40% of the viewport height.
- Choice tiles sit in a 2-column grid (1 column below 768 px).
- "Continue" sits bottom-right; "Back" is a quiet text button bottom-left.

### Calibration pair (signature)

- A horizontal 0-100 scale.
- **Your estimate** is an orange marker with an orange `figure` number above it.
- **SYNQ estimate** is a blue marker with a blue number.
- The **gap** is the span between the two markers, filled with a soft orange-to-blue tint at 20% and labelled `+30` in mono, with the one-line meaning beside it.
- The pair always reads left to right in the order Your → SYNQ → Gap, even when the SYNQ estimate is lower (the scale shows position; the reading order stays fixed in the text row).

### Breakpoints

| Width | Behaviour |
|---|---|
| 1440+ | expanded sidebar |
| 1024-1439 | sidebar expanded or collapsed by the student |
| < 1024 | rail |
| < 768 | drawer + single column + vertical Path |

Spacing follows the `spacing` scale only. Sections inside a page are separated by 48 px; groups by 24 px; items by 12 px. There is more space above a heading than below it.

## Elevation & Depth

**Tonal layering, not outlines.** Depth comes from three things:

1. **Fill steps**: night → raised → lifted → selected.
2. **The tactile edge**: a 4 px lower edge in `ink-edge` (or `signal-blue-edge` on primary). It appears **only on things you press to act**: primary buttons, survey choice tiles, Path stations, answer options. Pressing translates the element 2 px down and shrinks the edge to 2 px.
3. **Shadows on overlays only**:
   - sheets and dialogs: `0 24px 64px rgb(4 6 20 / 0.55)`
   - popovers and menus: `0 8px 24px rgb(4 6 20 / 0.45)`

Panels, list rows, the sidebar and info cards have **no edge, no border and no shadow**.

## Shapes

One documented radius system:

| Shape | Radius | Used for |
|---|---|---|
| `pill` | 999px | every control you click once: buttons, filter and section pills, nav items, chips, the Ask SYNQ pill, the exam chip |
| `tile` | 20px | Path stations, survey choice tiles, answer options |
| `panel` | 28px | panels, sheets, the Next step card, course rows on Home |
| `field` | 14px | text inputs, search, textareas |
| `stamp` | 6px | citation stamps only |

### Concept glyphs

Each concept gets a generated SVG mark, seeded by `glyphSeed`:

- **Composition:** 2-3 shapes chosen from {pill, diamond, circle, bar, quarter-disc}, layered with slight offsets on a 64-unit grid.
- **Colour:** fills from blue tints (`signal-blue` at 100/60/30%) and `chalk-soft`.
- **Orange is never inside a glyph.** Orange belongs to "you".
- **Courses** get the same treatment at 48 px in the sidebar and course header.
- **Avoid:** glyphs must never resemble letters, faces or real logos.

**Status marks** sit on the top-right corner of a station tile, 24 px, each with a distinct shape:

| Status | Mark |
|---|---|
| Ready (done) | the **whole station turns grey**: tile fill drops to `ink-night` with no edge, the glyph renders in `chalk-faint` only, the label stays `chalk-soft` (9.30:1); the corner mark is a filled `chalk-soft` circle with a check. It is still pressable for review, so the edge returns on hover and focus. |
| Building | half-filled ring, blue |
| Gap found | open triangle, `you-orange-text` |
| Underconfident | ring with an up-arrow, blue-text |
| Not measured | dashed ring, chalk-faint; full-colour tile (every stage is open) |

**Grey means done, and nothing else.** There is no locked state: every stage is open. Out-of-scope stations keep their colour and are marked by a dotted connector and a quiet "Not in {exam}" on focus; they are never greyed.

## Components

**Buttons**

- **Primary:** a blue pill, 48 px, with the tactile edge. One per screen.
- **Secondary:** a lifted pill with no edge.
- **Quiet:** text only, chalk-soft, with the hover fill `ink-raised`.
- Labels are 1-3 words, never wrapping.

**Section and filter pills**

- **Inactive:** `ink-raised` fill.
- **Active:** `ink-night` fill + a 2 px chalk outline (Quizlet's selected pill), plus `aria-current`.

**Course row** (Home, Your courses): a `panel` radius row with glyph 48 px, name (title), status line (label, mono for days), the biggest gap as a small calibration pair. The whole row is the link. No inner buttons.

**Next step card:** `ink-lifted`, `panel` radius, no edge.

- Title: the action ("Reteach Normalization").
- Reason: one line of body in chalk-soft.
- One primary button with a verb label ("Reteach", "Start", "Resume"). The concept name lives in the title, never in the button.

**Answer option:**

- **Shape:** a `tile` with a radio indicator; selection = `ink-selected` + 2 px `signal-blue` outline.
- **After Check:**
  - correct: green outline + check icon + "Correct".
  - chosen wrong: rose outline + "Not this one".
- The text always states the verdict; colour is never the only signal.

**Confidence input:** four pills in one row: Sure · Unsure · Guess · I don't know yet. One tap; keyboard S / U / G / D.

**Recovery ladder:** a vertical stack of 4 rungs beside the student's attempt.

- The current rung is expanded.
- Rungs already opened stay readable; rungs ahead are labelled but collapsed.
- "Skip" is a quiet text button under the ladder.

**Citation stamp:** a dashed `line-control` outline, a 6 px `you-orange` dot, the source short name, and a mono locator (`p. 13`). On hover the outline becomes solid. The unavailable state uses a lifted fill, a warning icon and "unavailable".

**Grounding label** (always next to a stamp): "From your sources", "Extra explanation", "Not backed by a source".

**Ask SYNQ:** a floating chalk pill with ink text, bottom centre, 52 px, a sparkle-free icon; it opens a right panel (400 px, full screen below 768 px). In the session room it moves into the slim session bar as a quiet button and opens the same panel beside the work.

**Your thinking field:** a multiline `field` under the answer with the label "Your thinking" and "(optional)" in chalk-faint. It is collapsed to one line until focused, has a dictation button inside the field, and shows quote chips (from Cite) as `stamp`-radius chips with the orange citation dot.

**Plan strip** (Teach session bar): a compact horizontal run of small station dots for the session's plan.

- **Visited:** filled blue.
- **Current:** the orange you-are-here ring.
- **Ahead:** dashed ring.
- **Goal:** the last station, a flag glyph.
- Hovering or focusing a dot names its concept. When the plan adapts, the new station slides in (`base` duration) and one quiet line appears under the bar for 4 seconds.

**Side question panel:**

- **Trigger:** selecting text in a step shows a small floating toolbar with two pill buttons, "Ask" and "Cite".
- **Panel:** "Ask" opens a right panel (400 px; full screen below 768 px) headed by the quoted text. The panel holds the thread and a composer. The lesson stays in place beside it.
- **Reopening:** a quiet speech-bubble marker on the step reopens the thread.

**Lesson stage** (Teach stage loop):

- **Explain:** a reading column, max 68ch, in short sections. **Inline images** run full column width in a `tile`-radius frame on `ink-raised`, with the citation stamp directly under each image. Figures from the student's slides keep their own colours; diagrams use the glyph palette.
- **"I'm ready":** the single primary button at the end of the explanation, sticky at the bottom of the reading column once the last section is in view. Pressing it opens the re-estimate dial ("How confident are you now?") in place, then the quiz begins on the same stage.
- **Stage progress:** a slim bar under the session bar with four labelled steps: Predict · Learn · Quiz · Cards. The current step is blue, done steps are filled.

**Competence result** ("Where you stand"):

- The overall calibration pair at full width, at `figure` scale.
- Below it, the concepts as compact rows (glyph, name, status mark, small gap figure), sorted by largest gap.
- One primary button, "See your roadmap".

**Practice problem:** one problem at a time on the stage, never more. "Conclude" is a secondary button that reveals the worked solution under the attempt. "Next problem" then becomes the primary.

**Key ideas list** (Concept sheet): short claims in `body`, each followed by its citation stamp and a quiet link to the session it came from. There are no bullets or numbering; ideas are separated by 12 px of space.

### Motion

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | default |
| `fast` | 140 ms | hover, press |
| `base` | 220 ms | sheets, pills, panels |
| `reveal` | 600 ms | signature moments only |

The signature moments:

1. The estimate dial settles.
2. The SYNQ marker slides in and the gap span draws.
3. The Path reveals station by station after setup (40 ms stagger, max 12).
4. A status mark morphs in the session summary.
5. The recovery ladder unfolds.

Under reduced motion, everything becomes an instant state change with the same text.

## Do's and Don'ts

**Do**

- Group by fill and space; let the ink steps do the work borders used to do.
- Give every screen exactly one blue filled button.
- Use orange only for "you" (your estimate, you-are-here, the citation dot, the Gap found mark), and keep it out of glyphs and buttons.
- Show estimates as big mono figures, always in the order Your → SYNQ → Gap.
- Keep the tactile edge for pressables: buttons, stations, choice tiles, answer options.
- Let status be a shaped mark first, and text on focus.
- Write labels in 1-3 words that never wrap.

**Don't**

- Outline panels or cards, or put a 4 px edge on anything you cannot press.
- Draw a side-stripe accent bar (a coloured border on one side of a rounded box). Use a fill step, a leading mark or an outline.
- Use red/rose for a Gap. A gap is information, not failure.
- Use uppercase tracked eyebrows above sections, decorative status dots, or section numbers.
- Use em-dashes or en-dashes in UI copy.
- Use gradients as surfaces, glass, glow, or sparkle icons for AI.
- Put explanatory captions under layouts, build-status notes, or state switchers in the UI.
- Show two primary buttons with the same intent on one screen.
