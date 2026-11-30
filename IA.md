---
name: SYNQ Information Architecture
version: 5.0.0
date: 2026-11-30
status: normative foundation (supersedes IA v4.0.0)
owns: objects, relations, derived states, terminology, routes, navigation, flows, session anatomy, display rules, UI copy rules
does-not-own: colours, sizes, radii, motion values (DESIGN.md), taste and anti-patterns (TASTE.md)
ui-language: English. Quoted strings and `code` strings in this file are final UI copy.
---

# SYNQ Information Architecture v5

## 0. What changed from v4

| v4 | v5 | Why |
|---|---|---|
| "Path" and "Concept" in the UI | **Roadmap** and **Topic** in the UI. The data model keeps `Concept` (one Topic = one Concept). | The words students already use |
| Course = header + section pills (Path · Calibration · Sources · Cards · History) | Course = **three-pane workspace**: course nav (left), content (centre), **Tools** (right). Every pane can be opened and closed. | NotebookLM-style workspace with room to focus |
| Concept sheet + Teach session room | **Topic page**, read like GitBook. It ends with flashcards and a required quiz. | Reading first, proving it at the end |
| Cards page, History page, Practice / Review / Exam check entries | **Tools** create quizzes and flashcards from selected topics or sources. Everything created, and every attempt, lives in the **Library** (right pane). | One place to make and revisit study sets |
| Floating Ask SYNQ pill | Ask SYNQ is a tool in the right pane. Selecting text anywhere opens it with the quote. | One home for asking |
| Calibration page as a section | Calibration summary in the Roadmap header and on each topic result. A full Calibration view opens from the summary. | The gap stays visible where decisions are made |

Unchanged from v4: the calibration rules, the five statuses (every topic open, grey = done), the setup survey with the competence result, Recovery, Your thinking, key ideas, the reference workspace, and the copy rules.

---

## 1. IA principles

1. **Course is home, Topic is the unit, a quiz is an event.** Everything a quiz or a topic produces flows back into topics.
2. **Every screen answers "How ready am I, and what's next?"** If a screen answers neither, merge it or cut it.
3. **Your estimate first.** SYNQ never shows its estimate for a target before the student has given theirs.
4. **Numbers come with reasons.** Every estimate carries a "Based on" line. With too little evidence, show "Not enough evidence yet", never 0.
5. **A wrong answer opens a path.** Recovery is the default; "Skip" exists but is secondary.
6. **Everything generated points to a source.** A citation stamp, or "Not backed by a source".
7. **Low stakes.** No cumulative scores, streaks, XP, leaderboards or penalties.
8. **One focal element and one primary action per pane.** The centre pane owns the screen's primary action. The order of content in §5 is a priority order, not a stacking instruction.
9. **Space belongs to the student.** Every side pane can be opened and closed. SYNQ remembers the choice, and focus moments close panes on their own.

---

## 2. Object model

```
User
└── Course { id, name, glyphSeed, createdAt }
    ├── Source[]        { id, title, type: pdf|slides|notes|video|link,
    │                     status: processing|ready|partial|failed|unsupported,
    │                     sections[]: { loc, heading, text, images[] } }
    ├── Unit[]          { id, name, order, sourceRef? }
    ├── Concept[]       (UI: Topic) { id, unitId, name, summary, requires[conceptId],
    │                     citations[{sourceId, loc}], weight, glyphSeed,
    │                     page: { predict, sections[{ id, heading, body, images[], citations[] }] } }
    ├── Exam[]          { id, name, date, scope[conceptId],
    │                     initialEstimate?, finalEstimate?, actualScore? }
    ├── Item[]          { id, conceptId, kind: mcq|short-answer|order|explain-back|card,
    │                     level: remember|understand|apply, citation, createdBy: ai|user }
    ├── StudySet[]      (UI: Library entry) { id, kind: quiz|flashcards, title,
    │                     scope: { conceptIds[], sourceIds[], examId? },
    │                     mode?: guided|exam-conditions, itemIds[], createdAt }
    ├── Evidence[]      append-only event log (§2.2)
    ├── Misconception[] { id, conceptId, description, fromEvidence[], status: open|closed }
    ├── KeyIdea[]       { id, conceptId, text, premises[keyIdeaId], sessionId, citations[] }
    ├── AskThread[]     { id, quote?, from: { conceptId?, sectionId?, sessionId? }, messages[] }
    └── Session[]       { id, kind: measure|topic|quiz|flashcards|goal,
                          studySetId?, conceptIds[], goal?, plan?: { conceptIds[], current, visited[] },
                          startedAt, endedAt?, steps[] }
```

