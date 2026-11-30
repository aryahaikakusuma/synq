---
name: SYNQ
description: Readiness you can trust. A bright, calm study workspace where your estimate meets your evidence.
status: seed (directional). Refresh with impeccable document after the first full build.
version: 4.0.0-seed
date: 2026-11-30
colors:
  canvas: "#F4F5FB"
  surface: "#FFFFFF"
  surface-lifted: "#EEF0FB"
  surface-selected: "#E3E6FA"
  line-subtle: "#E3E6F3"
  line-control: "#7A81A8"
  edge: "#CBD0EE"
  text: "#151937"
  text-soft: "#545B82"
  text-faint: "#646B8F"
  indigo: "#4547D9"
  indigo-press: "#3A3CC4"
  indigo-edge: "#2C2E9E"
  indigo-text: "#3D3FCC"
  indigo-wash: "#ECEDFD"
  you-orange: "#F27D38"
  you-orange-text: "#A4470F"
  you-orange-wash: "#FFF0E6"
  on-orange: "#151937"
  evidence-green: "#13704C"
  evidence-wash: "#E7F6EF"
  alert-rose: "#B42F4F"
  alert-wash: "#FDEEF2"
  focus-ring: "#3D3FCC"
  dark-canvas: "#121316"
  dark-surface: "#1B1C21"
  dark-surface-lifted: "#25262D"
  dark-surface-selected: "#30323B"
  dark-line-control: "#7E8192"
  dark-text: "#F3F3F6"
  dark-text-soft: "#B8BAC6"
  dark-text-faint: "#9093A2"
  dark-indigo: "#8587F5"
  dark-on-indigo: "#121316"
  dark-indigo-text: "#ABADFF"
  dark-you-orange: "#FF9A5C"
  dark-you-orange-text: "#FFB27F"
  dark-evidence-green: "#62D9A8"
  dark-alert-rose: "#FF93A6"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "2.25rem"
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
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.7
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
  field: "12px"
  glyph: "14px"
  tile: "18px"
  panel: "24px"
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
    backgroundColor: "{colors.indigo}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-primary-press:
    backgroundColor: "{colors.indigo-press}"
  button-secondary:
    backgroundColor: "{colors.surface-lifted}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  pill-filter:
    backgroundColor: "{colors.surface-lifted}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "40px"
  pill-filter-active:
    backgroundColor: "{colors.indigo-wash}"
    textColor: "{colors.indigo-text}"
  pane:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "20px"
  station:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.tile}"
    size: "112px"
  station-focus:
    backgroundColor: "{colors.surface}"
    size: "140px"
  glyph-tile:
    backgroundColor: "{colors.indigo-wash}"
    rounded: "{rounded.glyph}"
    size: "40px"
  survey-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.tile}"
    padding: "20px 24px"
  field:
    backgroundColor: "{colors.surface-lifted}"
    textColor: "{colors.text}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "48px"
  citation-stamp:
    textColor: "{colors.text}"
    rounded: "{rounded.stamp}"
    padding: "4px 10px 4px 8px"
    height: "32px"
---

# SYNQ Design System (seed)

> **Status: seed.** This file sets the direction for the build. Colour and type tokens are contrast-checked and binding; component sizes are starting points. After the first full build, run `impeccable document` (refresh) so this file records what shipped. Taste rules and recorded failures live in `TASTE.md`; structure and copy live in `IA.md`.

## Overview

**Creative north star: The Bright Study Desk.** A clean white desk in daylight. On it sits a NotebookLM-style workspace:

