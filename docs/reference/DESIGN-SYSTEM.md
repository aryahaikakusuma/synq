# SYNQ Design System

Version: 0.1 — reference-grounded design and product specification  
Prepared: 29 November 2026  
Status: proposed implementation contract, not a description of a shipped application

> **A familiar study sidebar. An interactive lesson at the center. Evidence within reach.**
>
> SYNQ combines Quizlet's navigation, Brilliant's learning-by-doing, and the supplied session-first IA. Its annotated study-desk identity uses blue ink, restrained orange markers, tactile controls, and source-linked explanations.

## 1. How to use this document

This specification covers SYNQ's product context, IA, visual foundations, components, learning interactions, accessibility, and acceptance criteria. Apply it consistently across screens.

The supplied folder contained references, not application code. No framework, backend, database, upload pipeline, production scoring, or implemented feature was verified. Routes, components, dimensions, and behaviors are **proposed** unless marked observed or inherited.

### Authority and conflict resolution

1. User brief: **Brilliant-led interaction and visual craft; Quizlet-like feature sidebar; supplied IA for application organization.**
2. `SYNQ IA-reference`: sessions, Teaching/Practice, planning, diagnostics, contextual support.
3. `SYNQ DESIGN-reference`: layout/interaction inspiration, not competitor feature catalogs.
4. `DESIGNmd REFERENCE.txt`: SYNQ identity, source grounding, typography, learning tools.
5. YouTube guide: reusable design rules, progressive disclosure, identity beyond the logo.
6. This document resolves conflicts and missing details; validate decisions through user testing.

The original reference remains untouched. This specification replaces its four-page top-tab layout and separates prototype scoring/visual rules from production requirements.

### Evidence labels

- **Observed:** directly visible in a supplied image or sampled recording, or stated in the guide's retrieved captions.
- **Inherited:** explicitly specified in `DESIGNmd REFERENCE.txt`, but not proven implemented.
- **Proposed:** a SYNQ design decision that combines the brief and evidence.
- **Unresolved:** a product or engineering decision still requiring validation.

## 2. Product context

### 2.1 Product definition

SYNQ is a source-grounded, AI-assisted study workspace that helps learners turn their own material and goals into a guided learning session, interactive explanations, targeted practice, and evidence of understanding.

It is a **study desk, not an analytics dashboard**, and a **learning experience, not an unrestricted chat interface with a quiz attached**.

The product's trust question is: **“Is this explanation actually supported by my material?”** The learning question is: **“Can I use this idea myself?”** Every major screen should help answer at least one of these.

### 2.2 Audience and situations

Audience hypothesis: Indonesian-speaking university students and independent learners using lectures, notes, and slides for exams or presentations. Reference subjects—mathematics, programming, information management, software testing—are examples, not product limits.

Core situations:

- “I have lecture slides and need to understand the topic.”
- “I need to explain this material confidently in a presentation.”
- “I understand the definition but cannot solve a new problem.”
- “I want to practice the concepts I am uncertain about.”
- “I need to return to yesterday's session without starting over.”
- “I want to check where an AI explanation came from.”

### 2.3 Jobs to be done

|Job|Learner outcome|Design implication|
|---|---|---|
|Bring material|A usable source becomes part of a session|Clear attachment and processing states; no fake instant ingestion|
|Set an outcome|The session knows what the learner wants to do|Ask one useful goal question before generating a long plan|
|Establish a starting point|Known concepts and uncertainties are distinguished|Low-pressure diagnostic probes; explicit “Belum tahu”|
|Learn by doing|The learner manipulates, predicts, explains, or applies an idea|A focused interactive stage, not only paragraphs and MCQs|
|Get unstuck|Help addresses the exact attempt|Contextual hints, explanation, and worked steps|
|Practice independently|The learner transfers knowledge to new examples|Separate supported learning from assessment evidence|
|Verify a claim|The learner can inspect the original source|Persistent citation patterns with precise locators|
|Resume|Progress and unfinished work survive navigation|Session history, saved checkpoints, and clear save status|

### 2.4 Scope and feature confidence

**Core design scope:** session history, Teaching and Practice, material attachment, goal clarification, diagnostic checks, a session learning plan, rich explanations, contextual tutor support, interactive tasks, flashcards, quizzes, citations, and a session summary.

**Source types:** PDF, YouTube, and notes are inherited requirements; PPTX, visible in the IA still, is a candidate. Show only supported ingestion formats. Do not advertise PPTX extraction, YouTube transcription, OCR, or arbitrary file access before implementation.

**Supporting proposals:** a cross-session material library, a reusable flashcard collection, and a Home-like resume view. These organize existing study artifacts; they do not imply a public content marketplace.

**Not automatically in scope:** Quizlet's study groups, commercial exam catalog, games, podcasts, textbook marketplace, paywalls, or notifications; Brilliant's mascot, subscriptions, rewards economy, streaks, or proprietary curriculum; the IA app's API-key management, plugin marketplace, model selector, raw agent logs, or filesystem tools.

### 2.5 Success measures

Measure completed learning goals and useful study behavior, not only time spent:

- Time from a ready source to the first useful learning interaction.
- Successful session resume without lost work.
- Independent correctness on new examples, separately from hinted attempts.
- Whether a learner can locate the source of an explanation.
- Recovery after “Belum tahu,” incorrect answers, and failed generation.
- Completion of a planned study objective without unnecessary navigation.

No retention target, mastery percentage, performance claim, user count, or commercial outcome is established by the supplied materials.

## 3. Reference synthesis and design direction

### 3.1 What comes from where

|Reference|Observed / inherited qualities|SYNQ adoption|Deliberately not copied|
|---|---|---|---|
|Quizlet recording|Persistent left menu; grouped features; library filters; folder creation; selected navigation; dedicated practice views|Grouped icon-and-label sidebar; searchable collections; stable wayfinding; clear feature access|Its whole feature catalog, dark-purple branding, upsells, social features, or dense promotional feed|
|Brilliant recording|Spacious lesson stage; concrete manipulation; code/image exercises; Check → feedback → Continue; contextual tutor; prerequisite progression|One meaningful activity at a time; visible cause and effect; local feedback; graduated help; focus mode|Koji, branded illustrations, exact green/purple palette, forced setup length, XP-loss pressure|
|IA image and recording|Teaching/Practice; searchable sessions; goal questions; probes; planning graphs; teaching arcs; reasoning; in-session checks|Session-first product model; Plan remains contextual; learning and assessment components inside a coherent session|Desktop-agent settings and implementation logs as learner-facing navigation|
|Landing JPEG|Large centered headline; spacious blue hero; central product preview crossing into the next section|Optional public-page composition: strong statement, real product demonstration, generous whitespace|Unverified reviews, course counts, customer logos, stock course-marketplace positioning|
|Existing SYNQ text|Annotated card desk; indigo/tangerine; mono citations; tactile controls; Indonesian-first voice|Study-desk identity and evidence-first interaction; primary updated to blue|Four global numbered tabs; repeated dark heroes; universal heavy cards; hardcoded mastery as real evidence|