### 2.1 Relations

| Relation | Cardinality | Meaning |
|---|---|---|
| Course → Source | 1 : n | Sources belong to one course. There is no global source pool. |
| Course → Unit → Topic | 1 : n : n | Units order the Roadmap; a topic belongs to exactly one unit |
| Topic → Topic | directed (`requires`) | Prerequisites recommend order; they never lock a topic |
| Source → Topic | n : n via citations | A topic can cite several sources |
| Exam → Topic | n : n via scope | Midterm and Final can cover different sets |
| Item → Topic | n : 1 | Every question and card tests exactly one topic |
| StudySet → Item | 1 : n | A quiz or deck the student created from Tools |
| Session → Evidence | 1 : n | Every quiz, topic or card round produces evidence that outlives it |
| Evidence → Topic | n : 1 | All topic states derive from evidence |
| KeyIdea → Topic | n : 1 | Short claims learned, with their premises; shown on the topic page and read by later sessions |
| AskThread → place | n : 1 | A question stays attached to the section or step it was asked from |

### 2.2 Evidence

```
Evidence { id, courseId, conceptId, sessionId,
           activity: answer|read|example|summary|hint|card|estimate|skip|ask|predict,
           itemId?, correct?, confidence?: sure|unsure|guess|dont-know,
           thinking?, estimate?, independent: bool, durationSec, timestamp }
```

- Evidence is append-only. The UI never edits or deletes it.
- `independent` is `true` only in the setup quick quiz and in quizzes run under **exam conditions**. Only independent evidence feeds the SYNQ estimate.
- The required topic quiz is guided (Recovery is available). It feeds mastery, status and the topic result, but never the SYNQ estimate.

---

## 3. Derived states

### 3.1 Per topic

| UI label | Definition | Shown in |
|---|---|---|
| Mastery | weighted correctness of answers, 0-100% (Product Doc §4.3) | Topic result, Calibration view only |
| Your estimate | the student's latest estimate for this topic | Topic result, Calibration view |
| SYNQ estimate | system prediction from independent evidence | Topic result, Calibration view, only after Your estimate |
| Gap | Your estimate − SYNQ estimate, in points | Roadmap (focus topic), topic result, Calibration view, Home |
| Confidence gap | average confidence − average correctness | Topic result |

### 3.2 Topic status

Each topic has exactly one status. Status is computed, never chosen.

| Status | Condition | Primary action offered |
|---|---|---|
| Not measured | no independent answer yet | Quick quiz |
| Gap found | Gap > +10 (overconfident) | Reteach |
| Building | evidence exists, mastery < 0.8, Gap within ±10 | Continue |
| Underconfident | Gap < −10 | Quick check |
| Ready | mastery ≥ 0.8 and \|Gap\| ≤ 10 | Review |

- The thresholds (0.8, ±10) are starting hypotheses from the Product Document. "Underconfident" is a hypothesis state.
- **Every topic is open.** Nothing is locked. Prerequisites recommend order, drive the Next step and the plan, and never block a topic. A topic whose prerequisites are not Ready shows one quiet line under its title: "Builds on {topic}" with a link.
- **Ready means done.** The topic turns grey with a check on the Roadmap and in the course nav. It stays openable for review and drops out of the Next step until evidence changes.

