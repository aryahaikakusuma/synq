import { en } from '../copy/en.js';

const DAY = 86400000;
const difficulty = { remember: 1, understand: 1.5, apply: 2 };
const activeConcepts = (course) => course.concepts.filter((concept) => !concept.removed);

function answers(course, conceptId, now) {
  if (!activeConcepts(course).some((concept) => concept.id === conceptId)) return [];
  return course.evidence.filter((event) => {
    const item = course.items.find((entry) => entry.id === event.itemId);
    const session = course.sessions.find((entry) => entry.id === event.sessionId);
    return event.courseId === course.id && event.conceptId === conceptId && event.activity === 'answer'
      && event.independent === true && typeof event.correct === 'boolean'
      && item?.conceptId === conceptId && !item.reported && item.kind !== 'card' && difficulty[item.level]
      && ['measure', 'exam-check'].includes(session?.kind)
      && Number.isFinite(Date.parse(event.timestamp)) && Date.parse(event.timestamp) <= +new Date(now);
  });
}
function weightedMastery(course, events) {
  if (!events.length) return null;
  // Rescaling every recency weight by the same constant preserves the formula
  // and avoids underflow on old histories. Relative age is still in days.
  const latest = Math.max(...events.map((event) => Date.parse(event.timestamp)));
  const weighted = events.map((event) => ({
    correct: Number(event.correct),
    weight: difficulty[course.items.find((item) => item.id === event.itemId).level]
      * 2 ** (-(latest - Date.parse(event.timestamp)) / DAY / 14),
  }));
  return weighted.reduce((sum, event) => sum + event.weight * event.correct, 0)
    / weighted.reduce((sum, event) => sum + event.weight, 0);
}
export function getMastery(course, conceptId, now) {
  const events = answers(course, conceptId, now);
  return events.length < 3 ? null : weightedMastery(course, events);
}
export function getYourEstimate(course, conceptId, now) {
  return course.evidence.filter((event) => event.courseId === course.id && event.conceptId === conceptId
    && event.activity === 'estimate' && Number.isFinite(event.estimate) && event.estimate >= 0 && event.estimate <= 100
    && Date.parse(event.timestamp) <= +new Date(now))
    .reduce((latest, event) => !latest || Date.parse(event.timestamp) >= Date.parse(latest.timestamp) ? event : latest, null)?.estimate ?? null;
}
export function getSynqEstimate(course, { conceptId, examId }, now) {
  if (conceptId) {
    if (getYourEstimate(course, conceptId, now) === null) return null;
    const mastery = getMastery(course, conceptId, now);
    return mastery === null ? null : 100 * mastery;
  }
  const exam = course.exams.find((entry) => entry.id === examId);
  if (!exam || !Number.isFinite(exam.finalEstimate ?? exam.initialEstimate)) return null;
  const measured = activeConcepts(course).filter((concept) => exam.scope.includes(concept.id)).map((concept) => ({
    weight: concept.weight ?? 1, events: answers(course, concept.id, now),
  })).filter((entry) => entry.events.length && entry.weight > 0);
  if (measured.reduce((sum, entry) => sum + entry.events.length, 0) < 3) return null;
  return 100 * measured.reduce((sum, entry) => sum + entry.weight * weightedMastery(course, entry.events), 0)
    / measured.reduce((sum, entry) => sum + entry.weight, 0);
}
export function getGap(yourEstimate, synqEstimate) {
  return Number.isFinite(yourEstimate) && Number.isFinite(synqEstimate) ? yourEstimate - synqEstimate : null;
}
export function getPostExamGap(exam) {
  return getGap(exam.finalEstimate ?? exam.initialEstimate, exam.actualScore);
}
export function getConfidenceGap(course, conceptId, now, confidencePoints) {
  const events = answers(course, conceptId, now);
  if (events.length < 3 || !confidencePoints) return null;
  const values = events.map((event) => confidencePoints[event.confidence]);
  if (values.some((value) => !Number.isFinite(value) || value < 0 || value > 100)) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length
    - 100 * events.reduce((sum, event) => sum + Number(event.correct), 0) / events.length;
}
export function getEvidenceSummary(course, conceptId, now) {
  const events = answers(course, conceptId, now);
  return {
    count: events.length,
    applyCount: events.filter((event) => course.items.find((item) => item.id === event.itemId).level === 'apply').length,
    durationSec: events.reduce((sum, event) => sum + event.durationSec, 0),
    lastAnsweredAt: events.length ? new Date(Math.max(...events.map((event) => Date.parse(event.timestamp)))).toISOString() : null,
  };
}
export function getStatus(course, conceptId, now, visiting = new Set()) {
  const concept = activeConcepts(course).find((entry) => entry.id === conceptId);
  if (!concept || visiting.has(conceptId)) return 'locked';
  const path = new Set([...visiting, conceptId]);
  // Prerequisites take precedence, including on concepts with no answers.
  if (concept.requires.some((id) => !['ready', 'building'].includes(getStatus(course, id, now, path)))) return 'locked';
  if (!answers(course, conceptId, now).length) return 'not-measured';
  const mastery = getMastery(course, conceptId, now);
  const gap = getGap(getYourEstimate(course, conceptId, now), getSynqEstimate(course, { conceptId }, now));
  // Evidence is incomplete, not zero. Never award Ready or expose a gap yet.
  if (mastery === null || gap === null) return 'building';
  if (gap > 10) return 'gap-found';
  if (gap < -10) return 'underconfident';
  return mastery >= 0.8 ? 'ready' : 'building';
}
export function getReadiness(course, examId, now) {
  const exam = course.exams.find((entry) => entry.id === examId);
  const scope = activeConcepts(course).filter((concept) => exam?.scope.includes(concept.id));
  return { ready: scope.filter((concept) => getStatus(course, concept.id, now) === 'ready').length, total: scope.length };
}
export function getCalibration(course, conceptId, now) {
  const yourEstimate = getYourEstimate(course, conceptId, now);
  const synqEstimate = getSynqEstimate(course, { conceptId }, now);
  return {
    yourEstimate, synqEstimate, gap: getGap(yourEstimate, synqEstimate),
    status: getStatus(course, conceptId, now), basedOn: getEvidenceSummary(course, conceptId, now),
    message: synqEstimate === null ? en.study.noEstimate : null,
  };
}
export function getDaysLeft(date, now) {
  const current = new Date(now);
  return Math.round((Date.parse(`${date}T00:00:00Z`) - Date.UTC(current.getFullYear(), current.getMonth(), current.getDate())) / DAY);
}
export function getNextStep(course, now) {
  const unfinished = course.sessions.find((session) => !session.endedAt);
  if (unfinished) return { kind: 'resume', sessionId: unfinished.id, button: en.nextStep.resume, reason: 'unfinished-session' };
  const failed = course.sources.find((source) => source.status === 'failed');
  if (failed) return { kind: 'fix-source', sourceId: failed.id, button: en.nextStep.fix, reason: 'failed-source' };
  const exam = course.exams.filter((entry) => !entry.archived && getDaysLeft(entry.date, now) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const scope = activeConcepts(course).filter((concept) => !exam || exam.scope.includes(concept.id));
  const status = (concept) => getStatus(course, concept.id, now);
  const gapConcept = scope.filter((concept) => status(concept) === 'gap-found')
    .sort((a, b) => getCalibration(course, b.id, now).gap - getCalibration(course, a.id, now).gap)[0];
  if (gapConcept) return { kind: 'reteach', conceptIds: [gapConcept.id], examId: exam?.id, button: en.nextStep.reteach, reason: 'gap-in-scope' };
  const ordered = [];
  const visited = new Set();
  function visit(concept) {
    if (!concept || visited.has(concept.id)) return;
    visited.add(concept.id);
    for (const id of concept.requires) visit(activeConcepts(course).find((entry) => entry.id === id));
    if (!answers(course, concept.id, now).length) ordered.push(concept.id);
  }
  // Includes unresolved prerequisites of unmeasured scope concepts, even across
  // units or outside scope. Cycles cannot hang the recommendation.
  for (const concept of scope) if (!answers(course, concept.id, now).length) visit(concept);
  if (ordered.length) return { kind: 'measure', conceptIds: ordered.slice(0, 5), button: en.nextStep.start, reason: 'unmeasured-concepts' };
  const due = course.items.filter((item) => item.kind === 'card' && item.dueAt && Date.parse(item.dueAt) <= +new Date(now));
  if (due.length) return { kind: 'review', itemIds: due.map((item) => item.id), button: en.nextStep.start, reason: 'cards-due' };
  const building = scope.filter((concept) => status(concept) === 'building').sort((a, b) =>
    activeConcepts(course).filter((concept) => concept.requires.includes(b.id)).length
    - activeConcepts(course).filter((concept) => concept.requires.includes(a.id)).length)[0];
  if (building) return { kind: 'practice', conceptIds: [building.id], button: en.nextStep.practice, reason: 'building-prerequisite' };
  if (exam && getDaysLeft(exam.date, now) <= 3 && !course.sessions.some((session) => session.kind === 'exam-check' && session.examId === exam.id && session.endedAt)) {
    return { kind: 'exam-check', examId: exam.id, button: en.nextStep.start, reason: 'exam-close' };
  }
  if (scope.length && scope.every((concept) => status(concept) === 'ready')) return { kind: 'light-review', button: en.nextStep.start, reason: 'scope-ready' };
  // IA specifies no rule for an empty scope or solely Underconfident concepts.
  return null;
}
