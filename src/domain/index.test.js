import { describe, expect, it } from 'vitest';
import * as domain from './index.js';
import { createReferenceWorkspace } from '../content/workspace.js';
import { en } from '../copy/en.js';

const now = new Date('2026-11-30T12:00:00Z');
function courseWith(results = [true, true, false], estimate = 70) {
  return {
    id: 'c', concepts: [{ id: 'a', requires: [], weight: 1 }], sources: [],
    exams: [{ id: 'exam', date: '2026-12-06', scope: ['a'], initialEstimate: 85 }],
    sessions: [{ id: 's', kind: 'measure', endedAt: now.toISOString() }],
    items: [{ id: 'q', conceptId: 'a', level: 'remember', kind: 'mcq' }],
    evidence: [
      { courseId: 'c', conceptId: 'a', activity: 'estimate', estimate, timestamp: now.toISOString() },
      ...results.map((correct, i) => ({ id: `e${i}`, courseId: 'c', conceptId: 'a', sessionId: 's', itemId: 'q', activity: 'answer', independent: true, correct, confidence: 'sure', durationSec: 30, timestamp: now.toISOString() })),
    ],
  };
}
function addConcept(course, id, results, estimate = 90, requires = []) {
  const other = courseWith(results, estimate);
  course.concepts.push({ id, requires, weight: 1 });
  course.items.push({ ...other.items[0], id: `q-${id}`, conceptId: id });
  course.evidence.push(...other.evidence.map((event) => ({ ...event, conceptId: id, itemId: event.itemId ? `q-${id}` : undefined })));
  course.exams[0].scope.push(id);
}