**Combination rule:** Quizlet tells the learner **where to go**. The IA references determine **what belongs where**. Brilliant informs **what happens while learning**. SYNQ explains **why the answer can be trusted**.

### 3.2 Creative north star: The Guided Study Desk

A calm, organized desk around a lively learning surface. The sidebar behaves like a dependable index. The center behaves like a workbook you can manipulate. Citations behave like annotations that open the underlying evidence.

The interface should feel intelligent, warm, and exact—not corporate, childish, or like a developer console.

Recognizable signatures:

1. A grouped, quiet sidebar with a blue active state and a small tangerine position marker.
2. A centered lesson artifact with a stable action dock and specific feedback.
3. A citation footer in the same relative position on claim-bearing blocks.
4. Restrained cardstock depth on things that can actually be pressed.
5. A learning plan that connects prerequisites to a learner's stated goal.

**Logo-cover test:** hide the wordmark on the sidebar, lesson, plan, and source drawer. They should still look like the same product through spacing, type, interaction states, and evidence treatment.

### 3.3 Principles

- **Attempt before explanation overload.** Give learners something small to predict, manipulate, or answer.
- **One next step, visible.** Secondary choices remain accessible without competing with the primary action.
- **Keep the artifact in view.** Help, feedback, and citations refer to the learner's actual work.
- **Progressive disclosure, not feature removal.** Features live in stable places; rarely used controls move into contextual menus.
- **Source-grounded does not mean infallible.** A citation proves a link to material, not that every inference is correct.
- **Support without shame.** “Belum tahu” is meaningful information, not a punishment.
- **Navigation and tutoring are different systems.** Never make two visually identical sidebars compete.
- **Practice is not always assessment.** Hints and retries support learning but must not inflate independent performance.

### 3.4 Applying the YouTube guide

