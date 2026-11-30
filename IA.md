---
name: SYNQ Information Architecture
version: 4.0.0
date: 2026-11-30
status: normative foundation (supersedes IA v3.0.1-draft and DESIGN.md v2 Part B)
owns: objects, relations, derived states, terminology, routes, navigation, flows, session anatomy, display rules, UI copy rules
does-not-own: colours, sizes, radii, motion values (DESIGN.md), taste and anti-patterns (TASTE.md)
ui-language: English. Quoted strings and `code` strings in this file are final UI copy.
---

# SYNQ Information Architecture v4

## 0. What changed from v3

| v3 | v4 | Why |
|---|---|---|
| Map: a free prerequisite graph | **Path**: units of concept stations on a connected line (Brilliant roadmap) | Concept chains are mostly linear; a free graph read as random boxes |
| No grouping of concepts | **Unit** object (chapter-sized groups) | Real courses have 15-40 concepts; one line breaks after ~8 |
| Exams tab | **Exam chip** in the course header, plus an exam sheet | The end point is always visible; one fewer tab |
| Underlined course tabs | **Section pills** (Quizlet library pattern) | Lighter, familiar, scales to small widths |
| New course wizard | **Setup survey**: one question per screen (Brilliant onboarding) | Lowers effort; makes "Your estimate" a moment, not a form field |
| No course library | **Your courses** page (Quizlet "Your library") | Home for course search and "New course" |
| Tutor only inside sessions | Floating **Ask SYNQ** inside a course | Familiar entry (Quizlet "Ask"); each question still logs evidence |
| "Not measured / Gap found…" labels under every node | Status as a **mark** on the station; text on focus and in the Concept sheet | Status labels everywhere were noise |
| Prose in Indonesian | Prose in English | One language for docs, UI and proposal |
| Sessions only start from the Path | A Teach session can also start from a **goal** ("What do you want to understand?"), then runs Measure → Plan → Teach for that goal | The LearnHarness flow |
| Answers were right/wrong plus confidence | Every answer has an optional **Your thinking** field | Reasoning, not only correctness, shows where understanding ends |
| Tutor was a separate panel | **Ask on the side**: select text in a step to open a side question tied to that step; **Cite** quotes it into your answer | Questions never derail the lesson |
| Concepts held only evidence | Concepts also collect **key ideas** learned in sessions, with links to their sessions and citations | Knowledge carries forward between sessions |
| Scenario switcher | Removed. States are reached through real flows on one reference workspace (§10) | SYNQ behaves as the working product |

---

## 1. IA principles

1. **Course is home, Concept is the unit, Session is an event.** Everything a session produces flows back into concepts.
2. **Every screen answers "How ready am I, and what's next?"** If a screen answers neither, merge it or cut it.
3. **Your estimate first.** SYNQ never shows its estimate for a target before the student has given theirs.
4. **Numbers come with reasons.** Every estimate carries a "Based on" line. With too little evidence, show "Not enough evidence yet", never 0.
5. **A wrong answer opens a path.** Recovery is the default; "Skip" exists but is secondary.
6. **Everything generated points to a source.** A citation stamp, or "Not backed by a source".
7. **Low stakes.** No cumulative scores, streaks, XP, leaderboards or penalties.
8. **One focal element and one primary action per screen.** The order of content in §5 is a priority order, not a vertical stacking instruction.

---

## 2. Object model

```
User
└── Course { id, name, glyphSeed, createdAt }
    ├── Source[]        { id, title, type: pdf|slides|notes|video|link,
    │                     status: processing|ready|partial|failed|unsupported,
    │                     sections[]: { loc, heading, text } }
    ├── Unit[]          { id, name, order, sourceRef? }
    ├── Concept[]       { id, unitId, name, summary, requires[conceptId],
    │                     citations[{sourceId, loc}], weight, glyphSeed }
    ├── Exam[]          { id, name, date, scope[conceptId],
    │                     initialEstimate?, finalEstimate?, actualScore? }
    ├── Item[]          { id, conceptId, kind: mcq|short-answer|order|explain-back|card,
    │                     level: remember|understand|apply, citation, createdBy: ai|user }
    ├── Evidence[]      append-only event log (§2.2)
    ├── Misconception[] { id, conceptId, description, fromEvidence[], status: open|closed }
    ├── KeyIdea[]       { id, conceptId, text, premises[keyIdeaId], sessionId, citations[] }
    ├── SideQuestion[]  { id, sessionId, stepId, quote?, messages[] }
    └── Session[]       { id, kind: measure|teach|practice|review|exam-check,
                          goal?, conceptIds[], plan?: { conceptIds[], current, visited[] },
                          startedAt, endedAt?, steps[] }
```

