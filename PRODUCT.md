# SYNQ Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Active university students who study a course across a semester from their own material (lecture slides, PDFs, notes), with an initial focus on ITB and Bandung students who already study with AI. Each student has one question about a course: *am I actually ready for this exam, and what should I do next?*

The highest-value segment is students who **overestimate** their readiness before an exam. Helping underconfident students skip material they already know is a secondary hypothesis, not a validated outcome.

The typical situation: mid-semester, a few days to a few weeks before a midterm or final, studying on a laptop in the evening, a little anxious, and allergic to anything that feels like being graded.

## Product Purpose

SYNQ makes the gap between **feeling ready** and **demonstrated understanding** visible, then turns that gap into the next useful study step before the exam.

Success for a student is an accurate picture of their readiness, with study time spent on the concepts where feeling and evidence disagree most. Success is not more completed content.

Success for a first-time visitor: within about a minute, without explanation, they understand five things.

1. Normalization *feels* ready at 85.
2. The evidence says 55.
3. The Roadmap shows where that sits on the way to the exam.
4. One click starts recovery.
5. The summary shows the gap closing.

## Positioning

Quizlet shows what you remember. Brilliant teaches by doing. NotebookLM answers from your sources. SYNQ shows the difference between how ready you feel and how ready your answers say you are, on your own course and against your exam date, and makes recovery the default response to that difference.

The mechanism, the calibration loop:

> Your estimate → Answer + confidence → See the gap → Recover (hint, source, worked example) → Re-estimate

Design basis: Lee et al., CHI 2025. A randomized trial found that calibration feedback raised learning gain, mediated by knowledge-seeking behaviour after quizzes. SYNQ cites this as a design basis, not as proof that SYNQ improves grades.

### Learning flow: LearnHarness

SYNQ follows the LearnHarness learning flow. It re-implements the ideas only; LearnHarness is AGPL-3.0, so its code and prompts are never reused.

**The student's journey:**

1. Upload the material.
2. "How confident are you with this material?" (0-100).
3. A quick quiz.
4. "Where you stand": the competence result.
5. The course opens on its **Roadmap**: units of topics, all open.
6. The student picks a topic. It reads like GitBook:
   - a small prediction first
   - then the material in sections with inline images and citations
7. At the end of the topic:
   - "I'm ready"
   - flashcards (skippable)
   - "How confident are you now?"
   - a **required** quiz, iterative, with recovery
8. When competence is good, the topic turns grey with a check.
9. Beside every course, the **Tools** pane works like NotebookLM's studio:
   - create a quiz or flashcards from any selection of topics or sources
   - ask SYNQ about a passage
   - everything created is kept in the **Library**
   - the course nav and Tools both open and close to give the reading room.

**The phases behind it:**

1. **Measure.** Before teaching, probes find where understanding ends on each concept the goal depends on. Each probe collects the answer, a confidence rating and optional "thinking" in the student's own words.
2. **Plan.** From that starting point, a dependency path to the goal. It is visible, the student can respond to it, and it adapts when understanding turns out different. Prerequisites recommend an order but never lock a stage.
3. **Teach.** One reasoning step at a time:
   - The student predicts, reads a cited explanation with inline images, and decides when they are ready.
   - They then re-estimate and check in an iterative quiz.
   - Confusions are repaired before anything is built on them.
4. **Practice.** Separate sessions:
   - One problem at a time, varied, never naming the concept, so the right idea must come to mind unprompted.
   - Hints adapt to the attempt, and concluding reveals the worked solution.
5. **Record.** What was taught accumulates as key ideas per concept, linked to their sessions and sources, and carries forward into later sessions.

Two companions run alongside the flow:

- **Think out loud:** every answer has an optional thinking field.
- **Ask on the side:** selecting text in a step opens a side question that never derails the lesson.

What SYNQ adds on top of that flow:

- a numeric calibration gap at every step (Your estimate vs SYNQ estimate)
- recovery as the default after a wrong answer
- the student's own course across a semester
- a fixed end point, the exam date

## Operating Context

- **Course setup.** The student brings sources (PDF, slides, notes; links and video are planned) and sets one or more exams with a date and a scope. Concepts are extracted from the sources, grouped into units, and edited by the student.
- **Workflow.** Measure → Plan → Teach → Practice → Record:
  - The **Roadmap** expresses the plan.
  - **Sessions** do the teaching and practice.
  - **Calibration** and **History** record what happened.
- **Estimate first.** The student always gives their own estimate before SYNQ reveals its own for the same target.
- **Wrong answers.** An incorrect answer opens a recovery path (Hint → See the source → Worked example or Summary → Try a similar one). Skipping is allowed but secondary.
- **Two kinds of practice:**
  - *Guided practice*: hints, sources and retries allowed.
  - *Independent checks*: Measure and Exam check, no help.
  - Only independent evidence moves the SYNQ estimate, so getting help never inflates readiness.
