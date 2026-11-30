---
name: SYNQ Foundation — Strategic IA & Design Brief
version: 0.1 (for Heika's review)
date: 2026-11-30
status: historical reasoning. Applied on 2026-11-30 as PRODUCT.md, IA.md v4, DESIGN.md (seed), TASTE.md and AGENTS.md. Where this brief differs from those files, they win. Superseded parts include the §9 execution plan (the foundation now lives on `main`; there is no `design/foundation` branch) and the advice to drop frontend-design (Heika chose to use all three skills; see TASTE.md §6).
feeds: PRODUCT.md, IA.md, DESIGN.md, AGENTS.md (rewrite after approval)
inputs:
  - Synq_Product_Document_v3.docx (product truth: calibration)
  - IA.md v3.0.1-draft (course/concept/evidence model)
  - original/DESIGN-SYSTEM.md v0.1 (session-first system, Quizlet + Brilliant synthesis)
  - original/quizlet.png, original/briliant.png (visual references)
  - repo PRODUCT.md, AGENTS.md (current agent contract)
decisions-locked:
  - Visual base: REDESIGN. Keep the brand core only (see §6.1).
  - Theme: dark-first. Light is derived and supported.
  - Roadmap art: a generated glyph per concept, not illustrations.
---

# SYNQ Foundation Brief

## 0. Why we start over at the foundation

The stiffness is not a styling bug. Three layers lock it in:

| Layer | What locks it | Fix |
|---|---|---|
| PRODUCT.md "Brand Commitments" | "Refine the installed visual system rather than redesign it… ask before introducing new visual values" | Flip to a redesign around a kept brand core (§6.1) |
| DESIGN.md Part A | A rulebook of components with no composition, no motion choreography, no feel; tactile edge and borders on everything; light clinical desk | Replace the world. The new DESIGN.md leads with feel, composition, and signature moments |
| IA.md §5.1 | "Isi wajib, urut dari atas" read as vertical stacking; a generic graph for a mostly linear concept chain | Priority, not order; the Map becomes a roadmap (path) |

There are also two source documents that disagree, and nobody has reconciled them yet. §3 does that.

---

## 1. Job and audience

**Who arrives:** an Indonesian university student, mid-semester, with lecture slides and notes for one course. They already study with AI, and they feel more ready than they are.

**Their state of mind:** busy, a little anxious about an exam with a date, and allergic to anything that feels like being graded.

**The one question every screen answers:** *How ready am I really, and what should I do next?*

**Visitor mode:**

| Surface | Mode |
|---|---|
| App surfaces | Operate. Precision and calm, with patterns students already know from Quizlet. |
| Onboarding survey, Measure, Path, Gap moment | Treat as Experience inside Operate. These are the moments that carry the product, and they get Brilliant-level craft. |
| Landing (/welcome) | Persuade |
| Help, Source reader | Read |

---

## 2. Outcome and proof

**Product truth (from the Product Document; non-negotiable):**

- the calibration loop: Your estimate → Answer + confidence → See the gap → Recover → Re-estimate
- recovery as the default after a wrong answer
- the exam date as the end point
- the student's own sources, cited

**What no neighbour can claim:** Quizlet tells you what you remember. Brilliant teaches you by doing. NotebookLM answers from your sources. Only SYNQ shows the gap between how ready you *feel* and how ready your *answers* say you are, on your own course, before your exam.

**Success for this prototype round:** in a 60-second click path, a juror understands four things without explanation:

1. Normalization *feels* fine (85) but the evidence says 55.
2. The path shows where that sits on the way to the exam.
3. One click starts recovery.
4. The summary shows the gap closing.

---

## 3. Reconciling the two source documents

`original/DESIGN-SYSTEM.md` (session-first, Indonesian-first, no mastery number) and IA v3 / Product Doc (course-first, calibration, English UI) conflict. The resolution, part by part:

| Topic | Original DESIGN-SYSTEM | IA v3 / Product Doc | Decision |
|---|---|---|---|
| Organizing unit | Session | Course → Concept; session is an event | **IA v3.** Course is home; sessions feed concepts |
| Numbers | "Do not combine into one Mastery number" | Mastery + estimates + gap are the product | **Both, reconciled:** show the *calibration pair* as the product, and keep the original's four separate evidence types underneath (completion, self-confidence, practice with help, independent evidence). SYNQ estimate uses independent evidence only, so hinted attempts never inflate it. |
| "Belum tahu" | First-class option in probes | — | **Keep** as "I don't know yet" in Measure and probes. It records honest uncertainty and lowers the stakes. |
| Lesson loop | Orient → Predict → Check → hint → retry | Predict → explain → check → recovery path | **Merge:** Orient → Predict → Check → (wrong) Gap found → Hint → See the source → Worked example → Try a similar one |
| Guided vs independent practice | Explicitly separated | Not stated | **Keep.** Practice = guided; Exam check = independent. This is what makes the SYNQ estimate defensible. |
| Sidebar | Quizlet-style groups; sessions list | Courses list | **Quizlet structure, IA v3 content** (§4.2) |
| Language | Indonesian-first | English UI | **English UI** (already migrated); localizable later |
| Citations, source states, a11y contract, keyboard, empty/error states | Detailed and good | Thinner | **Adopt the original's contracts verbatim** into the new DESIGN.md and IA.md |
| Demo mastery mechanics (64%, +4/+5) | Demo-only | — | **Drop.** Scenario snapshots replace them. |

---

## 4. Strategic IA thesis: three references, three jobs

> **Quizlet tells you where things are. Brilliant makes the learning feel like progress. SYNQ tells you the truth about your readiness.**

| Reference | Owns in SYNQ | Surfaces |
|---|---|---|
| **Quizlet** (library and shell) | Wayfinding: a calm left index, big bold page titles, filter pills, a "create" banner, search, a floating ask pill | Sidebar, Home, Courses library, Sources, Cards, History |
| **Brilliant survey** (onboarding) | One question per screen, big type, a single choice set, a progress bar, warm encouragement, no forms | New course setup, Your estimate, Measure |
| **Brilliant roadmap** (course path) | A course header with an identity glyph; concepts as stations on one connected line; the current station emphasized; a "continue" affordance on the path | Course → Path |
| **Brilliant lesson stage** | One artifact, one action, local feedback | Session room |
| **SYNQ only** | Calibration pair, Gap moment, recovery ladder, citation stamp | Concept detail, Calibration, Session, Summary |

### 4.1 Sitemap (delta from IA v3)

```
/welcome                         Persuade
/                                Home            (Quizlet "home": continue hero + courses row)
/courses                         Your courses    (Quizlet "Your library": pills + list)   NEW
/courses/new                     Course setup    (Brilliant survey, 6–7 one-question screens)  RESHAPED
/courses/:id                     → /courses/:id/path
/courses/:id/path                Path            (Brilliant roadmap)                       RENAMED from map
/courses/:id/path/:conceptId     Concept         (sheet over the path)
/courses/:id/calibration         Calibration
/courses/:id/sources[/:sourceId] Sources / Source reader
/courses/:id/cards               Cards
/courses/:id/history             History
/courses/:id/sessions/:sid       Session room    (focus mode, no sidebar)
/courses/:id/sessions/:sid/summary
/settings, /help
```

"Exams" stops being a tab. The exam lives in the course header as a date chip ("Final · 6 days"); clicking it opens an exam sheet (date, scope, estimate). This removes one tab and puts the end point where the student always sees it.

### 4.2 Navigation (Quizlet structure)

- **Sidebar:**
  - Home, then Your courses, then a "Start here" group with "New course"
  - a "Your courses" list: course glyph, name, and one quiet status line ("Final in 6 days")
  - footer: Help, Settings, theme
  - Session rows are gone from the sidebar.
- **Top bar:** search ("Search your sources and concepts"), a primary "+" (new course or add source), and the profile.
- **Course:** a course header (glyph, name, exam chip), then filter-style **pills**: Path · Calibration · Sources · Cards · History. Pills, not underlined tabs; this is the Quizlet pattern.
- **Floating "Ask SYNQ" pill** (Quizlet's "Ask Quizlet"): bottom center, opens the tutor grounded in the current course. *Open decision D3.*

### 4.3 The Path (replaces Map)

- A course is shown as **units** (Brilliant's levels) stacked vertically. Each unit is a horizontal row of concept stations joined by one line, like the reference image.
- **Why units:** real courses have 15–40 concepts. One line breaks after about 8. A unit is a group of concepts by prerequisite depth or source chapter.
  - **New IA field:** `Concept.unit`, plus a `Unit { id, name, order }` object.
- **Station:** a tile carrying the generated glyph, the concept name below it, and a status mark on the tile corner.
  - The tactile edge lives here (it is pressable), exactly as in Brilliant.
  - The current/focus station is larger, carries the orange "you are here" marker, and has the Next step card anchored beside it.
- **Status:** shown on the tile's corner mark and its fill treatment, never as a text label under every tile. Full status appears on the Concept sheet.
- **Scope:** concepts outside the selected exam are dimmed, not hidden.
- **Below 768px:** units stack, and each unit's stations run vertically along the line (the Brilliant mobile path).

### 4.4 The survey (Course setup + Measure)

Course setup becomes a Brilliant-style survey: one question per screen, a progress bar on top, big type, and choices as large pressable tiles.

1. "What course is this?" (name, with an optional glyph colour)
2. "Add your sources" (drop zone; processing continues in the background)
3. "When is your exam?" (date, plus "No exam yet")
4. "Here's what we found": the concepts, grouped into units, editable
5. "If the exam were tomorrow, what would you score?" (Your estimate: a big dial or slider; the signature moment, §5)
6. "Let's see where you stand": starts Measure, about 10 min; skippable
7. The Path reveals itself with the first gaps (a transition, not a page load)

Measure uses the same survey shell. Each item adds "How sure are you?" (Sure / Unsure / Guess) and the option "I don't know yet".

### 4.5 Screen inventory: one focal element, one primary action

| Screen | Focal element | Primary action |
|---|---|---|
| Home | "Continue" hero card: the Next step with its reason | Start / Resume |
| Your courses | Course list | New course |
| Course setup (each step) | The single question | Continue |
| Path | The focus station + Next step card | Start the Next step |
| Concept sheet | Calibration pair (Your 85 · SYNQ 55 · +30) | Teach / Practice (one, by status) |
| Calibration | The biggest gap, then the sorted list | Reteach the top concept |
| Session room | The artifact / question | Check |
| Gap found | The gap statement + recovery ladder | Hint (first rung) |
| Session summary | Status changes ("Normalization: Gap found → Building") | Back to the path / Next step |
| Sources | Source list with states | Add source |
| Cards | Due count | Start review |
| History | Timeline | — (browse) |

---

## 5. Signature moments (designed first; everything else follows)

1. **The estimate dial**: Your estimate, captured as a satisfying, tactile, full-screen survey moment.
2. **The reveal**: SYNQ estimate slides in next to yours, and the gap is drawn between them as a measured span (orange marker to blue evidence). This is the product's "aha"; it gets the best motion on the site.
3. **The path with you on it**: the course as a journey, the orange marker on the focus station, the exam at the end of the line.
4. **Gap found → recovery**: the wrong answer is not red failure. It opens a ladder beside the work and keeps the artifact in view.
5. **The summary shift**: status chips morph from old to new state, and the gap visibly shrinks.

If these five are great, the product feels great. If they are generic, no amount of polish elsewhere saves it.

---

## 6. Visual direction thesis (input for the new DESIGN.md; values come in the design session)

### 6.1 Kept brand core

- **Blue = action and structure.** **Orange = "you are here" / your estimate / source marker.** Never a second CTA colour.
- The citation stamp (dashed outline, orange dot, mono locator).
- Mono for numbers, locators and counts.
- Plus Jakarta Sans and JetBrains Mono. Jakarta sits close to Quizlet's bold geometric feel, so it stays.
- Accessibility contracts from the original §12, contrast floors, reduced-motion paths.

### 6.2 Replaced

| Old | New direction |
|---|---|
| Light clinical desk (#F6F7FB + white cards) | **Dark-first** deep navy canvas (Quizlet family, our own hue), with raised surfaces as *filled tones*, not outlined boxes |
| Hairline borders on everything | **Fill and space group content.** Borders only on inputs and the citation stamp |
| Tactile edge on cards and nodes | Tactile edge **only** on primary buttons, survey choice tiles, and path stations (things you press) |
| 14px UI, small titles | **Big, bold titles** (Quizlet "Your library" scale), generous line-height, fewer and larger elements |
| Square-ish tabs and chips | **Pills** for filters and course sections |
| No illustration | **Generated concept glyphs**: abstract SVG marks from 3–4 brand shapes (pill, diamond, circle, bar) in blue/orange/neutral tints, seeded by concept ID. Brilliant-like warmth without an illustrator. |
| Motion barely used | **Choreographed motion** for the five signature moments; quiet elsewhere; full reduced-motion path |
| Explanatory captions | None. Layout and motion carry meaning (already in AGENTS.md) |

### 6.3 Feel (three words)

**Warm · Confident · Honest.** It should feel like a study partner who tells you the truth kindly. Never a dashboard, never a game, never a test.

### 6.4 Anti-references

- Admin dashboards: KPI tiles, data tables as the home screen.
- Gamified streak apps: XP, flames, leaderboards, confetti.
- Exam portals: red marks, scores out of 100.
- Generic AI-SaaS: purple gradients, glass, sparkles everywhere, "Powered by AI" badges.

---

## 7. States and ranges the design must survive

| Thing | Min | Typical | Max |
|---|---|---|---|
| Courses per student | 0 (empty Home) | 3–4 | 8 |
| Concepts per course | 3 | 12–20 | 40 (→ 4–6 units) |
| Sources per course | 0 (processing) | 3–6 | 30 |
| Exams per course | 0 ("No exam yet") | 2 (Midterm, Final) | 4 |
| Concept name length | "1NF" | "Partial dependencies" | "Boundary value analysis for nested conditions" |

Scenarios S1–S5 stay as the test matrix. Every signature moment is checked in S1 (empty / new) and S3 (rich).

---

## 8. Constraints and boundaries

- **Untouched:** the calibration rules (estimate first; order Your → SYNQ → Gap; "Based on"; no cumulative scores), the copy rules in AGENTS.md, English UI, the `src/copy/en.js` contract, scenario fixtures and checks.
- **Platform:** React/Vite web. Desktop 1280–1440 for the demo (projector-safe contrast in dark), usable at 375px.
- **Dependencies:** a motion library is likely needed for the signature moments. Ask before adding one (Motion for React is the candidate).
- **Builders must not invent:** educational content, scoring rules, research claims, or unit names for real courses (generate them from fixtures).

---

## 9. Execution plan (respects one skill per session)

| Step | Session skill | Output | Gate |
|---|---|---|---|
| 0 | — | Pause the agent currently editing Map on `feat/ia-v3`; commit or shelve its WIP. The Path replaces that work. | Heika |
| 1 | impeccable (`init` update + `shape`) | Rewritten **PRODUCT.md** (flip Brand Commitments; add feel, anti-references, signature moments) and **IA.md v4** (English prose; §4 deltas: Path, units, survey, exam chip, courses library, pills) | Heika approves both |
| 2 | impeccable (new-work, world) | **DESIGN.md v3**: new world built on the §6.1 core; composition, glyph system, motion choreography; light theme derived | Heika approves |
| 3 | impeccable (new-work, comp) | Static comps: Home, Path, Survey step 5 (estimate dial), Gap found, Summary; dark, desktop + 375px | Heika picks / corrects |
| 4 | design-taste-frontend *(optional, separate session)* | Independent anti-slop audit of the comps only; findings list, no edits | Heika decides which to apply |
| 5 | impeccable (comp build) | Implement on a new branch `design/foundation` from `feat/ia-v3`, reusing copy, fixtures and checks | finish-reviewer vs comps |

`frontend-design` overlaps with impeccable's new-work and adds a third voice without new capability. I recommend dropping it unless step 4 finds a gap. Also update project **AGENTS.md** in step 1: DESIGN.md is no longer "Part A only", the branch becomes `design/foundation`, and the Path replaces the Map.

---

## 10. Open decisions for Heika

| # | Question | Recommendation |
|---|---|---|
| D1 | Rename "Map" → "Path" in the UI? | Yes. It matches the roadmap metaphor and Brilliant's mental model. |
| D2 | Units: grouped by prerequisite depth (automatic) or by source chapter (editable)? | Source chapter, editable in setup step 4; it matches how students think about a course. |
| D3 | Floating "Ask SYNQ" outside sessions? | Yes, inside a course only. Each question logs a `read`-type evidence event so it still feeds the story. Reverses IA §13 #5. |
| D4 | Your estimate input: dial, slider, or number tiles (50/60/70/80/90)? | Dial on desktop, tiles on mobile. Decide in comps. |
| D5 | Confidence scale | Keep Sure / Unsure / Guess + "I don't know yet" |
| D6 | Exams tab removed (exam in header chip + sheet)? | Yes |
| D7 | Your courses library page needed for 3–4 courses? | Yes, but light: it is where "New course" and course search live, as in Quizlet. |
| D8 | Run the optional design-taste-frontend audit (step 4)? | Yes, it is cheap, and an independent eye catches what the author misses. |