### 2.1 Relations

| Relation | Cardinality | Meaning |
|---|---|---|
| Course → Source | 1 : n | Sources belong to one course. No global library. |
| Course → Unit → Concept | 1 : n : n | Units order the Path; concepts belong to exactly one unit |
| Concept → Concept | directed (`requires`) | Prerequisites; may cross units |
| Source → Concept | n : n via citations | A concept can cite several sources |
| Exam → Concept | n : n via scope | Midterm and Final can cover different sets |
| Item → Concept | n : 1 | Every question and card tests exactly one concept |
| Session → Evidence | 1 : n | Sessions produce evidence; evidence outlives the session |
| Evidence → Concept | n : 1 | All concept states derive from evidence |
| KeyIdea → Concept | n : 1 | What was taught, as short claims with the premises they rest on; shown in the Concept sheet and read by later sessions |
| SideQuestion → Session step | n : 1 | Side questions stay attached to the step they were asked from |

Cards are `Item` with `kind: card`. A "deck" is only a filter (cards of a concept, or cards due in a course).

### 2.2 Evidence

```
Evidence { id, courseId, conceptId, sessionId,
           activity: answer|read|example|summary|hint|card|estimate|skip|ask,
           itemId?, correct?, confidence?: sure|unsure|guess|dont-know,
           thinking?, estimate?, independent: bool, durationSec, timestamp }
```

- Evidence is append-only. The UI never edits or deletes it.
- `independent` is `true` only for Measure and Exam check answers. Only independent evidence feeds the SYNQ estimate.

---

## 3. Derived states

### 3.1 Per concept

| UI label | Definition | Shown in |
|---|---|---|
| Mastery | weighted correctness of independent answers, 0-100% (Product Doc §4.3) | Concept sheet only |
| Your estimate | the student's latest estimate for this concept | Concept sheet, Calibration |
| SYNQ estimate | system prediction from independent evidence | Concept sheet, Calibration, only after Your estimate |
| Gap | Your estimate − SYNQ estimate, in points | Path (focus station), Concept sheet, Calibration, Home |
| Confidence gap | average confidence − average correctness | Concept sheet, Session summary |

### 3.2 Concept status

Each concept has exactly one status. Status is computed, never chosen by the student.

| Status | Condition | Primary action offered |
|---|---|---|
| Not measured | no independent answer yet | Measure |
| Gap found | Gap > +10 (overconfident) | Reteach |
| Building | evidence exists, mastery < 0.8, Gap within ±10 | Practice |
| Underconfident | Gap < −10 | Quick check |
| Ready | mastery ≥ 0.8 and \|Gap\| ≤ 10 | Review later |

- The thresholds (0.8, ±10) are starting hypotheses from the Product Document.
- "Underconfident" is a hypothesis state (Lee et al. found no effect for this group).
- **Every stage is open.** Nothing on the Path is locked. Prerequisites define the recommended order, the Next step and the plan, but never block a stage.
  - When a student opens a stage whose prerequisites are not Ready, one quiet line appears at the top of the stage: "Builds on {concept}" with a link.
- **Ready stages are done.** On the Path they turn grey with a check (DESIGN.md), stay openable for review, and drop out of the Next step until evidence changes.

### 3.3 Per exam

| UI label | Definition |
|---|---|
| Readiness | Ready concepts in scope / concepts in scope, shown as "5 of 12 ready" |
| SYNQ estimate | Σ weight × mastery over the scope |
| Your estimate | the student's latest estimate for the exam |
| Days left | days until the exam date |

---

## 4. Terminology (closed list)

Only the left column appears in the UI.

