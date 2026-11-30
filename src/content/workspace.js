import { en } from '../copy/en.js';
import { concepts, courseDefinitions, items, keyIdeas, sourceCatalog, units } from './catalog.js';

export function dateFromToday(today, offset = 0) {
  const date = new Date(today);
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function createReferenceWorkspace(today = new Date()) {
  const timestamp = new Date(today).toISOString();
  const courses = courseDefinitions.map(({ id, name, sourceIds, examOffset }) => {
    const courseConcepts = concepts.filter((concept) => concept.courseId === id);
    const courseItems = items.filter((item) => item.courseId === id);
    const evidence = [];
    const record = (conceptId, data) => evidence.push({
      id: `${id}-e${evidence.length + 1}`, courseId: id, conceptId, sessionId: `measure-${id}`,
      independent: false, durationSec: 0, timestamp, ...data,
    });
    if (id === 'database-systems') {
      for (const concept of courseConcepts) {
        record(concept.id, { activity: 'estimate', estimate: concept.id === 'normalization' ? 85 : 90 });
        const questions = courseItems.filter((item) => item.conceptId === concept.id && item.kind !== 'card');
        // Reference history deliberately reuses the existing question bank. This
        // is not a claim of distinct questions or measured student performance.
        const count = concept.id === 'normalization' ? 20 : 3;
        for (let i = 0; i < count; i++) record(concept.id, {
          activity: 'answer', itemId: questions[i % questions.length].id,
          correct: concept.id !== 'normalization' || i < 11,
          confidence: 'sure', independent: true, durationSec: 30,
        });
      }
    }
    return {
      id, name, glyphSeed: id, createdAt: timestamp,
      sources: sourceCatalog.filter((source) => sourceIds.includes(source.id)),
      units: units.filter((unit) => unit.courseId === id), concepts: courseConcepts, items: courseItems,
      exams: [{ id: `${id}-final`, name: en.workspace.final, date: dateFromToday(today, examOffset), scope: courseConcepts.map((concept) => concept.id), initialEstimate: 85 }],
      evidence, misconceptions: [], keyIdeas: keyIdeas.filter((idea) => courseConcepts.some((concept) => concept.id === idea.conceptId)),
      sideQuestions: [],
      sessions: [
        { id: `teach-${id}`, kind: 'teach', conceptIds: courseConcepts.filter((concept) => concept.citations.length).map((concept) => concept.id), startedAt: timestamp, endedAt: timestamp, steps: [] },
        ...(evidence.length ? [{ id: `measure-${id}`, kind: 'measure', conceptIds: courseConcepts.map((concept) => concept.id), startedAt: timestamp, endedAt: timestamp, steps: [] }] : []),
      ],
    };
  });
  // Callers own their state; nested catalog objects must never be mutated.
  return structuredClone({ activeCourseId: 'database-systems', courses });
}