### 3.3 Per exam

| UI label | Definition |
|---|---|
| Readiness | Ready topics in scope / topics in scope, shown as "5 of 12 ready" |
| SYNQ estimate | Σ weight × mastery over the scope |
| Your estimate | the student's latest estimate for the exam |
| Days left | days until the exam date |

---

## 4. Terminology (closed list)

Only the left column appears in the UI.

| Term | Means | Never use |
|---|---|---|
| **Course** | the home container | class, project, notebook, subject |
| **Source** | an uploaded file or link | material (as an object name), document, file |
| **Citation** | a located reference inside a source | reference, source link |
| **Unit** | a group of topics on the Roadmap | chapter, module, level |
| **Topic** | the tracked unit of understanding (model: Concept) | concept, lesson, node, skill |
| **Roadmap** | the course's units and topics in order | map, path, plan, graph |
| **Exam** | a dated end point | goal, deadline, target |
| **Scope** | the topics an exam covers | syllabus, coverage |
| **Quick quiz** | the short independent quiz in setup | diagnostic, pretest, measure |
| **Quiz** | a set of questions; on a topic page it is required, from Tools it is optional | test, assessment |
| **Exam conditions** | the quiz mode with no help, which feeds the SYNQ estimate | mock exam, tryout, test mode |
| **Guided** | the quiz mode with hints and Recovery | practice mode |
| **Flashcards** | a set of cards; one item is a **card** | deck (in the UI) |
| **Tools** | the right pane | studio, sidebar |
| **Library** | quizzes and flashcards the student created, and past attempts | history, saved, collection |
| **Your estimate / SYNQ estimate** | the two sides of calibration | self-assessment, AI prediction |
| **Gap** | the difference between the two estimates | bias, error, miscalibration |
| **Recovery** | the ladder of help after a wrong answer | remedial, help menu |
| **Ask SYNQ** | asking a question about the course, or about a selected passage | chat, assistant, AI |
| **Your thinking** | the optional reasoning field on an answer | notes, comment, explanation |
| **Key idea** | a short claim learned, linked to its source | proposition, fact, takeaway |
| **Cite** | quote selected text into your answer or thinking | copy, reference |

Copy rules (binding):

- **Casing and voice.**
  - Sentence case everywhere ("Create quiz").
  - Address the student as "you".
  - No em-dash or en-dash characters in UI copy; use a period, comma or colon.
- **Dates.**
  - Absolute: `28 Nov`, `28 Nov, 2:20 PM`.
  - Relative: `6 days left`, `Due today`.
- **Locators.** `p. 13`, `slide 4`, `12:40`.
- **Build status stays out of the UI.** No "demo", "prototype", "synthetic", "static", "mock", "simulated", "not live", "coming soon".
- **No UI text that explains the UI.** If a layout needs a caption, change the layout.
- **Separators.** At most one middle dot (`·`) per line of metadata.

---

## 5. Sitemap and routes

```
/welcome                                   Landing (public)
/                                          Home
/courses                                   Your courses
/courses/new                               Setup survey (+ competence result)
/courses/:courseId                         Roadmap
/courses/:courseId/topics/:topicId         Topic page (#section-id; #quiz resumes the quiz)
/courses/:courseId/sources/:sourceId       Source reader (#loc jumps to a citation)
/courses/:courseId/library/:setId          A quiz or flashcards from the Library
/courses/:courseId/calibration             Calibration view
/courses/:courseId/exams/:examId           Exam sheet (over the current centre content)
/settings                                  Settings
/help                                      Help, shortcuts, "How SYNQ estimates"
*                                          Not found
```

Redirects from v4 and the original app:

| Old route | Goes to |
|---|---|
| `/courses/:id/path` | `/courses/:id` |
| `/courses/:id/path/:conceptId` | `/courses/:id/topics/:conceptId` |
| `/courses/:id/cards` | `/courses/:id` (Library opens in Tools) |
| `/courses/:id/history` | `/courses/:id` (Library opens in Tools) |
| `/courses/:id/sources` | `/courses/:id` (course nav shows Sources) |
| `/courses/:id/sessions/:sid` | the topic page or Library entry the session belongs to |