| Term | Means | Never use |
|---|---|---|
| **Course** | the home container | class, topic, project, notebook, subject |
| **Source** | an uploaded file or link | material, document, file (as an object name), library item |
| **Citation** | a located reference inside a source | reference, source link |
| **Unit** | a group of concepts on the Path | chapter, module, level, section |
| **Concept** | the tracked unit of understanding | lesson, node, topic, skill |
| **Path** | the course roadmap of units and concepts | map, roadmap, plan, learning path, graph |
| **Exam** | a dated end point | goal, deadline, target |
| **Scope** | the concepts an exam covers | syllabus, coverage |
| **Measure / Teach / Practice / Review** | the four session kinds | learn new, study, drill |
| **Exam check** | an independent run through the exam scope under exam conditions | mock exam, tryout |
| **Your estimate / SYNQ estimate** | the two sides of calibration | self-assessment, AI prediction |
| **Gap** | the difference between the two estimates | bias, error, miscalibration |
| **Recovery** | the ladder of help after a wrong answer | remedial, help menu |
| **Card** | a two-sided recall item | flashcard (landing page only) |
| **History** | the list of past sessions | sessions (as a page name) |
| **Ask SYNQ** | the course tutor entry, and side questions inside a session | chat, assistant, AI |
| **Your thinking** | the optional reasoning field on an answer | notes, comment, explanation |
| **Key idea** | a short claim learned in a session, linked to its source | proposition, fact, takeaway |
| **Cite** | quote selected text into your answer or thinking | copy, reference |

Copy rules (binding):

- **Casing and voice.**
  - Sentence case everywhere ("Start practice").
  - Address the student as "you".
  - No em-dash or en-dash characters in UI copy; use a period, comma or colon.
- **Dates.**
  - Absolute: `28 Nov`, `28 Nov, 2:20 PM`.
  - Relative: `6 days left`, `Due today`.
- **Locators.** `p. 13`, `slide 4`, `12:40`.
- **Build status stays out of the UI.** No "demo", "prototype", "synthetic", "static", "mock", "simulated", "not live", "coming soon". Build status belongs in README and docs.
- **No UI text that explains the UI.** If a layout needs a caption, change the layout.
- **Separators.** At most one middle dot (`·`) per line of metadata.

---

## 5. Sitemap and routes

```
/welcome                                   Landing (public)
/                                          Home
/courses                                   Your courses
/courses/new                               Setup survey
/courses/:courseId                         → /courses/:courseId/path
/courses/:courseId/path                    Path
/courses/:courseId/path/:conceptId         Concept sheet (over the Path)
/courses/:courseId/calibration             Calibration
/courses/:courseId/sources                 Sources
/courses/:courseId/sources/:sourceId       Source reader (#loc jumps to a citation)
/courses/:courseId/cards                   Cards
/courses/:courseId/history                 History
/courses/:courseId/exams/:examId           Exam sheet (over the current section)
/courses/:courseId/sessions/:sessionId     Session room (focus mode)
/courses/:courseId/sessions/:sessionId/summary   Session summary
/settings                                  Settings
/help                                      Help, shortcuts, "How SYNQ estimates"
*                                          Not found
```

### 5.1 Screen contract

Content is listed in **priority** order. Composition is free within the focal and action rule.

| Screen | Question it answers | Focal element | Primary action | Content by priority |
|---|---|---|---|---|
| Home | What should I do today? | **Continue card**: one Next step with its reason | Start / Resume | Continue card; nearest exam (chip); courses row (glyph, name, readiness, biggest gap); unfinished session |
| Your courses | Where are my courses? | Course list | New course | Search; filter pills (All · Exam soon · Ready); course rows |
| Setup survey | How do I start? | The single question | Continue | One question per screen (§7.1); progress bar; Back |
| Competence result | Where do I stand? | Overall calibration pair | See your roadmap | Your estimate → SYNQ estimate → Gap; concepts sorted by largest gap, each with its status |
| Path | Where am I on the way to the exam? | Focus station + Next step card | Start the Next step | Course header (glyph, name, exam chip); section pills; units with stations; scope filter |
| Concept sheet | Why is this concept here? | Calibration pair | Teach / Practice / Review (one, by status) | Status + reason; Your estimate → SYNQ estimate → Gap with "Based on"; key ideas learned (each linked to its session and citation); recent evidence; open misconceptions; prerequisites and what builds on it |
| Calibration | How accurate is my gut feeling? | The largest gap | Reteach that concept | Exam estimate pair; concepts sorted by gap; gap trend across sessions; reflective prompt |
| Sources | What did I add, and can SYNQ read it? | Source list | Add source | Source rows with state; concepts extracted per source |
| Source reader | What does the source say exactly? | The cited passage | Back to where I was | Passage with context; concepts citing this passage |
| Cards | What should I recall again? | Due count | Start review | Due count; cards grouped by unit and concept |
| History | What have I done? | Timeline | (browse) | Sessions by date: kind, concepts touched, status changes |
| Exam sheet | What is tested, and when? | Date + readiness | Start exam check (≤ 7 days) / Edit | Date; scope; Your estimate vs SYNQ estimate; actual score after the exam |
| Session room | What is this step? | The artifact or question | Check | §7 |
| Session summary | What changed? | Status changes | Back to Path / Next step | Concepts whose status changed; gap before and after; new misconceptions |