describe('Product Document section 4.3', () => {
  it('computes weighted correctness, not confidence or duration', () => {
    const course = courseWith();
    course.items.push({ id: 'apply', conceptId: 'a', level: 'apply', kind: 'mcq' });
    course.evidence[3].itemId = 'apply';
    expect(domain.getMastery(course, 'a', now)).toBe(0.5);
    course.evidence[3].durationSec = 999;
    expect(domain.getMastery(course, 'a', now)).toBe(0.5);
  });
  it('uses understand weight 1.5', () => {
    const course = courseWith();
    course.items.push({ id: 'u', conceptId: 'a', level: 'understand', kind: 'mcq' });
    course.evidence[3].itemId = 'u';
    expect(domain.getMastery(course, 'a', now)).toBeCloseTo(2 / 3.5);
  });
  it('uses the 14-day half-life, preserving relative recency', () => {
    const course = courseWith();
    course.evidence[1].timestamp = '2026-11-16T12:00:00Z';
    course.evidence[2].timestamp = '2026-11-16T12:00:00Z';
    expect(domain.getMastery(course, 'a', now)).toBe(0.5);
    expect(domain.getMastery(course, 'a', new Date('2126-11-30'))).toBe(0.5);
  });
  it('ignores help, non-answer events, foreign courses, future and reported items', () => {
    const course = courseWith();
    const base = course.evidence[1];
    for (const change of [{ independent: false }, { activity: 'ask' }, { activity: 'card' }, { courseId: 'other' }, { itemId: 'missing' }, { timestamp: '2027-01-01' }, { timestamp: 'bad' }, { correct: 1 }]) {
      course.evidence.push({ ...base, correct: false, ...change });
    }
    expect(domain.getMastery(course, 'a', now)).toBeCloseTo(2 / 3);
    course.items[0].reported = true;
    expect(domain.getMastery(course, 'a', now)).toBeNull();
  });
  it('rejects guided answers even if an independent flag is incorrectly set', () => {
    const course = courseWith();
    course.sessions[0].kind = 'practice';
    expect(domain.getMastery(course, 'a', now)).toBeNull();
  });
  it.each([0, 1, 2])('hides all estimate numbers with %i independent answers', (count) => {
    const course = courseWith(Array(count).fill(true));
    expect(domain.getMastery(course, 'a', now)).toBeNull();
    expect(domain.getSynqEstimate(course, { conceptId: 'a' }, now)).toBeNull();
    expect(domain.getSynqEstimate(course, { examId: 'exam' }, now)).toBeNull();
    expect(domain.getCalibration(course, 'a', now).message).toBe('Not enough evidence yet');
    expect(domain.getCalibration(course, 'a', now).gap).toBeNull();
  });
  it('does not confuse all-wrong evidence with missing evidence', () => {
    expect(domain.getMastery(courseWith([false, false, false], 0), 'a', now)).toBe(0);
    expect(domain.getSynqEstimate(courseWith([false, false, false], 0), { conceptId: 'a' }, now)).toBe(0);
  });
  it('requires the student estimate first, including for the exam', () => {
    const course = courseWith();
    course.evidence.shift();
    delete course.exams[0].initialEstimate;
    expect(domain.getSynqEstimate(course, { conceptId: 'a' }, now)).toBeNull();
    expect(domain.getSynqEstimate(course, { examId: 'exam' }, now)).toBeNull();
  });
  it('takes the latest estimate by timestamp, without mutating log order', () => {
    const course = courseWith();
    course.evidence.push({ ...course.evidence[0], estimate: 20, timestamp: '2026-11-01' });
    expect(domain.getYourEstimate(course, 'a', now)).toBe(70);
    course.evidence.push({ ...course.evidence[0], estimate: 0 });
    expect(domain.getYourEstimate(course, 'a', now)).toBe(0);
  });
  it('normalizes exam weights and excludes unanswered and removed concepts', () => {
    const course = courseWith([true, true, true], 90);
    addConcept(course, 'b', [false, false, false], 10);
    addConcept(course, 'unmeasured', []);
    course.concepts[1].weight = 3;
    expect(domain.getSynqEstimate(course, { examId: 'exam' }, now)).toBe(25);
    course.concepts[1].removed = true;
    expect(domain.getSynqEstimate(course, { examId: 'exam' }, now)).toBe(100);
  });
  it('uses equal weights when absent and counts evidence for the exam target', () => {
    const course = courseWith([true], 90);
    addConcept(course, 'b', [false, false], 0);
    delete course.concepts[0].weight;
    expect(domain.getSynqEstimate(course, { examId: 'exam' }, now)).toBe(50);
  });
  it('computes signed concept and post-exam gaps', () => {
    expect(domain.getGap(85, 55)).toBe(30);
    expect(domain.getGap(40, 70)).toBe(-30);
    expect(domain.getGap(0, 0)).toBe(0);
    expect(domain.getGap(null, 0)).toBeNull();
    expect(domain.getPostExamGap({ initialEstimate: 85, finalEstimate: 70, actualScore: 80 })).toBe(-10);
    expect(domain.getPostExamGap({ initialEstimate: 85 })).toBeNull();
  });
  it('requires an explicit confidence mapping rather than inventing one', () => {
    const course = courseWith();
    expect(domain.getConfidenceGap(course, 'a', now)).toBeNull();
    expect(domain.getConfidenceGap(course, 'a', now, {})).toBeNull();
    expect(domain.getConfidenceGap(course, 'a', now, { sure: 100 })).toBeCloseTo(100 / 3);
  });
  it('returns evidence reasons with counts, difficulty, duration and recency', () => {
    expect(domain.getEvidenceSummary(courseWith(), 'a', now)).toEqual({ count: 3, applyCount: 0, durationSec: 90, lastAnsweredAt: now.toISOString() });
  });
  it('reference Normalization is Your 85, SYNQ 55, +30, Gap found', () => {
    const course = createReferenceWorkspace(now).courses[0];
    const result = domain.getCalibration(course, 'normalization', now);
    expect(result.yourEstimate).toBe(85);
    expect(result.synqEstimate).toBeCloseTo(55, 10);
    expect(result.gap).toBeCloseTo(30, 10);
    expect(result.status).toBe('gap-found');
    expect(`Your ${en.activity.number(result.yourEstimate)} · SYNQ ${en.activity.number(result.synqEstimate)} · ${en.study.points(Number(en.activity.number(result.gap)))} · ${en.workspace.gapFound}`)
      .toBe('Your 85 · SYNQ 55 · +30 · Gap found');
    expect(result.message).toBeNull();
    expect(domain.getNextStep(course, now).conceptIds).toEqual(['normalization']);
  });
});