- **Reference workspace.** Every spec, screenshot and review uses the same student workspace: *Database Systems* (main), *Software Testing* and *Calculus*.
  - The Database Systems final is in 6 days, counted from today.
  - Normalization: Your estimate 85, SYNQ estimate 55, Gap +30, status Gap found.
- **Screens it must work on:**
  - **Web first:** student laptops and desktops (1280-1440 px), and projectors in bright rooms. This is where the design is set and judged.
  - **Mobile, complementary:** phones at 375 px must work and read well, but they never drive a desktop decision.

## Capabilities and Constraints

### Product contract

- `IA.md` owns objects, routes, navigation, terminology, flows and UI copy rules.
- Calibration always reads in the order **Your estimate → SYNQ estimate → Gap**. Every displayed estimate carries a "Based on" line stating its evidence.
  - With fewer than 3 independent answers, show "Not enough evidence yet" instead of a number.
- Everything generated (explanations, questions, cards, recovery steps) carries a citation or the label "Not backed by a source". A citation shows provenance, not a guarantee.
- Low stakes:
  - no cumulative session scores, leaderboards, streaks, XP or penalties
  - mistakes are framed as "Gap found"
  - summaries show status changes, not scores
- **UI language is English.**
  - All app-authored copy lives in one copy module.
  - User-authored text is never translated or overwritten.
  - Indonesian localization is a later addition, not a rewrite.

### Stack

React 18, Vite 5, react-router 6, lucide-react, self-hosted Plus Jakarta Sans and JetBrains Mono. Add no dependency without Heika's approval. A motion library (Motion for React) is the expected first request.

## Brand Commitments

- **Name:** SYNQ. The copy addresses the student as "you", uses sentence case, and never shames.
- **Visual base: redesign.** Both earlier looks are retired: the outlined light desk and the dark navy attempt. Treat them as evidence, not authority.
- **Kept brand core** (binding):
  - **Indigo** means action and structure. SYNQ is indigo, not royal blue, and never navy-and-blue like Quizlet.
  - **Orange** means "you": your estimate, "you are here", the citation dot, and the Gap found mark. Orange is never a second call-to-action colour.
  - The **citation stamp**: dashed outline, orange dot, mono locator.
  - **Mono numerals** for estimates, counts and locators.
  - Typefaces: **Plus Jakarta Sans** (UI and display) and **JetBrains Mono** (numbers and locators).
- **Theme:** light-first, with a **white base**. A dark theme is derived and supported.
- **References**, in Heika's words: "seperti tampilan di Quizlet dengan Survei dan Roadmap seperti Brilliant."
  - Quizlet sets the shell and library.
  - Brilliant sets the onboarding survey and the course roadmap.
  - Both set the craft bar. Their logos, mascots, illustrations, palettes and feature catalogues are not copied.
- **Roadmap art:** each concept gets a generated glyph (abstract SVG built from brand shapes), not hand-made illustration.

## Evidence on Hand

- Teaching material for the reference courses is written by agents as standard textbook content, labelled "Extra explanation" unless it rests on an existing source excerpt (AGENTS.md, Course content). Normalization is written and reviewed first.

- `docs/foundation/STRATEGY-BRIEF.md`: the strategic brief this foundation was written from.
- `docs/reference/DESIGN-SYSTEM.md`: the original reference-grounded design system. Its accessibility, citation, source-state, lesson-loop and keyboard contracts remain valid. Its session-first IA and its "no mastery number" stance are superseded.
- `docs/reference/quizlet.png`, `docs/reference/briliant.png`: visual references.
- `../Synq_Product_Document_v3.docx` (outside the repo, team document): the problem, users, mechanism and research basis.
- Course content for the reference workspace (sources, excerpts, questions, hints, cards) lives in `src/data/content.js` (Indonesian). An English version exists on the local branch `archive/ia-v3-attempt` (`src/copy/en.js`).
- **Absent, and must not be fabricated:**
  - user research results or local calibration data
  - testimonials or usage numbers
  - validated thresholds
  - any evidence that SYNQ improves learning

## Product Principles

1. **Track the concept, not the session.** Course is home, Concept is the unit, a session is an event that feeds concepts.
2. **Your estimate first, then the evidence.** Never reveal SYNQ's estimate before the student commits their own, and explain every number.
3. **Recovery is the default after a gap.** No shame and no score; one obvious next rung.
4. **Traceable to your own sources.** Every generated claim points to a citation or says it is unsupported.
5. **One reasoned next step.** Offer one recommended action with its reason, not a menu of learning modes.

## Accessibility & Inclusion

- **Target:** WCAG 2.2 AA in both themes.
- **Interaction:**
  - keyboard access to every flow
  - a visible focus ring, 2 px with 2 px offset
  - native form semantics
  - focus returns from overlays
  - 44 px targets
  - full reduced-motion paths
- **Content:**
  - Status is never colour-only: shape and text accompany it.
  - Numbers read in one logical order at every width.
  - Below 768 px the Roadmap becomes a vertical line, never a pan-and-zoom graph.
  - Side panes open and close from visible buttons and the keyboard, and never trap focus when docked.