### 5.2 Next step

One recommendation, never a list. Rules are evaluated in order; the first match wins.

| # | Condition | Card title | Button |
|---|---|---|---|
| 1 | An unfinished session exists | Resume {session kind}: {concept} | Resume |
| 2 | A source in the active course failed | Fix {source title} | Fix source |
| 3 | A concept in the nearest exam's scope is Gap found | Reteach {concept} | Reteach |
| 4 | Concepts in scope are Not measured | Measure {n} concepts (max 5, prerequisite order) | Start |
| 5 | Cards are due | Review {n} cards | Start |
| 6 | A concept is Building | Practice {concept} (the one most others require) | Practice |
| 7 | Exam ≤ 3 days and no Exam check yet | Exam check for {exam} | Start |
| 8 | Everything in scope is Ready | Light review | Start |

The concept name lives in the card title, never in the button, so button labels stay one line however long a concept name is. Each Next step carries one reason line, for example:

> **Reteach Normalization**
> You estimated 85. Your answers point to 55. Final in 6 days.
> [Reteach]

---

## 6. Navigation

### 6.1 Shell (Quizlet structure)

| Region | Content |
|---|---|
| Sidebar | Home · Your courses; group "Start here": New course; group "Your courses": course rows (glyph, name, one status line such as `Final in 6 days`); footer: Help · Settings · theme |
| Top bar | Search ("Search your sources and concepts"); "+" (New course / Add source); profile |
| Course header | Glyph, course name, exam chip (`Final · 6 days`), "Learn something" (quiet button: starts Teach from a goal); section pills: Path · Calibration · Sources · Cards · History |
| Ask SYNQ | Floating pill, bottom centre, only inside a course; opens the tutor panel grounded in that course |
| Session | Focus mode: sidebar, top bar and floating pill hidden. Slim bar: course › session kind › concept, step progress, plan strip (Teach), Exit. Ask SYNQ becomes side questions: select text in any step → "Ask" opens a side panel tied to that step. Side questions are not offered during independent sessions (Measure, Exam check). |

The sidebar never lists sessions. Unfinished sessions surface on Home and in History.

### 6.2 Session entry points

| From | Session kind | Content |
|---|---|---|
| Next step | per §5.2 | automatic |
| Path → "Learn something" (course header) | Teach from a goal (§7.3) | "What do you want to understand?" → Measure → Plan → Teach |
| Concept sheet → Teach / Practice / Review | per button | that concept (+ unready prerequisites, with confirmation) |
| Path → select stations → Practice | Practice | selected concepts |
| Cards → Start review | Review | due cards |
| Exam sheet → Start exam check | Exam check | a sample of the whole scope |

### 6.3 Keyboard

| Key | Action |
|---|---|
| `1-5` | Choose an option while focus is inside the session stage |
| `↑ ↓` | Move inside a radio group |
| `Enter` / `Space` | Flip a focused card |
| `S` / `U` / `G` / `D` | Sure / Unsure / Guess / I don't know yet, while confidence input is active |
| `H` | Next recovery rung |
| `Ctrl+Enter` | Send to Ask SYNQ |
| `Esc` | Close the sheet or panel and return focus |

Single-key shortcuts never fire while typing.

---

## 7. Flows and session anatomy

### 7.1 Setup survey (F1)

One question per screen, a progress bar at the top, and large choice tiles.

1. "What course is this?" Name the course; a glyph is generated from it.
2. "Add your sources." Drop zone. Processing continues in the background.
3. "When is your exam?" Name and date, or "No exam yet".
4. "Here's what we found." Units and concepts, editable: rename, merge, remove, reorder, set prerequisites.
5. "How confident are you with this material?" Your estimate, 0-100 on the dial. This step is required before step 6.
6. "Quick quiz." Measure: a short quiz across the concepts, about 10 minutes, with confidence and optional "Your thinking" on each answer. No per-answer feedback. The student can choose "Later".
7. **"Where you stand."** The competence result:
   - the overall calibration pair (Your estimate → SYNQ estimate → Gap)
   - every concept with its status, sorted by largest gap
   - one primary button, "See your roadmap"