describe('statuses and readiness', () => {
  it.each([
    [[], 90, 'not-measured'], [[true], 90, 'building'],
    [[true, true, false], 85, 'gap-found'], [[true, true, false], 50, 'underconfident'],
    [[true, true, false], 70, 'building'], [[true, true, true], 90, 'ready'],
    [[true, true, true, true, false], 90, 'ready'],
    [[true, true, true, true, false], 70, 'ready'],
  ])('derives %s / %s as %s', (results, estimate, expected) => {
    expect(domain.getStatus(courseWith(results, estimate), 'a', now)).toBe(expected);
  });
  it('locks unmet prerequisites and terminates cycles', () => {
    const course = courseWith([], 90);
    addConcept(course, 'b', [], 90, ['a']);
    expect(domain.getStatus(course, 'b', now)).toBe('locked');
    course.concepts[0].requires = ['b'];
    expect(domain.getStatus(course, 'a', now)).toBe('locked');
    expect(domain.getStatus(course, 'missing', now)).toBe('locked');
  });
  it('counts Ready concepts in scope, never a cumulative score', () => {
    const course = courseWith([true, true, true], 90);
    addConcept(course, 'b', []);
    expect(domain.getReadiness(course, 'exam', now)).toEqual({ ready: 1, total: 2 });
    expect(domain.getReadiness(course, 'missing', now)).toEqual({ ready: 0, total: 0 });
  });
});

describe('Next step first-match ordering', () => {
  it('unfinished sessions win over failed sources and gaps', () => {
    const course = courseWith();
    course.sessions.push({ id: 'resume', kind: 'teach' });
    course.sources.push({ id: 'failed', status: 'failed' });
    expect(domain.getNextStep(course, now).kind).toBe('resume');
  });
  it('failed sources win over gaps', () => {
    const course = courseWith([false, false, false], 85);
    course.sources.push({ id: 'failed', status: 'failed' });
    expect(domain.getNextStep(course, now).kind).toBe('fix-source');
    expect(domain.getNextStep(course, now).button).toBe('Fix');
  });
  it('gaps win over unmeasured concepts and imminent exams', () => {
    const course = courseWith([false, false, false], 85);
    addConcept(course, 'b', []);
    course.exams[0].date = '2026-12-01';
    expect(domain.getNextStep(course, now).kind).toBe('reteach');
  });
  it('measures at most five in prerequisite order, without mutations', () => {
    const course = courseWith([]);
    for (let i = 0; i < 7; i++) addConcept(course, `c${i}`, [], 90, [i === 0 ? 'a' : `c${i - 1}`]);
    course.concepts.reverse();
    const before = structuredClone(course);
    expect(domain.getNextStep(course, now).conceptIds).toEqual(['a', 'c0', 'c1', 'c2', 'c3']);
    expect(course).toEqual(before);
  });
  it('due cards win over Building', () => {
    const course = courseWith();
    course.items.push({ id: 'card', kind: 'card', dueAt: '2026-11-30' });
    expect(domain.getNextStep(course, now).kind).toBe('review');
  });
  it('practices the Building concept with most dependents', () => {
    const course = courseWith();
    addConcept(course, 'b', [true, true, false], 70);
    addConcept(course, 'child', [true, true, true], 90, ['b']);
    expect(domain.getNextStep(course, now).conceptIds).toEqual(['b']);
  });
  it('starts an exam check only for the nearest upcoming exam without a completed check', () => {
    const course = courseWith([true, true, true], 90);
    course.exams[0].date = '2026-12-03';
    expect(domain.getNextStep(course, now).kind).toBe('exam-check');
    course.sessions.push({ id: 'check', kind: 'exam-check', examId: 'exam', endedAt: now.toISOString() });
    expect(domain.getNextStep(course, now).kind).toBe('light-review');
    course.exams[0].date = '2026-11-29';
    expect(domain.getNextStep(course, now).kind).toBe('light-review');
  });
  it('returns null for empty scope or an unspecified underconfident-only case', () => {
    const course = courseWith();
    course.concepts = [];
    expect(domain.getNextStep(course, now)).toBeNull();
    expect(domain.getNextStep(courseWith([true, true, true], 50), now)).toBeNull();
  });
  it('supports no exam and calendar-day arithmetic', () => {
    const course = courseWith([true, true, true], 90);
    course.exams = [];
    expect(domain.getNextStep(course, now).kind).toBe('light-review');
    expect(domain.getDaysLeft('2026-12-06', now)).toBe(6);
    expect(domain.getDaysLeft('2026-11-30', now)).toBe(0);
    expect(domain.getDaysLeft('2026-11-29', now)).toBe(-1);
  });
});