### 5.1 Screen contract (centre pane)

Content is listed in **priority** order. Composition is free within the focal and action rule.

| Screen | Question it answers | Focal element | Primary action | Content by priority |
|---|---|---|---|---|
| Home | What should I do today? | **Continue card**: one Next step with its reason | Start / Resume | Continue card; nearest exam; courses row (glyph, name, readiness, biggest gap); unfinished quiz or topic |
| Your courses | Where are my courses? | Course list | New course | Search; filter pills (All · Exam soon · Ready); course rows |
| Setup survey | How do I start? | The single question | Continue | One question per screen (§7.1); progress bar; Back |
| Competence result | Where do I stand? | Overall calibration pair | See your roadmap | Your estimate → SYNQ estimate → Gap; topics sorted by largest gap, each with its status |
| **Roadmap** | Where am I on the way to the exam? | Focus topic + Next step card | Start the Next step | Header: glyph, course name, exam chip, readiness ("5 of 12 ready"), small calibration pair (opens the Calibration view); units with topic stations, grey when done |
| **Topic page** | What is this topic, and do I really know it? | The reading column, then the quiz | Read on → "I'm ready" → the quiz | §7.3 |
| Topic result | Did it stick? | Topic calibration pair | Next topic | Your estimate → SYNQ estimate → Gap with "Based on"; status change; key ideas added; "Done" when competence is good |
| Library quiz / flashcards | Can I recall this across topics? | The current question or card | Check / Flip | Scope line; one item at a time; result: calibration pair over the scope and status changes |
| Calibration view | How accurate is my gut feeling? | The largest gap | Reteach that topic | Exam estimate pair; topics sorted by gap; gap trend; reflective prompt |
| Source reader | What does the source say exactly? | The cited passage | Back to where I was | Passage with context and images; topics citing it |
| Exam sheet | What is tested, and when? | Date + readiness | Exam check (≤ 7 days) / Edit | Date; scope; Your estimate vs SYNQ estimate; actual score after the exam |

### 5.2 Next step

One recommendation, never a list. Rules run in order; the first match wins.

| # | Condition | Card title | Button |
|---|---|---|---|
| 1 | An unfinished topic quiz or Library quiz exists | Resume {topic or quiz title} | Resume |
| 2 | A source in the active course failed | Fix {source title} | Fix source |
| 3 | A topic in the nearest exam's scope is Gap found | Reteach {topic} | Reteach |
| 4 | Topics in scope are Not measured | Quick quiz on {n} topics (max 5, prerequisite order) | Start |
| 5 | Flashcards in the Library are due | Review {n} cards | Start |
| 6 | A topic is Building | Continue {topic} (the one most others build on) | Continue |
| 7 | Exam ≤ 3 days and no exam-conditions quiz yet | Exam check for {exam} | Start |
| 8 | Everything in scope is Ready | Light review | Start |

The topic name lives in the card title, never in the button. Each Next step carries one reason line:

> **Reteach Normalization**
> You estimated 85. Your answers point to 55. Final in 6 days.
> [Reteach]

- "Reteach" opens the topic page at the top.
- "Exam check" creates an exam-conditions quiz over the exam scope in the Library and opens it.

---

## 6. Navigation and panes

### 6.1 Global shell (outside a course)

| Region | Content |
|---|---|
| Sidebar | Home · Your courses; "Start here": New course; "Your courses": course rows (glyph, name, one status line such as `Final in 6 days`); footer: Help · Settings · theme. **Collapsible** to a 72 px icon rail. |
| Top bar | Search ("Search your sources and topics"); "+" (New course / Add source); profile |

### 6.2 Course workspace (three panes)