Guide: [Why All AI-Generated Websites Look the Same (And How to Fix It)](https://www.youtube.com/watch?v=7ZUD9H431FE), Made By Chip, 17:05, published 30 October 2026.

- **01:19–02:37; 07:57–08:02:** identity exceeds logos/colors; apply the logo-cover test.
- **05:44–08:14:** badges, gradients, emoji icons, repetitive layouts, and generator defaults need a product reason.
- **06:44–07:49:** progressive disclosure reduces competing actions; keep one clear primary action.
- **11:18–11:35:** turn taste into explicit typography, color, control, imagery, and component-state rules—not “make it modern.”
- **11:42–15:08:** test reusable decisions across sidebar, lesson, source view, and settings—not just a hero.
- **15:08–15:58:** use references and font/icon resources intentionally, without copying.

Evidence: captions only, not video frames or extracted on-screen tokens.

## 4. Information architecture

### 4.1 The organizing model

**A session is the primary workspace.** It has a goal, material, a mode, a learning plan, interactions, learner attempts, and resumable state. A course/module hierarchy must not be imposed as a prerequisite for starting a session.

Teaching and Practice are entry modes. A Teaching session can contain diagnostic probes and understanding checks without changing into a different global destination.

### 4.2 Proposed sitemap

```text
Public site
├─ Landing
└─ Sign in / account entry

Study workspace
├─ Belajar baru                     Start a Teaching session
├─ Latihan                          Start or resume focused practice
│  ├─ Pilih konsep                  From available learning concepts
│  ├─ Tulis tujuan                  Describe what to practice
│  └─ Bawa soal sendiri             Supply a problem
├─ Koleksi
│  ├─ Bahan belajar                 Proposed cross-session source library
│  └─ Kartu belajar                 Proposed saved flashcard collection
├─ Sesi
│  ├─ Cari sesi
│  ├─ Semua / Belajar / Latihan
│  └─ Recent and older named sessions
│     └─ Session workspace
│        ├─ Goal and session status
│        ├─ Rencana                 Session-scoped plan
│        ├─ Materi                   Sources used by this session
│        ├─ Teaching / practice stage
│        ├─ Tutor                    Contextual assistance
│        └─ Session summary
└─ Utilities
   ├─ Bantuan
   └─ Pengaturan
      ├─ Account and privacy
      ├─ Language and accessibility
      ├─ Theme and motion
      └─ Keyboard shortcuts
```

Public account flows, Help, and library views are supporting proposals; they are not demonstrated implementations. Hide unbuilt destinations rather than shipping dead links.

### 4.3 Sidebar anatomy

Use the **Quizlet-style organization**, not a replica of its exact labels.

1. **Identity:** SYNQ mark and collapse control.
2. **Primary entry points:** prominent `Belajar baru`, then `Latihan`.
3. **Koleksi:** quiet feature rows for supported reusable materials and flashcards.
4. **Sesi:** search, a three-way type filter, then resumable sessions.
5. **Utility footer:** help and settings; account control if supported.

Feature rows: leading 20 px icon, readable label, optional meaningful count, and a consistent hit area. Group labels should be visually quieter than destinations. Avoid a pill for every row.

Session rows: title, mode icon, and one short status or recency line. Examples: `Menunggu jawaban`, `Siap dilanjutkan`, `Tersimpan 2 menit lalu`. Do not show multiple metrics on each row.

A selected session has the strongest active treatment. The entry-point mode may remain indicated in the header, but should not create two equally strong active sidebar rows.

### 4.4 Session header and contextual panels

Header content, left to right:

- Mobile menu / collapsed-rail control when needed.
- Session title, with a rename action in its menu.
- A quiet `Belajar` or `Latihan` mode indicator.
- `Rencana`, `Materi`, and focus-mode controls.
- Save state when it requires attention.

`Rencana` opens the **current session's** plan and highlights its current concept—not a global page. `Materi` opens its sources. Tutor, plan, and source details share one panel slot, one at a time.

A citation preserves its originating Tutor/Plan panel, scroll, and draft. Close/Back restores that panel before focusing the citation; if the invoker is gone, focus the relevant session context control.

Browser Back preserves meaning: opening sources retains attempts; returning from full-page views restores session and scroll.

### 4.5 Proposed route contract

These paths describe navigation intent, not an existing router or API.

|Path|Purpose|
|---|---|
|`/`|Public introduction when signed out; resume/start entry when signed in|
|`/learn/new`|Begin a Teaching session|
|`/practice/new`|Pick concepts, state a target, or bring a problem|
|`/sessions/:sessionId`|Resume a specific session|
|`/sessions/:sessionId/plan`|Deep-linkable session plan; may render as a panel|
|`/sessions/:sessionId/sources/:sourceId`|Deep-linkable source context|
|`/library`|Material collection, when implemented|
|`/flashcards`|Reusable flashcard collection, when implemented|
|`/settings`|Learner preferences|

### 4.6 Conceptual entities

|Entity|Minimum design-relevant information|
|---|---|
|Session|Stable ID, title, mode, goal, timestamps, status, active step, save state|
|Source|ID, title, type, processing state, version, ownership, available locators|
|Citation|Source/version ID, exact page/slide/time/section locator, supporting excerpt, verification state|
|Goal|Desired capability, optional deadline/context, learner-confirmed wording|
|Concept|Label, prerequisites, evidence summary, current learning state|
|Plan|Ordered/dependent concepts, current position, goal relationship, revision history|
|Activity|Type, prompt, source links, answer structure, hint policy, completion criteria|
|Attempt|Learner answer, reasoning, hint usage, result, timestamp, stable submission ID|
|Progress evidence|Which concepts were assessed, under what conditions, and with how much evidence|

This is a UI/domain model, not a prescribed database schema or backend architecture.

## 5. Core journeys

### 5.1 First useful Teaching session

1. Select `Belajar baru`.
2. Add supported material or enter a topic. Explain whether the session will be grounded in supplied sources or general knowledge.
3. Show upload/processing status. The learner may state a goal while processing continues, but source-grounded generation waits for a ready source.
4. Ask: `Setelah sesi ini, kamu ingin bisa apa?` Offer a small set of relevant choices and free text.
5. Ask only necessary follow-up context, such as presentation audience or exam format.
6. Offer a short diagnostic where useful; allow `Belum tahu` and explain the option to start with the basics.
7. Present a concise proposed plan, its rationale, and `Mulai belajar`.
8. Begin one concrete interaction. Collect secondary preferences later.

Do not reproduce a long mandatory questionnaire, subscription interruption, or demographic collection unless a justified product requirement exists.

### 5.2 The Brilliant-inspired lesson loop

```text
Orient → Predict or manipulate → Observe → Check
                                     ├─ Correct → Explain why / Continue
                                     ├─ Not yet → Specific hint → Retry
                                     └─ Unsure → Scaffold → Worked step → New attempt
```

Each step has one concept, one meaningful artifact, and one primary action. Content may be an image, graph, sequence, code construction, sortable relationship, parameter simulation, short answer, or carefully chosen multiple-choice question.

Use interactive formats only when they teach the concept. Not every topic needs a slider, simulator, or draggable diagram.

Example proposal based on the IA's software-testing context:

- Goal: write a reproducible test case.
- Artifact: editable preconditions, steps, test data, and expected result.
- Prompt: identify the missing condition in a sample test.
- Action: select or edit the relevant part; then `Periksa jawaban`.
- Feedback: highlight the missing precondition and explain why another tester could not reproduce the result.
- Evidence: source citation to the learner's relevant slide.
- Transfer: a different scenario with less scaffolding.

Any example source/page displayed in a prototype must be explicitly synthetic until connected to real material.

### 5.3 Help without leaving the work

- First offer a small hint tied to the exact control or mistaken step.
- Then explain the relevant concept using the attached material.
- After repeated uncertainty, show a worked step rather than repeatedly asking the learner to explain confusion.
- Offer `Coba lagi` with the original work preserved, or a fresh equivalent problem.
- Keep `Lanjutkan pelajaran` distinct from closing the tutor.
- A correct answer can still expose `Kenapa?`; correctness does not prove understanding.

### 5.4 Practice

Entry choices follow the IA: select concepts, describe a target, or supply a problem. Flashcards, quizzes, and interactive tasks are formats inside Practice—not separate incompatible learning products.

Before beginning, communicate the mode:

- **Guided practice:** hints, sources, and retries are available.
- **Independent check:** help may be deferred until submission; label the policy clearly.

After a set, show what was attempted, what was independent, what required help, and the next recommended action. Avoid an unexplained percentage or a wall of achievement badges.

### 5.5 Resume and exit

Autosave durable learning state where supported. Show `Menyimpan…`, `Tersimpan`, or `Belum tersimpan` honestly. Save-and-exit is the default; a confirmation is needed only for genuinely unsaved or destructive changes.

Resume the same step, attempt, input draft, and relevant panel. Do not threaten loss of fictitious XP to keep the learner in a session.

## 6. Visual foundations

### 6.1 Theme strategy

Provide coherent light/dark themes. Recordings inspire dark mode, not theme changes between onboarding and lessons. Default to system preference; persist learner overrides. Marketing may be light; authenticated navigation must not switch themes unexpectedly.

**Color hierarchy:** primary blue (`action`), secondary orange (`marker`, tangerine), tertiary **TBD**—no token or use until decided. User direction supersedes inherited indigo. These **normative proposed tokens** retain neutral/feedback colors and complete control/dark states.

### 6.2 Color tokens

|Token|Light|Dark|Role|
|---|---|---|---|
|`canvas`|`#F6F7FB`|`#111428`|Main workspace background|
|`surface`|`#FFFFFF`|`#1A1F3D`|Sidebar, cards, lesson stage|
|`surface-inset`|`#EEF0F8`|`#23294F`|Inset blocks, neutral control areas|
|`text-primary`|`#181C3A`|`#F8FAFC`|Headings and reading text|
|`text-secondary`|`#5A6182`|`#B4BBD8`|Metadata and secondary copy|
|`border-subtle`|`#E2E6F3`|`#2E3666`|Decorative separators and containers|
|`border-control`|`#7C85A5`|`#7480AF`|Necessary input/option boundaries|
|`edge-tactile`|`#CFD5E8`|`#0B0D1C`|Physical lower edge of neutral controls|
|`action`|`#2563EB`|`#79AEFF`|Primary blue action and selected state|
|`action-hover`|`#1D4ED8`|`#9CC3FF`|Hover on primary fill|
|`action-edge`|`#1E40AF`|`#365FA8`|Primary tactile edge|
|`on-action`|`#FFFFFF`|`#111428`|Text/icon on primary fill|
|`action-wash`|`#EFF6FF`|`#192F50`|Selected navigation, citations|
|`marker`|`#F27D38`|`#FF9B61`|Secondary orange: position and changed state|
|`marker-wash`|`#FFF0E6`|`#3D2A24`|Low-emphasis current-position background|
|`marker-text`|`#A8480F`|`#FF9B61`|Text on marker wash|
|`marker-edge`|`#B85116`|`#A85C32`|Restrained marker depth|
|`on-marker`|`#152B50`|`#111428`|Text/icon on marker fill|
|`success`|`#17724E`|`#72DBAF`|Correct/verified text and meaningful outlines|
|`success-wash`|`#E8F7F1`|`#173B31`|Correct/verified surface|
|`error`|`#B2344F`|`#FF9AB0`|Incorrect/destructive text and outlines|
|`error-wash`|`#FDEEF2`|`#432333`|Incorrect/error surface|
|`brand-deep`|`#152B50`|`#152B50`|Optional brand field, not every page header|
|`on-brand-deep`|`#F8FAFC`|`#F8FAFC`|Text on deep brand field|
|`marker-on-deep`|`#FF9B61`|`#FF9B61`|Warm annotation on deep brand field|

Use `action` as text on `action-wash`; use `text-primary` on neutral surfaces. Do not assume `on-action` belongs on an outline button.

**Ink-and-highlighter rule:** blue owns action and structure; tangerine marks current position, a changed value, or a grounded annotation. Orange is not a second primary CTA color.

**Signal rule:** green = verified/success; coral = error/incorrect. These are feedback colors, not tertiary branding. File types use neutral/blue icons and text labels, not green for notes.

**Saturation rule:** neutral surfaces dominate working screens. Prefer no large saturated field in lessons; allow at most one for a purposeful diagram or marketing demonstration. Do not put a navy hero above an orange simulator on every page.

### 6.3 Checked contrast examples

Approximate WCAG contrast ratios calculated from the token hex values:

|Foreground / background|Ratio|
|---|---:|
|White / light primary action|5.17:1|
|Light secondary text / light canvas|5.66:1|
|Deep blue label / tangerine fill|5.20:1|
|Deep tangerine text / tangerine wash|5.24:1|
|Light success text / success wash|5.35:1|
|Light error text / error wash|5.34:1|
|Dark primary text / dark surface|15.35:1|
|Dark secondary text / dark surface|8.45:1|
|Dark action text / dark surface|7.12:1|
|Dark primary-button label / dark action fill|8.07:1|
|Light action text / light action wash|4.75:1|
|Dark action text / dark action wash|5.95:1|
|White / light action hover|6.70:1|
|Dark button label / dark action hover|10.10:1|
|Light control outline / white surface|3.65:1|
|Dark control outline / dark surface|4.17:1|

Ratios cover listed static pairs only; recheck component combinations, overlays, hover states, and generated graphics.

No white text on light tangerine. Subtle borders are decorative; necessary control outlines use `border-control`. Never fade whole inactive cards containing readable text.

### 6.4 Typography

Inherited families:

- **Plus Jakarta Sans:** headings, body, navigation, buttons.
- **JetBrains Mono:** exact source locators, counters, code-related notation, keyboard hints.
- Fallbacks: `system-ui, sans-serif` and `ui-monospace, monospace` respectively.

Fonts are specified, not verified installed. Provide fallbacks, subset needed weights, and never block content on downloads.

|Role|Size|Weight|Line height|Use|
|---|---|---:|---:|---|
|Marketing display|`clamp(36px, 5vw, 64px)`|700|1.08|Public hero only|
|Page title|28 px; 24 px compact|800|1.2|Collections, session setup|
|Lesson prompt|24 px; 20 px compact|700|1.35|Main learning question|
|Section title|18 px|700|1.35|Plan sections, card headings|
|Reading body|16 px|400–500|1.65|Explanations, definitions, tutor responses|
|Interface body|14 px|500|1.5|Sidebar, settings, short row labels|
|Button|14–16 px|700|1.25|Sentence-case actions|
|Metadata|12 px|500–600|1.5|Dates, source details|
|Functional eyebrow|11–12 px|700|1.4|Rare group labels only|
|Evidence / counter|12 px mono|500–700|1.5|Citations, step counts, shortcuts|
|Code|14–16 px mono|400–500|1.6|Selectable code blocks|

Reading width: target 60–68 characters; avoid exceeding 72 characters for long prose. Headings may use `-0.02em` tracking; body stays at zero. Uppercase plus `0.08em` tracking is reserved for occasional functional labels, never whole paragraphs or buttons.

Monospace is an evidence and notation tool, not an atmospheric treatment for every navigation item. Use tabular numerals for aligned counts. Keep body text selectable and support mathematical notation without clipping.

### 6.5 Spacing and geometry

Spacing scale: **4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px**.

- Icon/label gap: 8–12 px.
- Related controls: 8–12 px.
- Card padding: 20 px compact, 24 px standard.
- Major section gap: 32–48 px.
- Lesson prompt to artifact: 24–32 px.
- Artifact to action area: 24 px.
- Do not invent slightly different values per screen.

Radius scale:

|Token|Radius|Use|
|---|---:|---|
|`radius-stamp`|6 px|Source locators and compact evidence chips|
|`radius-small`|8 px|Key hints, small tags|
|`radius-control`|12 px|Inputs, navigation selection, compact buttons|
|`radius-inset`|16 px|Answer options, inset blocks, larger buttons|
|`radius-card`|22 px|Canonical content and interactive cards|
|`radius-stage`|24 px|Lesson stage and major demonstration|
|`radius-pill`|999 px|Status chips and toggles only|

Nested surfaces step down the radius scale. Avoid more than two nested card layers; a section heading and spacing are usually better than another outlined box.

### 6.6 Depth, icons, and imagery

- Static reading panels: 1 px subtle border, no tactile bottom edge.
- Pressable cards and substantial buttons: 2 px outline plus a 4 px lower edge.
- Press feedback: translate down 2 px while retaining reserved layout space; do not make neighboring content jump.
- Dialog/popover shadow: `0 16px 48px rgb(0 0 0 / 0.18)` in light mode; `0 16px 48px rgb(0 0 0 / 0.35)` in dark mode.
- Small floating-surface shadow: `0 4px 12px rgb(0 0 0 / 0.10)`.
- Avoid colored glow, glass panels, and blur as routine hierarchy. Brilliant's visible glow is inspiration for meaningful feedback, not a requirement to reproduce it.

Use one outline icon family: 1.75–2 px strokes, rounded joins, 20 px default size. Choose a package after inspecting the codebase. Navigation pairs icons with text; icon-only controls need accessible names.

Illustrate activities through source pages, graphs, variable changes, relationships, or learner artifacts—not competitor mascots or generic robots. The proposed logo may develop the inherited two-dot connection mark; no final asset exists.

## 7. Layout and responsive behavior

### 7.1 Desktop shell

- Expanded sidebar: **256 px**; optional collapsed rail: **72 px**.
- Session top bar: **64 px**; navigation and content headers remain visually quiet.
- Main content gutters: **24–32 px**.
- Browsing/collection content: maximum **1200 px** inside the available main pane.
- Reading column: maximum **720 px**, also constrained by readable character width.
- Lesson stage: maximum **960 px**, with a typically **440–640 px** interactive artifact inside.
- Right contextual panel: **320–360 px**, only when enough space remains for the activity.
- Sidebar session list scrolls independently; utility controls remain reachable. Avoid a separate scrollbar on every card.

Three regions have distinct jobs: **left = destinations; center = learning; right = context**. Do not put a second feature menu inside the lesson or a second chat-history sidebar beside the global one.

The 72 px rail retains Expand, New learning, Practice, Sessions, and Settings as named icon buttons with hover/focus labels—the exception to visible icon-and-text navigation. Sessions opens search, filters, and titled history, never unlabeled dots. An expanded overlay is modal: focus Close on entry, contain focus, support Escape, and restore opener focus on close. The permanently expanded desktop sidebar is nonmodal.

### 7.2 Responsive contract

|Viewport|Navigation|Context panel|Main behavior|
|---|---|---|---|
|1440 px and wider|Expanded sidebar by default|Docked when requested|Preserve readable center width; never stretch prose to fill spare space|
|1280–1439 px|Expanded or learner-collapsed|Dock only if usable activity width remains at least 600 px|Measure after sidebar, panel, gutters, gaps, borders, and stage padding; otherwise overlay|
|1024–1279 px|72 px rail by default; expansion overlays|Overlay drawer|One clear learning surface|
|768–1023 px|Menu-triggered drawer|Modal side sheet or full-height overlay|No compressed three-column layout|
|Below 768 px|Full navigation drawer|Full-screen context view with Back|Single column; compact header; safe-area-aware action area|

- At 320 px width, core navigation and learning controls must remain usable without page-level horizontal scrolling.
- Complex code, tables, and graph canvases may have local pan/scroll with clear affordances and an accessible alternative.
- Lesson action areas may stick to the viewport bottom only if they do not obscure content or focused controls. Reserve their actual height plus the safe-area inset.
- When the on-screen keyboard opens, preserve the active input and do not pin a large footer over it.
- On small screens, place a citation after the text it supports, not in an absolute-positioned corner.
- Do not silently remove citations, explanations, or “Belum tahu” on mobile.

### 7.3 Focus mode

Focus mode keeps title/breadcrumb, compact progress, help, and save-and-exit; collapses the sidebar; hides unrelated collection suggestions. Entry is intentional, not an unexplained post-answer navigation change. Exit restores session and sidebar selection.

### 7.4 Canonical screen compositions

**Start/resume:** quiet heading, one primary start/resume action, recent sessions, and a source entry point. Do not lead with four metric cards.

**New session:** source/goal area, concise contextual choices, one next action. Processing and unsupported-input states are first-class.

**Teaching:** short orientation, lesson stage, evidence footer, action area. The tutor is collapsed until requested or genuinely useful.

**Plan:** goal at top; concept sequence/dependencies; current node; explanation of recommendations; next action. Provide a list alternative to a graph.

**Practice:** focused task with progress and support-policy label. No promotional cards beside the answer choices.

**Material collection:** search, appropriate filters, clear source states, list/grid chosen for content density. Show a useful empty state rather than placeholder cards.

**Settings:** grouped learner preferences; preserve the session on return. Do not expose provider keys or system prompts as default student controls.

## 8. Component contracts

### 8.1 Buttons

|Variant|Treatment|Use|
|---|---|---|
|Primary|`action` fill, `on-action` label, `action-edge` lower edge|The main action of the current task|
|Secondary|`surface` fill, `border-control` outline, `text-primary` label|Important alternative such as viewing a plan|
|Quiet|Transparent fill, `text-primary` label, `surface-inset` hover background|Cancel, open context, less frequent actions|
|Destructive|`error-wash` fill and `error` label; explicit action wording|Confirmed deletion or destructive change|

Minimum standard height: 44 px; main lesson action: 48 px. Icon-only target: at least 44 × 44 px. Buttons remain sentence case: `Mulai belajar`, `Periksa jawaban`, `Lanjutkan`.

States: default, hover, focus-visible, pressed, disabled, loading. Loading preserves width, names the action in progress, and prevents duplicate submission. Disabled actions retain readable labels and explain missing prerequisites nearby. Never use hover as the only way to expose a necessary action.

Primary actions stay blue after success; feedback carries the verdict. Secondary buttons stay neutral: button hierarchy differs from brand color roles. Not every Continue is green or current step orange.

### 8.2 Sidebar item and session row

- Standard row: 44–48 px minimum height, 12 px radius, 12 px horizontal padding.
- Hover: subtle inset surface.
- Selected: action wash, action-colored label/icon, small tangerine position mark.
- Keyboard focus: visible ring, independent of selection.
- Current destination uses `aria-current="page"`; expansion controls use `aria-expanded`.
- Truncate long session titles visually but expose the full title in the accessible name and a non-hover-only detail path.
- Row menus must be reachable by keyboard and touch. Rename preserves focus; delete is never the whole-row action.

### 8.3 Inputs and composer

Persistent visible label, 12–16 px radius, 1–2 px control outline, minimum 44 px height. Use at least 16 px text on mobile inputs. Placeholders supplement labels; they do not replace them.

The learning composer may say `Tanya, jawab, atau arahkan sesi…`. Attachment and dictation are optional capabilities, not decorative disabled icons. Show a clear recording state and explicit stop/cancel when voice is supported.

For multiline text, default Enter to a newline and use an explicit Send button; a documented modified-Enter shortcut may submit. State the keyboard behavior in preferences/help. Never let single-key lesson shortcuts intercept typing.

### 8.4 Source attachment and processing card

States: empty, drag-over, uploading, processing, ready, partial, failed, unsupported, removed.

Required information: filename/title, type, meaningful progress/status, retry/remove controls, and eventual page/slide/duration metadata if known. Keep other ready sources usable when one fails.

Do not label a source “verified” merely because upload completed. `Siap digunakan` means processing succeeded; verification concerns an actual claim/source match.

### 8.5 Citation stamp and source viewer

Citation placement is consistent **within the reading order**: after the supported claim, or in the bottom trailing evidence row of a short card. It must not overlap text or hide on narrower screens.

Stamp content: source short name plus page, slide, timestamp, or section. Use mono only for the locator when long titles would become difficult to read. Minimum visual text: 12 px; provide an adequate hit area or a companion source action.

On activation:

1. Open the contextual source viewer without clearing the learner's work.
2. Navigate to the locator and highlight the supporting excerpt when possible.
3. Show source title/version and a route to broader context.
4. Return focus to the invoking citation when closed.

States: available, loading, unavailable, stale after source change, and unsupported claim. If a locator cannot be resolved, say so; never generate a plausible-looking page number.

A supported source may still contain errors. Distinguish `Berdasarkan materi kamu`, `Penjelasan tambahan`, and `Belum didukung sumber`. AI grounding is not an automatic green trust badge.

### 8.6 Question, diagnostic probe, and understanding check

Shared anatomy: optional purpose label, prompt, artifact/options, optional learner reasoning, submission action, result/explanation, citations.

- **Question:** clarify learner goals or constraints; no correctness verdict.
- **Probe:** identify starting understanding; include `Belum tahu`.
- **Check:** test the concept currently being taught.
- **Independent assessment:** explicit conditions, recorded separately from supported practice.

Display `Cara berpikirmu` as optional reasoning unless the activity genuinely requires it. Do not imply a confidence score is a mastery score.

### 8.7 Lesson stage and interaction states

The stage contains a prompt, the manipulable artifact, local controls, evidence, and an action area. An outline defines the working area; the artifact does not need to be inside three more cards.

|State|Primary action|Feedback and persistence|
|---|---|---|
|Loading|Not actionable yet|Preserve stage shape; label what is loading|
|Untouched / partial|Check unavailable where input is required|Explain how to begin; retain inputs|
|Ready|`Periksa jawaban`|Submission requires learner intent|
|Experiment running|`Hentikan` if relevant|Highlight the active step; do not also submit|
|Checking|Stable loading action|Prevent duplicate submissions|
|Correct|`Lanjutkan`|Text verdict, relevant explanation, optional `Kenapa?`|
|Incorrect|`Coba lagi`|Mark the exact issue; preserve the attempted answer|
|Unsure|`Lihat petunjuk`|No shame message or fake score penalty|
|Help shown|Retry / next scaffold|Record help use separately from independent evidence|
|Saved / complete|Resume / next activity|Clear checkpoint and next-step explanation|

Running a simulation and submitting an answer are different actions. Do not grade every slider movement or reveal the answer merely because an option received focus.

### 8.8 Multiple-choice options

Use a native radio group for single-choice selection, with a visible legend. Each option includes a clear selection indicator, readable text, and a minimum 44 px target. Selection and correctness are separate states.

Before submission: neutral → hover/focus → selected. After submission: correct, chosen-incorrect, and unchosen. Use icon/text labels as well as color; do not fade alternatives so far that they become unreadable.

Choosing an option must not immediately navigate to the next question. Keep an explicit Check and Continue sequence unless a specific low-stakes activity deliberately states otherwise.

### 8.9 Flashcard

Front: concept or retrieval prompt, source locator when revealing it does not spoil an assessment, and `Tampilkan jawaban`. Back: explanation, useful example, citation, and self-rating controls.

Self-ratings may use inherited voice: `Masih ragu` and `Sudah nempel`. Label them as self-reported confidence, not verified mastery.

Use a native flip button and separate rating buttons; do not nest interactive controls inside a clickable card. Hide the inactive face from focus and the accessibility tree. Front/back state must be conveyed programmatically.

Height is content-driven, with a comfortable minimum around 320 px on desktop. Never clip a long definition to preserve a fixed card height.

### 8.10 Plan node and knowledge map

Node states: not assessed, available, current, practiced, independently demonstrated, needs review, and genuinely locked if a real prerequisite rule exists.

Use a blue completed indicator, tangerine current marker, clear labels, and neutral future nodes. A muted node is not necessarily locked. Locked nodes name the prerequisite and how to satisfy it.

Plans may be linear, grouped, or dependency graphs. Node details explain capabilities and prerequisite rationale. Plan changes must not silently erase attempts.

Provide a keyboard-usable ordered/list alternative, appropriate zoom/reset controls, and relationship descriptions. Graph interactivity is proposed, not established by the recording.

### 8.11 Tutor panel

Use the shared source/plan slot: right panel on wide screens, full-screen context on small screens, never a duplicate global sidebar.

Include activity context, learner attempt, readable conversation, citations, appropriate quick responses, and composer. Keep older messages readable.

Send only needed session context, not the entire library. Disclose inaccessible sources; never guess their contents.

### 8.12 Dialogs, drawers, notices, and toasts

- Modal dialogs have a title, focus containment, accessible close control, and focus restoration.
- Escape closes dismissible overlays; destructive dialogs retain explicit cancellation.
- Source/tutor drawers should not block access to the task on a wide screen unless intentionally modal.
- Toasts confirm low-stakes actions only. Important errors, save failures, and learning feedback remain inline until addressed.
- Do not hide an essential action inside an auto-dismiss toast. Nonessential toasts may dismiss after 5 seconds and pause while hovered/focused.
- Do not stack unrelated toasts over the lesson's primary action.

## 9. Progress, mastery, and evidence

### 9.1 Keep four concepts separate

1. **Session completion:** steps finished in a plan.
2. **Self-confidence:** how the learner feels about an answer or card.
3. **Practice performance:** results while hints/retries may be available.
4. **Demonstrated understanding:** evidence from suitable independent attempts.

Do not combine these into one unexplained “Mastery” number. Prefer statements such as `3 dari 5 konsep sudah dilatih` or `Perlu latihan tanpa petunjuk` when evidence is limited.

### 9.2 Handling the inherited prototype rules

`DESIGNmd REFERENCE.txt` defines a demo starting at 64%, +4 for a first positive flashcard grade, +5 for a first correct quiz answer, and unlock thresholds at 70% and 85%.

These are **inherited prototype mechanics, not a validated learning model**. Production must not start a new learner at 64% or treat a self-rating as measured mastery.

If reproducing that prototype for a demo:

- Clearly label it `Demo progress` and keep it isolated from real learner records.
- Clamp the value to 64–100%; award each item only once using stable item IDs.
- Preserve the demo's unlock thresholds and do not relock an already unlocked node.
- Prevent segment overflow: `review = min(reviewTarget, 100 - mastered)`; `unopened = 100 - mastered - review`.
- Use review targets of 18 below 70, 12 from 70 to below 85, and 5 from 85 onward, subject to the clamp.
- Announce changes and newly available steps; do not rely only on animation.

For production, mastery inference, thresholds, spaced repetition, decay, and unlock rules remain unresolved. Do not invent these in UI implementation.

### 9.3 Progress display

Lessons use compact step/count indicators; plans show richer evidence. Production segments use labelled counts with a common denominator and reconciled totals. Demo segments use labelled synthetic percentages, never fabricated concept counts: mastered/review/unopened = 95/5/0, 96/4/0, 100/0/0. Never mix concept counts with unrelated percentage weights.

Sparse evidence should display `Belum cukup bukti`, not 0% ability. A retry can count as completed practice while remaining distinct from first-attempt independent correctness.

## 10. Motion and interaction feedback

All timing values here are proposed; five-second reference samples cannot establish actual competitor animation durations.

|Motion|Duration|Purpose|
|---|---:|---|
|Hover / color response|120–160 ms|Immediate control feedback|
|Press|80–120 ms|Small tactile response|
|Drawer/dialog transition|180–240 ms|Explain a change in context|
|Content reveal|160–220 ms|Maintain reading continuity|
|Flashcard flip|350–450 ms|Optional spatial metaphor|
|Progress update|250–350 ms|Connect completed work to visible progress|

Standard easing: `cubic-bezier(0.2, 0, 0, 1)`. Optional card-flip easing: `cubic-bezier(0.22, 1, 0.36, 1)`.

Use transform/opacity rather than animating layout unnecessarily. Do not bounce answer buttons, shake incorrect responses, autoplay confetti, or animate background decoration throughout a lesson.

Under `prefers-reduced-motion`, replace flips, travel, parallax, and animated counts with immediate states; retain all instruction. Educational motion needs explicit play/pause/step controls and an equivalent description, not lost meaning.

## 11. Voice, language, and content

Indonesian-first and localizable: standard instructions, calm conversational encouragement, `kamu`, no infantilizing praise. Preserve source language unless translation is requested or clearly labelled.

|Situation|Suggested copy|
|---|---|
|Start|`Mau memahami apa hari ini?`|
|Goal|`Setelah sesi ini, kamu ingin bisa apa?`|
|Attach|`Tambahkan bahan belajar`|
|Processing|`Materi sedang diproses. Kamu bisa menulis tujuan dulu.`|
|Begin lesson|`Mulai belajar`|
|Submit|`Periksa jawaban`|
|Correct|`Tepat. Ini alasan jawabannya.`|
|Incorrect|`Belum tepat. Coba perhatikan bagian ini.`|
|Uncertain|`Belum tahu`|
|Hint|`Lihat petunjuk`|
|Source|`Lihat sumber`|
|Unsupported claim|`Penjelasan ini belum didukung materi yang kamu tambahkan.`|
|Saved|`Tersimpan`|
|Save failed|`Perubahan belum tersimpan. Coba lagi.`|
|Empty history|`Belum ada sesi. Mulai dari materi atau pertanyaanmu.`|

Feedback identifies the concept or action, not the learner's worth. Avoid “Genius!”, “You failed,” “AI guarantees,” or “100% accurate.” Do not promise exam success.

Allow approximately 30–40% text expansion in localized controls. Use wrapping layouts and content-driven heights. Source titles, mathematical terms, and filenames should not be silently rewritten by translation.

## 12. Accessibility and inclusive interaction

Target WCAG 2.2 AA; token choices alone do not establish conformance.

- Normal text contrast at least 4.5:1; large text at least 3:1; necessary non-text control/state indicators at least 3:1 against adjacent colors.
- Visible focus: 2 px ring with 2 px offset using a contrasting theme-aware color. Add a separating layer where needed; do not remove outlines without replacement.
- Aim for 44 × 44 px touch targets. Inline citations may use padded targets or an equivalent nearby action without breaking line spacing.
- Use semantic landmarks, a skip link, logical heading order, native buttons, labelled inputs, and real radio/checkbox controls.
- Do not implement navigation links as ARIA tabs. Use tab semantics only for actual same-context tab panels.
- Preserve meaningful focus after feedback, panel closure, validation errors, and route changes. Do not steal focus for streaming tutor text.
- Use polite announcements for save status, completed generation, and learning-result changes. Announce a concise result, not every streamed token.
- Provide text labels/icons for every color-coded state.
- Offer keyboard alternatives for dragging, graph navigation, code-block assembly, and sliders. Every drag interaction also needs a single-pointer, non-drag alternative: select an item and its destination, or use explicit Move up/Move down controls operable by click, tap, and keyboard.
- Do not require timed responses, sound, fine pointer control, or visual memory unless the activity explicitly needs them and offers alternatives.
- Verify reflow, text enlargement, 200% zoom, and a 320 CSS px-wide equivalent at high zoom.
- Keep code selectable and horizontally scrollable locally; describe charts and provide text/table alternatives where appropriate.

Keyboard contract:

|Context|Behavior|
|---|---|
|Focused flashcard flip button|Enter/Space reveals or hides the answer|
|Radio group|Native arrow-key movement and Space selection|
|Optional quiz shortcuts|1–4 selects, but does not silently submit|
|Modal|Escape closes when safe; focus remains inside while open|
|Multiline composer|Enter adds a line; documented modified-Enter may submit|
|Lesson shortcuts|Active only in the relevant scope, never while typing or using an editable control|

Single-key shortcuts must be disableable or scoped to the focused component. Ignore IME composition and contenteditable input. Prevent browser defaults only for handled shortcuts.

## 13. Empty, loading, error, and integrity states

|Situation|Required response|
|---|---|
|No sessions|Explain the value and offer one clear start action|
|No matching search|Preserve query; offer clear/reset filters; do not imply records were deleted|
|Source processing|Show actual status; no invented percentage or guaranteed time|
|One source failed|Identify it; retry/remove; retain successful sources|
|Unsupported file|Explain accepted formats and a practical alternative|
|No grounded answer|Name the missing evidence; offer source inspection or clearly labelled general explanation|
|Ambiguous question|Ask a concise clarifying question before generating a large plan|
|Generation interrupted|Preserve completed content and learner input; offer retry without duplicate artifacts|
|Offline / save failed|Keep local input where safe, flag unsaved work, and offer reconnection/retry|
|Source removed or changed|Mark affected citations stale/unavailable and explain consequences before regeneration|
|Inconsistent grading|Allow reporting/review; do not silently overwrite the learner's evidence history|
|Empty or inaccessible graph|Provide list-based plan navigation|
|Session deleted|Require confirmation when destructive; offer undo when technically supported|

Privacy and trust:

- Private study material stays private by default. Sharing requires an explicit product flow and learner intent.
- Do not render private local paths, API keys, provider configuration, or raw agent commands as learning content.
- Explain what is uploaded and processed; retention, deletion, and model-training policies must come from actual product policy, not invented reassurance.
- Source documents and model output are untrusted content. Render safely; never execute arbitrary source code or document instructions in the user's environment.
- Deleting a source may affect multiple sessions. Identify affected uses without silently deleting their learning history.
- Never fabricate citations, source excerpts, processing success, saved status, or mastery evidence.

## 14. Public landing-page direction

The landing JPEG is a composition reference, not the authenticated app's template.

Proposed opening:

- Compact SYNQ header with a small number of meaningful destinations.
- One clear outcome statement, such as `Pahami materimu, bukan sekadar hafal.`
- A concise explanation of source-grounded, interactive learning.
- One primary `Mulai belajar` action and one lower-emphasis product demonstration action.
- A large, truthful SYNQ lesson preview showing an artifact, feedback, and an inspectable citation.
- A generous transition into a short source → learn → practice explanation.

Borrow whitespace and product-preview prominence, translating sky-blue into SYNQ's blue/orange ink-and-paper identity. Label fictional demonstrations as examples.

Never copy unverified `2,400+` courses, ratings, reviews, logos, instructor counts, or other claims. A stock marketplace card is not proof of an AI study workspace.

## 15. Implementation guidance

This document does not select React, Next.js, Tailwind, an icon package, a database, or an AI vendor. Inspect the eventual application's conventions before choosing tools.

### 15.1 Suggested component inventory

|Layer|Components|
|---|---|
|Foundations|Theme tokens, typography roles, spacing/radius/motion tokens, focus styles|
|Primitives|Button, IconButton, TextField, TextArea, Select, RadioGroup, Badge, Tooltip, Dialog|
|Shell|AppSidebar, SidebarGroup, SessionRow, SessionHeader, ContextPanel, FocusModeShell|
|Materials|SourceUpload, SourceStatusCard, CitationStamp, EvidenceFooter, SourceViewer|
|Learning|GoalQuestion, DiagnosticProbe, LessonStage, ActivityRenderer, AnswerFeedback, TutorPanel|
|Practice|QuizOptions, Flashcard, HintLadder, ReasoningInput, PracticeSummary|
|Planning|LearningPlan, PlanNode, ConceptList, EvidenceSummary|
|System states|EmptyState, Skeleton, InlineError, SaveStatus, Notice, Toast|

Names are illustrative; follow codebase conventions. Reuse shared controls/states rather than per-activity styling.

### 15.2 Implementation order

1. **Foundations and shell:** themes, typography, accessible controls, sidebar, session header, responsive context slot.
2. **Trust and session continuity:** material states, citations/source viewer, durable session IDs, saving and resuming.
3. **Teaching loop:** goal setup, one useful interactive activity, answer feedback, help, and a session plan.
4. **Practice formats:** quiz, flashcards, learner reasoning, guided versus independent result handling.
5. **Supporting surfaces:** source collection, settings, history/search, summary, and public landing.
6. **Advanced learning:** richer concept maps and simulations only when justified by subject content and actual capability.

Build one complete source → activity → feedback → citation → resume path before expanding into many disconnected features.

### 15.3 State and persistence expectations

- Use stable IDs for sources, concepts, activities, and attempts.
- Duplicate clicks/retries must not create duplicate attempts or rewards.
- Preserve learner input when panels change, requests fail, or viewport size changes.
- Version source references; do not silently remap an old citation to new text.
- Keep generated content separate from learner answers and confirmed evidence.
- Do not claim a save completed until persistence succeeds.
- Use real processing states rather than timeout-based fake completion.

### 15.4 Performance expectations

Load source viewers, documents, and complex activities on demand, not the entire library or every simulation at startup. Preserve stage dimensions while loading; prefer small SVG diagrams to decorative video.

Virtualize long histories only with usable accessibility/search. Keep current lessons and important feedback in the accessibility tree. Profile interaction latency before choosing technology-specific optimizations.

## 16. Validation and acceptance criteria

### 16.1 Reference-fidelity checklist

- [ ] Sidebar reads as a grouped feature/session index, not a row of global numbered pills.
- [ ] Teaching and Practice are first-class; the learning plan belongs to the current session.
- [ ] The lesson has a concrete task and visible feedback, not only a chat transcript.
- [ ] Contextual help preserves the artifact and the learner's attempted answer.
- [ ] Citations provide real source context; SYNQ remains recognizable without its logo.
- [ ] No competitor logo, mascot, commercial claim, or unnecessary feature catalog was copied.

### 16.2 Functional and accessibility checklist

- [ ] Start from a supported material type and handle processing failure.
- [ ] Answer a goal question, complete a probe, and open the resulting plan.
- [ ] Complete correct, incorrect, uncertain, hinted, and retried activity states.
- [ ] Open a citation, inspect its source, close it, and return to the same task.
- [ ] Distinguish selection, submission, checking, feedback, and continuation.
- [ ] Switch sessions without losing a draft or completed attempt.
- [ ] Exit and resume at the saved checkpoint.
- [ ] Operate every core flow with keyboard only and with a screen reader.
- [ ] Verify focus is visible and unobscured by sticky headers/footers.
- [ ] Verify both themes, text enlargement, reduced motion, and narrow layouts.
- [ ] Show truthful empty, loading, error, offline, stale-source, and unsaved states.
- [ ] Do not award real mastery for self-reported flashcard confidence.

### 16.3 Visual test matrix

Capture **1440 × 900**, **1280 × 800**, **1024 × 768**, **768 × 1024**, **390 × 844**, and **320 px** reflow. Test long Indonesian titles and localization expansion.

Screens: session entry, populated sidebar, lesson before/after submission, open tutor, source viewer, plan, flashcard front/back, practice summary, settings. Include both themes and reduced motion.

Require legible activities with context open, reachable primary actions, usable source controls, and consistent type/spacing/color across states—not just a polished landing screenshot.

### 16.4 Current document validation

Reviewed: source text, two images, three local recordings (**140 frames**, five-second samples, contact sheets and selected larger frames), and the guide's English captions. Representative token contrasts were calculated.

No application was supplied for rendering, linting, typechecking, or tests; no Markdown checker or project validation command existed in the reference folder. This document does not establish implementation compliance.

## 17. Decisions, departures, and open questions

### 17.1 Deliberate changes from the older text

|Earlier rule|Decision in this specification|Reason|
|---|---|---|
|Indigo/tangerine palette|Blue primary, orange secondary, tertiary TBD|Updated user direction; feedback colors stay semantic|
|Four numbered top-level tabs|Grouped sidebar plus session-scoped plan/material controls|Matches the current brief and IA evidence|
|Page-based learning flow|Resumable session with Teaching/Practice modes|Preserves the reference's actual organizational model|
|14 px default reading body|16 px reading body; 14 px for compact UI|Improves sustained reading and mobile usability|
|Heavy bottom edge on every card|Tactile depth on pressable surfaces; flat reading containers|Avoids making every paragraph look clickable|
|Tangerine can flood a simulator|Neutral stages by default; localized marker and teaching color|Keeps the artifact, not a saturated frame, dominant|
|60–75% opacity inactive rows/cards|Explicit readable inactive/locked states|Avoids contrast loss and mistaken disabled semantics|
|Fixed-height flashcard with whole-card click|Content-driven card with a separate flip control|Prevents clipping and nested-control problems|
|Fixed 64% mastery floor and +4/+5 rewards|Demo-only mechanics; production evidence remains separate|Avoids presenting arbitrary progress as measured learning|
|Green note type tag|Neutral/blue source type labels|Keeps green meaningful for verified/correct states|
|Right rail on fixed pages|Shared contextual slot, responsive to the active session|Scales to sources, tutoring, and planning without competing rails|

### 17.2 Open product decisions

These should be resolved before production, without blocking use of this first-pass design system:

1. Which material formats and URL sources can actually be ingested, at what limits?
2. Is Indonesian the sole launch language or the default within a bilingual experience?
3. Which activities can be generated reliably for the initial subject scope?
4. What constitutes independent evidence of understanding, and who validates scoring?
5. Are prerequisites advisory or enforced, and can learners override recommendations?
6. What retention, deletion, sharing, and AI-processing policies apply to private material?
7. Is dictation in launch scope, and what consent/data handling does it require?
8. Are cross-session source and flashcard collections needed immediately or after the core session flow?
9. What account model, synchronization, offline support, and commercial limits exist?
10. What final logo assets and illustration style will SYNQ own?
11. Which tertiary color and role, if any, should complement blue/orange?

Until resolved, show honest states, avoid unsupported claims, and prefer the smallest complete learning flow.

## 18. Source ledger and review limits

|Source|Review method|Evidence used|
|---|---|---|
|`DESIGNmd REFERENCE.txt`|Full text, 495 lines|SYNQ positioning, inherited palette/type, citations, tactile language, flashcards/quizzes, prototype scoring|
|`SYNQ DESIGN-reference/landing-page-reference.jpeg`|Direct image inspection|Spacious hero, central preview, transition to browsing content; claims not adopted|
|`SYNQ DESIGN-reference/design reference 1 (quizlet).mp4`|2:20 recording; 29 frames at five-second intervals|Sidebar and groups at 00:00–00:40; answer states at 00:50–01:20; resume/library at 01:25–01:30; creation at 01:45–02:20|
|`SYNQ DESIGN-reference/design reference 2 (brilliant).mp4`|7:00 recording; 85 sampled frames plus selected full-size review|Setup at 00:00–02:45; lesson stage at 02:55–03:15; contextual explanation at 03:20–03:50; code/image interaction at 04:00–04:35; error/review at 05:00–06:00; plan/home/settings/activity at 06:10–07:00|
|`SYNQ IA-reference/information architecture reference 1.png`|Direct image inspection|Teaching/Practice, session search/filter/history, presentation source, learner goal questions, Plan, reflection and understanding-check affordances|
|`SYNQ IA-reference/information architecture reference 2.mp4`|2:06 recording; 26 sampled frames plus selected full-size review|Knowledge graph at 00:00–00:05; practice entry at 00:10–00:20; goals/probes/planning at 00:40–00:55 and 01:15–01:30; reasoning/checks at 01:35–01:40; implementation-specific settings at 01:45–02:05|
|YouTube guide linked in §3.4|Metadata and English captions|Identity, progressive disclosure, explicit systems, extracting reusable decisions, validating multiple screens|

Used local `watch-video` for metadata/frame review, with temporary PyAV decoding because standalone FFmpeg was unavailable. Original assets stayed unchanged; temporary frame sheets and guide captions stayed outside this folder.

**Limits:** local audio was not transcribed. Samples cannot establish exact motion, hidden clicks, mobile layouts, persistence, or backend capabilities. Guide captions span approximately 00:01.6–16:28.3; ~37 seconds remain unverified. Responsive behavior, accessibility, tokens, and component states are SYNQ proposals, not competitor CSS measurements.