8. **The Path reveals** with the first statuses. Stages the quiz already showed as Ready arrive grey. This is a transition, not a page load.

### 7.2 Daily loop (F2)

```
Home → Next step → Session room → Session summary → Path (updated)
```

From opening the app to the first session step takes at most 2 clicks.

### 7.3 The learning flow (LearnHarness): Measure → Plan → Teach → Practice → Record

The course setup (§7.1) runs this flow once for the whole course. A Teach session runs it for a single goal.

**Teach from a goal**

1. **Goal.** "What do you want to understand?" The student types a goal or picks a concept.
2. **Measure.** Probes on each concept the goal depends on, in prerequisite order. Each probe takes an answer, a confidence rating and an optional "Your thinking". Probes stop early once the edge of understanding is clear.
3. **Plan.** The session's plan appears as a highlighted segment of the Path, from the first unready concept to the goal:
   - The student can respond: "Looks right", "I already know {concept}", or "Change goal".
   - The plan stays visible as a **plan strip** in the session bar (current concept, visited concepts, the goal).
   - When an answer shows understanding is different than planned, the plan adapts and the strip updates with one quiet line: "Added {concept} first".
4. **Teach**, one stage (concept) at a time, the **stage loop**:
   1. **Predict.** One small question before any explanation, with "Your thinking".
   2. **Explain.** The material, explained in short sections with **inline images**: figures and slides from the student's sources, diagrams and worked examples. Every section is cited.
   3. **"I'm ready."** The student decides when they feel ready and presses "I'm ready". SYNQ asks "How confident are you now?" (0-100). This re-estimate starts the quiz.
   4. **Quiz, iterative.** Checks with confidence:
      - A wrong answer opens Recovery (§7.5), then an equivalent new question.
      - The loop continues until the stage's competence is good: Ready, or Building with the gap within ±10.
      - The student can also stop and return later.
   5. **Flashcards.** A short card round for the stage's key ideas (Got it / Shaky / Forgot). The cards then join Review.
   6. **Done.** When competence is good, the stage turns grey with a check on the Path.
   - A stage only moves on after the quiz loop. Confusions are repaired before anything is built on them.
5. **Record.** Key ideas from the session are added to their concepts, and evidence updates statuses. The session ends on its summary (§7.6).

**Session kinds**

| Kind | Sequence | Independent? |
|---|---|---|
| Measure | estimate per concept → probes (2-3 per concept, no per-item feedback) → reveal: Your estimate vs SYNQ estimate per concept | yes |
| Teach | goal → (Measure probes if needed) → plan → per stage: Predict → Explain with inline images → "I'm ready" + re-estimate → iterative quiz (Recovery when wrong) → flashcards → Record | no |
| Practice | a separate session; **one problem at a time**; problems are varied and never name the concept. Flow: attempt (+ thinking) → Check → adaptive hint on a wrong attempt → **Conclude** reveals the worked solution → Next problem | no |
| Review | cards due → flip → self-rating: Got it / Shaky / Forgot; Forgot three times offers Teach | no |
| Exam check | estimate for the exam → sample of the scope, no help → result: Your estimate · SYNQ estimate · Check result | yes |

Copy:

- Opening of Measure: "A quick check of where you stand. You'll see how it went at the end."
- Practice: "Next problem".

### 7.4 One answer step

```
Prompt (+ citation context)
  → Answer
  → "Your thinking" (optional, multiline; type or dictate)
  → "How sure are you?"  Sure · Unsure · Guess · I don't know yet   (one tap, required)
  → correct: short confirmation + citation → Continue
  → wrong:   "Gap found" → Recovery
```

- Confidence is collected after the answer is chosen and before the result shows.
- "Your thinking" is stored with the evidence and read by later steps. It is never graded.
- **Side questions:** in any non-independent step, selecting text shows two actions:
  - **Ask** opens a side panel tied to that step. The lesson does not move, and the side thread stays reopenable from the step.
  - **Cite** inserts the selected text as a quote chip into "Your thinking" or the answer field.

### 7.5 Recovery

