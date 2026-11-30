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

Success for the current prototype round is a clickable end-to-end story that a juror or teammate understands in about 60 seconds without explanation:

1. Normalization *feels* ready at 85.
2. The evidence says 55.
3. The Path shows where that sits on the way to the exam.
4. One click starts recovery.
5. The summary shows the gap closing.

## Positioning

Quizlet shows what you remember. Brilliant teaches by doing. NotebookLM answers from your sources. SYNQ shows the difference between how ready you feel and how ready your answers say you are, on your own course and against your exam date, and makes recovery the default response to that difference.

The mechanism, the calibration loop:

> Your estimate → Answer + confidence → See the gap → Recover (hint, source, worked example) → Re-estimate

Design basis: Lee et al., CHI 2025. A randomized trial found that calibration feedback raised learning gain, mediated by knowledge-seeking behaviour after quizzes. SYNQ cites this as a design basis, not as proof that SYNQ improves grades.

LearnHarness (AGPL-3.0) informs workflow ideas only. Its code and prompts are not reused.

## Operating Context

- **Course setup.** The student brings sources (PDF, slides, notes; links and video are planned) and sets one or more exams with a date and a scope. Concepts are extracted from the sources, grouped into units, and edited by the student.
- **Workflow.** Measure → Plan → Teach → Practice → Record:
  - The **Path** expresses the plan.
  - **Sessions** do the teaching and practice.
  - **Calibration** and **History** record what happened.
- **Estimate first.** The student always gives their own estimate before SYNQ reveals its own for the same target.
- **Wrong answers.** An incorrect answer opens a recovery path (Hint → See the source → Worked example or Summary → Try a similar one). Skipping is allowed but secondary.
- **Two kinds of practice:**
  - *Guided practice*: hints, sources and retries allowed.
  - *Independent checks*: Measure and Exam check, no help.
  - Only independent evidence moves the SYNQ estimate, so getting help never inflates readiness.
- **Demo story.** The default scenario follows *Database Systems*, supported by *Software Testing* and *Calculus*:
  - Final exam in 6 days.
  - Normalization: Your estimate 85, SYNQ estimate 55, Gap +30, status Gap found.
  - All values are authored scenario data, not computed results.
- **Presentation context.** A semifinal demo on a projector at 1280-1440 px wide, plus everyday use on student laptops. Phones must work at 375 px.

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

### Current implementation boundary

- The repository's `main` branch holds the original Indonesian, session-first prototype (React 18, Vite 5, react-router 6, lucide-react, self-hosted Plus Jakarta Sans and JetBrains Mono).
- The foundation documents in this branch describe the target. The first build rebuilds surfaces on top of that stack.
- This round is static and clickable: five authored scenario snapshots (New course, After Measure, Mid-semester, Exam in 3 days, After exam) and local interactions only.
- Deferred:
  - backends, real source processing, AI generation
  - scoring calculations, persistence migration, domain unit tests
- Add no dependency without Heika's approval. A motion library (Motion for React) is the expected first request.

## Brand Commitments

- **Name:** SYNQ. The copy addresses the student as "you", uses sentence case, and never shames.
- **Visual base: redesign.** The previous light "study desk" look is retired; treat it as evidence, not authority.
- **Kept brand core** (binding):
  - **Blue** means action and structure.
  - **Orange** means "you": your estimate, "you are here", the citation dot, and the Gap found mark. Orange is never a second call-to-action colour.
  - The **citation stamp**: dashed outline, orange dot, mono locator.
  - **Mono numerals** for estimates, counts and locators.
  - Typefaces: **Plus Jakarta Sans** (UI and display) and **JetBrains Mono** (numbers and locators).
- **Theme:** dark-first; light is derived and supported.
- **References**, in Heika's words: "seperti tampilan di Quizlet dengan Survei dan Roadmap seperti Brilliant."
  - Quizlet sets the shell and library.
  - Brilliant sets the onboarding survey and the course roadmap.
  - Both set the craft bar. Their logos, mascots, illustrations, palettes and feature catalogues are not copied.
- **Roadmap art:** each concept gets a generated glyph (abstract SVG built from brand shapes), not hand-made illustration.

## Evidence on Hand

- `docs/foundation/STRATEGY-BRIEF.md`: the strategic brief this foundation was written from.
- `docs/reference/DESIGN-SYSTEM.md`: the original reference-grounded design system. Its accessibility, citation, source-state, lesson-loop and keyboard contracts remain valid. Its session-first IA and its "no mastery number" stance are superseded.
- `docs/reference/quizlet.png`, `docs/reference/briliant.png`: visual references.
- `../Synq_Product_Document_v3.docx` (outside the repo, team document): the problem, users, mechanism and research basis.
- Demo educational content (sources, excerpts, questions, hints, cards) exists in `src/data/content.js` (Indonesian), plus an English translation on the local branch `archive/ia-v3-attempt` (`src/copy/en.js`). All of it is synthetic.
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
  - Below 768 px the Path becomes a vertical line, never a pan-and-zoom graph.
- **Demo controls:** hidden demo controls stay out of the Tab order and look visibly distinct from product navigation.