- a familiar library shell (Quizlet's structure, not its colours)
- each course drawn as a road to the exam (Brilliant)
- topics that read like well-made documentation (GitBook)
- tools close at hand

One signature moment sits at the centre: your estimate and your evidence side by side, with the gap between them drawn as a measured span.

**Physical scene.** A student at a laptop in a library or a classroom in daylight, and a projector in a bright room. That scene sets the theme:

- **Light is the default:** white working surfaces on a faintly indigo-tinted canvas.
- **Dark is a derived theme** with the same hierarchy, for evening study. Its surfaces are **neutral graphite with no blue tint**; indigo appears only on actions and active states, and orange only for "you". Dark must never read as "all blue".
- **Web first.** The design is set and judged at 1280-1440 px. Mobile (375 px) is complementary: it must work and read well, but it never drives a desktop decision.

**Feel: warm, confident, honest.** A study partner who tells you the truth kindly. Never a dashboard, never a game, never a test paper.

**Not Quizlet.** The references set structure and craft, never colour.

- Quizlet is navy, saturated blue and yellow. SYNQ is white with **indigo** ink and an orange "you".
- If a screen could pass for Quizlet with the logo covered, it failed.

**With the logo covered, SYNQ looks like:**

- white surfaces on a pale indigo canvas
- big, heavy, rounded-geometric titles in deep indigo-ink
- one indigo for action
- one orange that always means "you"
- dashed citation stamps
- mono numerals for every estimate
- small glyph tiles for every topic and course

**Spend boldness in two places only.** The calibration reveal and the Roadmap get the craft budget. The topic page is calm, excellent reading. Everything else is quiet, familiar library UI.

**Dials** (taste skill):

| Dial | App surfaces | Landing |
|---|---|---|
| Variance | 5 | 7 |
| Motion | 5 | 6 |
| Density | 4 | 3 |

## Colors

**Strategy: restrained, with two meaningful accents.**

- White and tinted neutrals carry about 90% of every screen.
- Indigo and orange each have one job. Green and rose are feedback only.
- Light is the default theme; the dark tokens are its derived pair.

### Roles

| Token | Role | Rule |
|---|---|---|
| `canvas` | page ground behind panes | the only full-bleed colour |
| `surface` | panes, cards, stations, choice tiles, the reading column | white; the working surface |
| `surface-lifted` | hover, inputs, secondary buttons, filter pills | one step from white |
| `surface-selected` | selected rows, pressed tiles | |
| `line-subtle` | the hairline around panes and cards on light | structure only, never decoration |
| `line-control` | input outlines on focus, the dashed citation, unselected radios | ≥ 3:1 on white and canvas |
| `edge` / `indigo-edge` | the 4 px lower edge on pressables | shape, not shadow |
| `text` / `text-soft` / `text-faint` | text tiers | `text-faint` only on `surface`, `canvas` and `surface-lifted` |
| `indigo` | primary action fill, progress fill, SYNQ estimate marker, active nav | exactly one indigo-filled button per screen |
| `indigo-text` | links, active labels, the focus ring | |
| `indigo-wash` | glyph tiles, active nav and filter background | |
| `you-orange` | "you": the Your estimate marker, the you-are-here ring, the citation dot, the gap span's start, the Gap found mark | never a button, never text on white (use `you-orange-text`); the you-are-here ring is the largest orange element on screen |
| `evidence-green` / `evidence-wash` | correct answer, the Ready check | feedback only |
| `alert-rose` / `alert-wash` | chosen-wrong answer, failed source, destructive actions | never for a Gap |

### Measured contrast (WCAG 2.1)

**Light (default):**

| Pair | Ratio |
|---|---|
| text / surface | 17.13 |
| text / canvas | 15.74 |
| text-soft / surface | 6.57 |
| text-soft / surface-selected | 5.31 |
| text-faint / surface | 5.20 |
| text-faint / canvas | 4.78 |
| text-faint / surface-lifted | 4.58 |
| white / indigo | 6.65 |
| white / indigo-press | 8.01 |
| indigo-text / surface | 7.55 |
| indigo-text / indigo-wash | 6.51 |
| you-orange-text / surface | 6.02 |
| you-orange-text / you-orange-wash | 5.41 |
| on-orange / you-orange | 6.33 |
| evidence-green / surface | 6.09 |
| alert-rose / surface | 6.07 |
| line-control / surface (non-text) | 3.80 |
| line-control / canvas (non-text) | 3.49 |
| indigo / canvas (non-text) | 6.11 |

**Dark (derived):**

| Pair | Ratio |
|---|---|
| dark-text / dark-canvas | 16.77 |
| dark-text / dark-surface | 15.36 |
| dark-text-soft / dark-surface | 8.81 |
| dark-text-faint / dark-surface | 5.57 |
| dark-text-faint / dark-surface-lifted | 4.94 |
| dark-on-indigo / dark-indigo | 6.00 |
| dark-indigo-text / dark-surface | 8.22 |
| dark-you-orange-text / dark-surface | 9.66 |
| dark-evidence-green / dark-surface | 9.73 |
| dark-alert-rose / dark-surface | 8.08 |
| dark-line-control / dark-surface (non-text) | 4.41 |

**Failing pairs that must never ship:**

- white text on `you-orange`
- `you-orange` as text on white
- `text-faint` on `surface-selected` (4.20)

## Typography

- **Faces** (brand-pinned): **Plus Jakarta Sans** for every word, **JetBrains Mono** for every number that matters. Both are self-hosted.
- **Personality** comes from weight and scale: 800-weight tight titles, a 17 px reading body with generous leading, and big mono figures for estimates.

| Role | Use |
|---|---|
| display | Landing hero, the survey question, the Roadmap reveal |
| headline | Page titles: Home, Your courses, the course name, the topic title |
| title | Unit titles, topic section headings (h2), pane headings |
| body | Topic reading, reasons, Ask replies (68ch) |
| ui | Buttons, pills, nav, list rows |
| label | Metadata, helper text, status text |
| figure | Estimates and gap numbers |
| mono | Locators, counts, dates, keyboard hints |

**Rules:**

- **Size and case.** Nothing below 13 px. No uppercase tracked eyebrows. Sentence case.
- **Emphasis** uses the same family (bold or a colour step). No gradient text.
- **Measure.** Prompts are capped at 34ch, prose at 68ch.

## Layout

### Shell

| Element | Spec |
|---|---|
| Canvas | `canvas`, with 12 px gutters around panes |
| Global sidebar | 256 px; part of the canvas (no card); rows are full-width rounded `pill` rows; the active row is `indigo-wash` with `indigo-text`. Collapses to a 72 px rail. **No visible scrollbar** unless the content overflows, then a thin scrollbar that appears on hover. |
| Top bar | 64 px on the canvas: a wide search field (`surface`, `line-subtle` hairline), a "+" round button (`surface-lifted`, `text` icon, never indigo) and the avatar |
| Home and Your courses | content in a `surface` pane, max 1200 px |

### Course workspace (three panes)

The panes are white rounded cards (`pane`, `panel` radius, `line-subtle` hairline) floating on the canvas, separated by 12 px gutters, like NotebookLM.

| Pane | Spec |
|---|---|
| Global sidebar | starts as the rail inside a course |
| Course nav (left) | 288 px: the course glyph, name and exam chip at the top; "Roadmap"; units with topic rows (36 px, status mark leading); the current topic expands to its "On this page" outline; Sources at the bottom |
| Centre | the Roadmap and Calibration view up to 1100 px; the topic reading column 720 px, centred |
| Tools (right) | 344 px: "Create" as a 2 x 2 grid of tool tiles, then the Library with filter pills and rows |
| Pane header | a 52 px row with the pane title (`label`, `text-soft`) and a collapse icon button at its outer edge |
| Collapsed pane | the pane folds into a 44 px vertical strip on the canvas with one icon button (`panel-left` / `panel-right`) and a tooltip. No floating circles over the content. |
| Focus moments | the quick quiz, exam conditions and the topic quiz fold both side panes and restore them afterwards |

- Panes slide with `base`, transform only. The centre reflows once at the end, and the panes snap under reduced motion.
- The open or closed state is remembered per device.

### Roadmap (signature)

- **Header:** the course name (`headline`), the exam chip, readiness ("5 of 12 ready"), and a compact calibration pair that opens the Calibration view.
- **Units** stack vertically. Each has a title row: the unit name and "5 of 8 ready".
- **Inside a unit,** stations sit on one horizontal line: a 3 px connector in `surface-selected`, solid between done stations and dotted ahead. Labels sit centred under each tile, at most 2 lines.
- **The focus station** is larger (140 vs 112 px) and wears the orange you-are-here ring. It anchors the **Next step card** to its right: at least 320 px wide, with a title, a reason and one button whose label stays on one line.
- **Done stations** turn grey with a check. Grey is reserved for done.
- **Out-of-scope stations** keep their colour behind a dotted connector.
- **Mobile:** the line turns vertical, with 80 px tiles on the left and labels on the right.

### Survey (signature)

- A full-height focus layout: one white `pane` centred on the canvas, max 880 px.
- A progress bar on top (`indigo` fill on `surface-lifted`, no track border).
- The question at `display` scale, left-aligned.
- Choice tiles in a 2-column grid; "Continue" bottom-right; "Back" as quiet text bottom-left.

### Calibration pair (signature)

- A horizontal 0-100 scale.
- **Your estimate:** an orange marker with an orange `figure` number.
- **SYNQ estimate:** an indigo marker with an indigo number.
- **The gap:** the span between them, tinted from `you-orange-wash` to `indigo-wash` and labelled `+30` in mono, with its one-line meaning.
- The text row always reads Your → SYNQ → Gap.

### Topic page (GitBook reading)

- **Title block:** the unit name (`label`), the topic title (`headline`), the status mark, and one meta line (reading time, sources).
- **Predict box:** a `surface-lifted` panel with one question, "Your thinking" and a quiet "Skip". It folds to one line once answered.
- **Sections:** h2 in `title`, `body` at 68ch, 48 px between sections.
  - Inline images sit full column width in a `tile` frame on `surface-lifted`, with the citation stamp under each.
  - Key ideas are underlined in `indigo-wash` and collected at the end of their section.
- **End of page:** "I'm ready" (the single primary button), then in place the flashcard round, the re-estimate dial, the required quiz and the topic result.
- **Footer:** "Previous topic" and "Next topic" as two side-by-side cards.

### Breakpoints

| Width | Behaviour | Priority |
|---|---|---|
| 1440+ | rail; course nav and Tools open | **design target** |
| 1280-1439 | course nav open; Tools folded | **design target** |
| 1024-1279 | both side panes folded; each opens as an overlay drawer with a scrim | supported |
| < 768 | panes open as full-screen sheets; single column; vertical Roadmap | complementary: works and reads well; not polished first |

Spacing follows the scale only: 48 px between sections, 24 px between groups, 12 px between items, and more space above a heading than below it.

## Elevation & Depth

On light, depth comes from four things:

1. **White on canvas:** panes and cards are `surface` on `canvas`, with a `line-subtle` hairline.
2. **Fill steps:** surface → lifted → selected.
3. **The tactile edge:** a 4 px lower edge in `edge` (`indigo-edge` on primary), only on things you press: primary buttons, survey choice tiles, stations, tool tiles, answer options. Pressing moves the element 2 px down and shrinks the edge to 2 px.
4. **Shadows only on overlays:**
   - sheets and dialogs: `0 24px 64px rgb(21 25 55 / 0.16)`
   - menus and popovers: `0 8px 24px rgb(21 25 55 / 0.12)`

Panes, cards and rows never get a drop shadow.

## Shapes

| Shape | Radius | Used for |
|---|---|---|
| `pill` | 999px | buttons, filter pills, nav rows, chips, the exam chip |
| `panel` | 24px | panes, sheets, the Next step card, the Predict box, previous/next cards |
| `tile` | 18px | stations, survey choices, tool tiles, answer options, image frames |
| `glyph` | 14px | glyph tiles |
| `field` | 12px | inputs, search, textareas |
| `stamp` | 6px | citation stamps |

### Glyphs (topics and courses)

Every glyph is a **contained icon tile**, never loose shapes:

- **Tile:** a `glyph`-radius square in `indigo-wash`, at 40 px in the sidebar, course nav and rows, and 56 px inside stations.
- **Inside the tile:** 2 shapes from {circle, diamond, bar, quarter-disc, pill}, drawn on a 24-unit grid **inside a 4-unit safe padding**.
  - Every shape is clipped to the tile. Nothing pokes out of the tile or overlaps its edge.
  - Shapes never cross the tile corners.
- **Colour:** one shape in `indigo`, one in `indigo` at 45% opacity. Never orange.
- **Seed:** deterministic from `glyphSeed`, so the same topic always shows the same glyph.
- **Never:** letters, faces, logos.
- **Done topics:** the tile turns `surface-lifted` and the shapes `text-faint`.

**Status marks** lead each topic row in the course nav (16 px) and sit on a station's top-right corner (22 px):

| Status | Mark |
|---|---|
| Ready (done) | the whole station turns grey: `surface-lifted` fill, no edge, a greyed glyph, the label in `text-soft`, and a `text-soft` check circle. It stays pressable for review; the edge returns on hover and focus. |
| Building | half-filled ring, `indigo` |
| Gap found | open triangle, `you-orange-text` |
| Underconfident | ring with an up-arrow, `indigo-text` |
| Not measured | dashed ring, `text-faint`; full-colour tile |

**Grey means done, and nothing else.** There is no locked state.

## Components

**Buttons**

- **Primary:** an indigo pill, 48 px, with the tactile edge. One per screen; the centre pane owns it.
- **Secondary:** a `surface-lifted` pill with no edge.
- **Quiet:** text only in `text-soft`, with a `surface-lifted` hover fill.
- Labels are 1-3 words and never wrap.

**Filter pills:**

- **Inactive:** `surface-lifted`.
- **Active:** `indigo-wash` with `indigo-text`, plus `aria-current`.

**Course row:** a row with a 40 px glyph tile, the name (`title`), a status line (`label`, mono days), and the biggest gap as a small calibration pair. The whole row is the link.

**Next step card:** a `surface` card with a `line-subtle` hairline, the action as its title, one reason line in `text-soft`, and one primary verb button.

**Answer option:**

- A `tile` with a radio indicator.
- Selected: `surface-selected` + a 2 px `indigo` outline.
- After Check: green outline, check and "Correct"; or rose outline and "Not this one". The verdict is always in text.

**Confidence input:** four pills: Sure · Unsure · Guess · I don't know yet (S / U / G / D).

**Recovery ladder:** four rungs beside the attempt. The current rung is expanded, opened rungs stay readable, and "Skip" is quiet text.

**Citation stamp:** a dashed `line-control` outline, a 6 px `you-orange` dot, the source short name, and a mono locator (`p. 13`). The outline turns solid on hover.

**Grounding label:** "From your sources", "Extra explanation", "Not backed by a source".

**Tool tile:**

- A `tile` on `surface-lifted` with the tactile edge, a 24 px icon and a 1-2 word label (Quiz · Flashcards · Ask SYNQ · Learn toward a goal).
- Pressing it turns the Tools pane into that tool's form, with a quiet "Back".

**Scope picker:** units expandable to topics with status marks, a Sources group, and "{exam} scope" as a preset. The count sits in the form's primary button ("Create quiz · 6 topics").

**Library row:** 56 px, with a kind icon, an editable title, a scope line, a mono date, and the last result as a status mark or gap figure. It never shows a score.

**Ask SYNQ:** a thread in Tools.

- A selected passage arrives as a quote with its stamp.
- Replies are unboxed `body` with citations. The student's messages are right-aligned `surface-lifted` bubbles.
- Send with `Ctrl+Enter`.

**Your thinking field:** a multiline `field` labelled "Your thinking (optional)". It stays one line until focused, has a dictation button inside, and shows Cite quotes as stamp chips.

**Plan strip** (a planned topic page): small station dots.

- Visited: `indigo`.
- Current: the orange ring.
- Ahead: a dashed ring.
- Goal: a flag.

**Selection toolbar:** selecting text shows "Ask" and "Cite" pills. "Ask" opens Tools on Ask SYNQ with the quote.

**Topic progress:** a slim sticky bar with Predict · Read · Cards · Quiz. It becomes "Done · {date}" when the topic is done.

**Inline image:** full column width in a `tile` frame. The stamp sits under it, and clicking enlarges it with its source page.

**Competence result:** the overall calibration pair at full width; topics as compact rows sorted by largest gap; "See your roadmap".

**Guided problem** (a Library quiz): one problem at a time. "Conclude" reveals the worked solution, then "Next problem".

**Key ideas list:** short claims in `body`, each followed by its stamp, separated by 12 px.

### Motion

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | default |
| `fast` | 140 ms | hover, press |
| `base` | 220 ms | panes, sheets, pills |
| `reveal` | 600 ms | signature moments only |

Signature moments:

1. The estimate dial settles.
2. The SYNQ marker slides in and the gap span draws.
3. The Roadmap reveals station by station (40 ms stagger, max 12).
4. A status mark morphs on the topic result.
5. The recovery ladder unfolds.

Reduced motion turns every one of these into an instant state change.

## Do's and Don'ts

**Do**

- Put white working surfaces on the pale canvas, and group content by space and fill.
- Use exactly one indigo-filled button per screen.
- Use orange only for "you", never in glyphs or buttons.
- Show estimates as big mono figures in the order Your → SYNQ → Gap.
- Keep the tactile edge for pressables only.
- Let every side pane fold to a slim strip and come back from one icon button.
- Draw every glyph as a contained tile.
- Make every screen show real content from the content module, never only a heading.

**Don't**

- Use saturated royal blue or navy as the brand, or a dark canvas by default (F17).
- Let glyph shapes spill outside their tile (F18).
- Show native scrollbars or scroll arrows in the sidebar (F20).
- Float big circular toggle buttons over content (F21).
- Drop-shadow panes or cards, or put the edge on anything you cannot press.
- Draw side-stripe accent bars, uppercase eyebrows, decorative dots or section numbers.
- Use em-dashes or en-dashes in UI copy.
- Use gradients as surfaces, glass, glow, or sparkle icons for AI.
- Put explanatory captions, build-status notes or state switchers in the UI.