```
┌──┬───────────────┬──────────────────────────────┬──────────────────┐
│R │ Course nav    │ Centre                       │ Tools            │
│a │ ◀ collapse    │                              │ collapse ▶       │
│i │ Roadmap       │ Roadmap  (default)           │ Create           │
│l │ Unit 1        │   or Topic page              │  Quiz            │
│  │  · Atomic ✓   │   or Library quiz/flashcards │  Flashcards      │
│  │  · 1NF ✓      │   or Source reader           │  Ask SYNQ        │
│  │  · Normali... │   or Calibration view        │  Learn toward a  │
│  │    On this    │                              │  goal            │
│  │    page       │                              │ Library          │
│  │ Unit 2 ...    │                              │  All · Quizzes · │
│  │ Sources       │                              │  Flashcards ·    │
│  │  + Add source │                              │  History         │
└──┴───────────────┴──────────────────────────────┴──────────────────┘
```

| Pane | Content | Open / close |
|---|---|---|
| Global sidebar | as §6.1 | Inside a course it starts as the rail; it can still expand |
| **Course nav** (left) | Course name, glyph, exam chip; "Roadmap" link; units, each a list of topics with status marks (grey + check when done); the current topic expands to show its sections ("On this page"); "Sources" group at the bottom: source rows with state, plus "Add source" | Toggle button at its top edge and in the course top bar; `[` |
| **Centre** | The screen in §5.1 | Always present |
| **Tools** (right) | **Create:** Quiz · Flashcards · Ask SYNQ · Learn toward a goal. **Library:** every quiz and flashcard set created, plus History (past attempts), filtered by All · Quizzes · Flashcards · History. | Toggle button at its top edge and in the course top bar; `]` |

Pane behaviour (binding):

- **Toggles.** Both side panes open and close independently with visible toggle buttons, and with `[` and `]` (never while typing). The open or closed state is remembered per device.
- **Focus moments close panes on their own** and restore them afterwards:
  - the setup quick quiz
  - an exam-conditions quiz
  - the required topic quiz, where the student can reopen panes
- **Selecting text** in a topic page or source opens Tools on Ask SYNQ with the quote, even if Tools was closed.
- **Responsive:**

| Width | Default |
|---|---|
| 1440 px and wider | course nav and Tools open |
| 1280-1439 px | course nav open, Tools closed |
| 1024-1279 px | both closed; each opens as an overlay drawer |
| Below 768 px | course nav and Tools open as full-screen sheets from the top bar; the centre is single column |

- **No dead panes.** A closed pane leaves a slim edge handle (not a blank strip), so it can always be found again.

### 6.3 Tools