| Rung | Label | Content | Evidence |
|---|---|---|---|
| 1 | Hint | the smallest unblocking hint | `hint` |
| 2 | See the source | the cited passage, opens the Source reader without losing work | `read` |
| 3 | Worked example / Summary | a cited example or summary | `example` / `summary` |
| 4 | Try a similar one | an equivalent new item | `answer` |

- "Skip" is always available as a secondary action and is logged as `skip`.
- The student's attempt stays visible beside the ladder.
- A wrong answer that reveals a pattern records a Misconception.

### 7.6 Session summary

Every session ends on its summary. The summary shows:

- status changes, for example "Normalization: Gap found → Building"
- the gap before and after
- new misconceptions
- one Next step

It never shows "8/10 correct".

### 7.7 Before and after an exam (F4, F5)

- **3 days or fewer before:** Home shows the exam, and the Next step becomes "Start exam check".
- **After the exam date:** the exam sheet asks "How did you score on {exam}?" once (optional), stores `actualScore`, and archives the exam. The next exam's scope becomes the Path default.

### 7.8 A source fails (F6)

The failed source row shows its reason and actions: Upload again, Try another format, Remove. Concepts from other sources keep working.

Example reason: "Scanned PDFs aren't supported yet. Try a text-based PDF."

---

## 8. Display rules

1. Calibration always reads **Your estimate → SYNQ estimate → Gap**. The order is never reversed.
2. The Gap is signed and has meaning, for example "+30 · You're more confident than your answers show".
3. Every estimate has "Based on" text, for example "Based on 6 answers, 2 at apply level, last practiced 2 days ago". With fewer than 3 independent answers, show "Not enough evidence yet".
4. Status shows as a mark on the Path and as a full label with its reason in the Concept sheet. Mastery percentages never appear on the Path.
5. No cumulative session score anywhere.
6. Every explanation, item, card and recovery step carries a citation or "Not backed by a source".
7. Exams use relative time ("6 days left"); History uses absolute time.

---

## 9. States and edge cases

| Condition | Behaviour | Main copy |
|---|---|---|
| No courses | Home shows one invitation and one action | "Add your first course" · New course |
| Source processing | The Path shows the concepts found so far, plus a quiet row | "1 source is still processing" |
| All sources failed | No Path yet; Sources shows the reasons and actions | "SYNQ couldn't read your sources" |
| No exam | Statuses still work; the exam chip reads "No exam yet"; Next step rule 7 is skipped | "No exam yet" · Add exam |
| Exam passed without a score | Archived after 7 days; the prompt appears once | "How did you score on {exam}?" |
| Concept removed | Its evidence is kept but not counted; it can be restored | "Concept removed" · Undo |
| Fewer than 3 independent answers | No number is shown | "Not enough evidence yet" |
| Long course (30+ concepts) | Units collapse except the focus unit and the next | unit name · "8 concepts" |
| Long concept name | Wraps to 2 lines under the station, never truncates mid-word | — |
| Question seems wrong | Every item offers a report action; the item is excluded from mastery until reviewed | "Report question" |

---

## 10. Reference workspace and states

SYNQ opens on one reference workspace: the student is mid-semester in **Database Systems**, with **Software Testing** and **Calculus** alongside.

- Exam dates are relative to today, so the workspace is always "Final in 6 days".
- Normalization shows Your estimate 85, SYNQ estimate 55, Gap +30, status Gap found.

Every other state is reached through the product itself:

| State | How the student gets there |
|---|---|
| Empty course | New course → setup survey |
| First gaps revealed | Finish Measure in setup |
| Gap found → recovery | Reteach Normalization from the Next step |
| Exam close | Exam sheet → change the date to within 3 days |
| After the exam | Exam sheet → set the date in the past |
| Source failed | Add a scanned PDF |

The product UI has no state switcher, scenario picker or debug control. Builders who need a state for a screenshot load it through a development-only fixture that never ships in the production build.

---

## 11. Open decisions

| # | Question | Current default |
|---|---|---|
| D1 | Units by source chapter or by prerequisite depth? | Source chapter, editable in setup step 4 |
| D2 | Your estimate input: dial, slider, or tiles? | Dial on desktop, tiles on mobile; decide in comps |
| D3 | Does Ask SYNQ evidence count toward anything? | Logged as `ask`; never moves the SYNQ estimate |
| D4 | Final label for the system estimate | "SYNQ estimate" (test "Your answers say" later) |
| D5 | Exam check length | 10 items or 15 minutes, whichever comes first |