| Tool | Flow | Result |
|---|---|---|
| **Quiz** | Scope picker (units/topics, sources, or an exam's scope) → length (10 · 20) → mode (Guided · Exam conditions) → "Create quiz" | A new Library entry opens in the centre |
| **Flashcards** | Scope picker → "Create flashcards" | A new Library entry; review opens in the centre |
| **Ask SYNQ** | A thread grounded in the course; a selected passage arrives as a quote at the top | Answers carry citations; asking is logged as `ask` and never moves the SYNQ estimate |
| **Learn toward a goal** | "What do you want to understand?" → short probes on the topics it depends on → a plan highlighted on the Roadmap | The plan opens the first topic; a plan strip shows on each planned topic page |

Library rows show the kind, title (editable), scope summary ("Unit 2 · 4 topics"), date, and the last result as a status change or gap. They never show a score.

### 6.4 Keyboard

| Key | Action |
|---|---|
| `[` / `]` | Toggle the course nav / Tools |
| `1-5` | Choose an option while focus is inside a quiz |
| `↑ ↓` | Move inside a radio group |
| `Enter` / `Space` | Flip a focused card |
| `S` / `U` / `G` / `D` | Sure / Unsure / Guess / I don't know yet, while the confidence input is active |
| `H` | Next Recovery rung |
| `Ctrl+Enter` | Send to Ask SYNQ |
| `Esc` | Close the sheet or overlay and return focus |

Single-key shortcuts never fire while typing.

---

## 7. Flows

### 7.1 Setup survey (F1)

One question per screen, a progress bar at the top, and large choice tiles. Both side panes stay closed.

1. "What course is this?" Name the course; a glyph is generated from it.
2. "Add your sources." Drop zone. Processing continues in the background.
3. "When is your exam?" Name and date, or "No exam yet".
4. "Here's what we found." Units and topics, editable: rename, merge, remove, reorder, set prerequisites.
5. "How confident are you with this material?" Your estimate, 0-100 on the dial. Required before step 6.
6. "Quick quiz." A short independent quiz across the topics, about 10 minutes, with confidence and optional "Your thinking" on each answer. No per-answer feedback. The student can choose "Later".
7. **"Where you stand."** The competence result:
   - the overall calibration pair
   - topics sorted by largest gap
   - one button, "See your roadmap"
8. **The Roadmap reveals** with the first statuses. Topics the quiz showed as Ready arrive grey. This is a transition, not a page load.

### 7.2 Daily loop (F2)

```
Home → Next step → Topic page (or Library quiz) → result → Roadmap (updated)
```

From opening the app to the first useful step takes at most 2 clicks.

### 7.3 Topic page (GitBook reading + required quiz)

The centre pane reads like documentation:

- the unit › topic title, the status mark, "Builds on {topic}" when relevant, and reading time
- the "On this page" outline in the course nav
- "Previous topic" and "Next topic" at the bottom

The sequence:

1. **Predict.** One small question in a quiet box at the top, with "Your thinking". The student answers or chooses "Skip". This is logged as `predict`.
2. **Read.** Short sections, each with a heading:
   - **inline images**: figures and slides from the sources, diagrams, worked examples
   - a citation on every section
   - key ideas marked inside the text
   - selecting any passage offers **Ask** and **Cite**
3. **"I'm ready."** The single primary button at the end of the reading. The student decides when they feel ready.
4. **Flashcards.** A short round on the topic's key ideas (Got it / Shaky / Forgot). It can be skipped with "Skip cards". The cards also join the Library.
5. **Re-estimate.** "How confident are you now?" (0-100).
6. **Quiz (required).** Guided, iterative, with confidence and optional "Your thinking" on each answer:
   - A wrong answer opens Recovery (§7.5), then an equivalent new question.
   - The quiz ends when competence is good: Ready, or Building with the gap within ±10. The student can stop and resume later (`#quiz`).
   - The topic is not done until the quiz is done.
7. **Topic result.** The topic's calibration pair, its status change and the key ideas added.
   - When competence is good: "Done", and the topic turns grey on the Roadmap.
   - Primary action: "Next topic".

**Opening a done topic** shows the page normally, with a quiet "Done · {date}" line under the title. The quiz can be retaken from the end of the page.

### 7.4 One answer step

```
Prompt (+ citation context)
  → Answer
  → "Your thinking" (optional, multiline; type or dictate)
  → "How sure are you?"  Sure · Unsure · Guess · I don't know yet   (one tap, required)
  → correct: short confirmation + citation → Continue
  → wrong:   "Gap found" → Recovery (guided) / next question (exam conditions)
```

- Confidence is collected after the answer is chosen and before the result shows.
- "Your thinking" is stored with the evidence and is never graded.
- Under exam conditions: no Recovery, no Ask SYNQ, no per-answer feedback, and both side panes closed.

### 7.5 Recovery

| Rung | Label | Content | Evidence |
|---|---|---|---|
| 1 | Hint | the smallest unblocking hint | `hint` |
| 2 | See the source | the cited passage in the Source reader, without losing the attempt | `read` |
| 3 | Worked example / Summary | a cited example or summary | `example` / `summary` |
| 4 | Try a similar one | an equivalent new item | `answer` |

- "Skip" is always available as a secondary action and is logged as `skip`.
- The attempt stays visible beside the ladder.
- A wrong answer that reveals a pattern records a Misconception.

### 7.6 Results

- Every topic quiz, Library quiz and flashcard round ends on its result.
- A result shows status changes (for example, "Normalization: Gap found → Building"), the gap before and after, new misconceptions and one next action.
- It never shows "8/10 correct".

### 7.7 Before and after an exam (F4, F5)

- **3 days or fewer before:** Home and the Roadmap show the exam, and the Next step becomes "Exam check for {exam}".
- **After the exam date:** the exam sheet asks "How did you score on {exam}?" once (optional), stores `actualScore`, and archives the exam. The next exam's scope becomes the Roadmap default.

### 7.8 A source fails (F6)

The source row in the course nav shows its reason and actions: Upload again, Try another format, Remove. Topics from other sources keep working.

Example reason: "Scanned PDFs aren't supported yet. Try a text-based PDF."

---

## 8. Display rules

1. Calibration always reads **Your estimate → SYNQ estimate → Gap**. The order is never reversed.
2. The Gap is signed and has meaning: "+30 · You're more confident than your answers show".
3. Every estimate has "Based on" text, for example "Based on 6 answers, 2 at apply level, last practiced 2 days ago". With fewer than 3 independent answers, show "Not enough evidence yet".
4. Status shows as a mark on the Roadmap and in the course nav, and as a full label with its reason on the topic result. Mastery percentages never appear on the Roadmap.
5. No cumulative score anywhere, including the Library.
6. Every section, item, card, Ask answer and Recovery step carries a citation or "Not backed by a source".
7. Exams use relative time ("6 days left"); Library history uses absolute time.

---

## 9. States and edge cases

| Condition | Behaviour | Main copy |
|---|---|---|
| No courses | Home shows one invitation and one action | "Add your first course" · New course |
| Source processing | The Roadmap shows topics found so far; the source row shows its state | "1 source is still processing" |
| All sources failed | No Roadmap yet; the course nav shows the reasons and actions | "SYNQ couldn't read your sources" |
| No exam | Statuses still work; the exam chip reads "No exam yet"; Next step rule 7 is skipped | "No exam yet" · Add exam |
| Exam passed without a score | Archived after 7 days; the prompt appears once | "How did you score on {exam}?" |
| Empty Library | The Library shows the four tools as the invitation | "Create a quiz or flashcards from any topics" |
| Topic removed | Its evidence is kept but not counted; it can be restored | "Topic removed" · Undo |
| Fewer than 3 independent answers | No number is shown | "Not enough evidence yet" |
| Long course (30+ topics) | Units in the course nav collapse except the current unit | unit name · "8 topics" |
| Long topic name | Wraps to 2 lines on the Roadmap and in the nav; never truncates mid-word | — |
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
| First gaps revealed | Finish the quick quiz in setup |
| Gap found → recovery | Reteach Normalization from the Next step |
| Topic done (grey) | Finish Normalization's required quiz with good competence |
| Library entries | Tools → Quiz or Flashcards |
| Exam close | Exam sheet → change the date to within 3 days |
| After the exam | Exam sheet → set the date in the past |
| Source failed | Add a scanned PDF |

The product UI has no state switcher, scenario picker or debug control. Development-only fixtures for screenshots never ship in the production build.

---

## 11. Open decisions

| # | Question | Current default |
|---|---|---|
| D1 | Units by source chapter or by prerequisite depth? | Source chapter, editable in setup step 4 |
| D2 | Estimate input: dial, slider, or tiles? | Dial on desktop, tiles on mobile; decide in comps |
| D3 | Does Ask SYNQ evidence count toward anything? | Logged as `ask`; never moves the SYNQ estimate |
| D4 | Final label for the system estimate | "SYNQ estimate" |
| D5 | Exam-conditions quiz length | 10 or 20 items, chosen in the Quiz tool |
| D6 | Is the topic Predict box skippable? | Yes ("Skip"); logged either way |
