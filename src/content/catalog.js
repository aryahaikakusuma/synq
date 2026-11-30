import { SOURCES, LESSONS, PRACTICE, DECKS } from '../data/content.js';
import { en } from '../copy/en.js';

// Reuse the existing structure and its archived English translations. No text
// is generated here. IDs, answer keys and empty strings retain their original values.
function translate(value, path) {
  if (typeof value === 'string') return en.content[path.replaceAll('-', '_')] ?? value;
  if (Array.isArray(value)) return value.map((entry, i) => translate(entry, `${path}_${i}`));
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [key, translate(entry, `${path}_${key}`)]),
  );
  return value;
}
const sources = translate(SOURCES, 'SOURCES');
const lessons = translate(LESSONS, 'LESSONS');
const practice = translate(PRACTICE, 'PRACTICE');
const decks = translate(DECKS, 'DECKS');
const cite = ({ sourceId, key }) => ({ sourceId, loc: sources[sourceId].sections[key].loc });
const groups = [
  { id: 'normal-forms', courseId: 'database-systems', name: en.content.DECKS_deck_db_title, sourceId: 'src-db-pdf', template: practice.db },
  { id: 'test-cases', courseId: 'software-testing', name: en.store.testcaseTitle, sourceId: 'src-st-slides', template: lessons.testcase },
  { id: 'black-box', courseId: 'software-testing', name: en.content.SOURCES_src_st_notes_sections_s2_heading, sourceId: 'src-st-notes', template: lessons.blackbox },
  { id: 'derivatives', courseId: 'calculus', name: en.content.DECKS_deck_calc_title, sourceId: 'src-calc-yt', template: lessons.derivative },
];

export const units = groups.map((group, order) => ({
  id: group.id, courseId: group.courseId, name: group.name, order, sourceRef: group.sourceId,
}));
export const concepts = groups.flatMap(({ id: unitId, courseId, template }) => template.concepts.map((concept) => ({
  id: concept.id, courseId, unitId, name: concept.label, summary: concept.desc,
  requires: concept.requires ?? [], weight: 1, glyphSeed: concept.id,
  citations: template.steps.filter((step) => step.concept === concept.id && step.explainCite).map((step) => cite(step.explainCite)),
})));
concepts.push({
  id: 'normalization', courseId: 'database-systems', unitId: 'normal-forms', name: en.workspace.normalization,
  summary: en.workspace.normalizationSummary, requires: ['n-3nf'], weight: 1, glyphSeed: 'normalization',
  citations: ['p21', 'p24', 'p27'].map((key) => cite({ sourceId: 'src-db-pdf', key })),
});
// Purpose is introduced in the existing source, although it has no own item.
concepts.find((concept) => concept.id === 'c-purpose').citations = [cite({ sourceId: 'src-st-slides', key: 'p4' })];

export const items = groups.flatMap(({ courseId, template }) => template.steps.filter((step) => step.type !== 'flashcards').map((step) => ({
  ...step, id: step.id, courseId, conceptId: step.concept,
  kind: step.type === 'select-part' ? 'mcq' : step.type === 'slider' ? 'short-answer' : step.type,
  level: step.type === 'order' || step.code || step.artifact ? 'apply' : 'understand',
  citation: cite(step.explainCite), createdBy: 'ai',
})));
const cardConcepts = {
  'deck-db': ['n-1nf', 'n-2nf', 'n-3nf'],
  'deck-testing': ['c-pre', 'c-data', 'c-expected', 'b-def', 'b-bva'],
  'deck-calc': ['d-slope', 'd-power', 'd-zero'],
};
for (const [deckId, ids] of Object.entries(cardConcepts)) {
  decks[deckId].cards.forEach((card, i) => items.push({
    ...card, conceptId: ids[i], courseId: concepts.find((concept) => concept.id === ids[i]).courseId,
    kind: 'card', level: 'remember', citation: cite(card.cite), createdBy: 'ai',
  }));
}
// These three equivalent items were already in the explicitly approved copy port.
for (const [suffix, prompt, answer, distractor, other, hint, key] of [
  ['atomic', 'similarAtomic', 'atomicAnswer', 'atomicDistractor', 'atomicOther', 'similarAtomicHint', 'p21'],
  ['partial', 'similarPartial', 'partialAnswer', 'partialDistractor', 'partialOther', 'similarPartialHint', 'p24'],
  ['transitive', 'similarTransitive', 'transitiveAnswer', 'transitiveDistractor', 'transitiveOther', 'similarTransitiveHint', 'p27'],
]) {
  items.push({
    id: `normalization-${suffix}`, courseId: 'database-systems', conceptId: 'normalization', kind: 'mcq',
    level: 'apply', createdBy: 'ai', prompt: en.workspace[prompt], correct: 'a',
    options: [answer, distractor, other].map((name, index) => ({ id: ['a', 'b', 'c'][index], text: en.workspace[name] })),
    hints: [en.workspace[hint]], explain: sources['src-db-pdf'].sections[key].excerpt,
    citation: cite({ sourceId: 'src-db-pdf', key }),
  });
}

export const courseDefinitions = [
  { id: 'database-systems', name: en.workspace.db, sourceIds: ['src-db-pdf'], examOffset: 6 },
  { id: 'software-testing', name: en.workspace.testing, sourceIds: ['src-st-slides', 'src-st-notes'], examOffset: 12 },
  { id: 'calculus', name: en.workspace.calculus, sourceIds: ['src-calc-yt', 'src-calc-pdf'], examOffset: 9 },
];
export const sourceCatalog = Object.values(sources).filter((source) => courseDefinitions.some((course) => course.sourceIds.includes(source.id))).map((source) => ({
  id: source.id, title: source.title, type: source.type === 'youtube' ? 'video' : source.type === 'note' ? 'notes' : source.type,
  status: source.status,
  sections: Object.values(source.sections).map((section) => ({ loc: section.loc, heading: section.heading, text: [section.before, section.excerpt, section.after].join('\n'), excerpt: section.excerpt })),
}));

// Key ideas reuse only existing source excerpts, never inferred claims. They are
// attached to reference Teach sessions by createReferenceWorkspace.
export const keyIdeas = concepts.flatMap((concept) => concept.citations.map((citation, index) => ({
  id: `idea-${concept.id}-${index}`, conceptId: concept.id,
  text: sourceCatalog.find((source) => source.id === citation.sourceId).sections.find((section) => section.loc === citation.loc).excerpt,
  premises: [], sessionId: `teach-${concept.courseId}`, citations: [citation],
})));

export const missingContent = [
  { conceptId: 'c-write', name: en.content.LESSONS_testcase_concepts_5_label, missing: ['source passage', 'probes', 'explanation', 'check', 'recovery', 'problems', 'key ideas'] },
  { conceptId: 'd-opt', name: en.content.LESSONS_derivative_concepts_3_label, missing: ['worked teaching content', 'probes', 'check', 'recovery', 'problems', 'key ideas'] },
  { conceptId: 'c-purpose', name: en.content.LESSONS_testcase_concepts_0_label, missing: ['probes', 'check', 'recovery', 'problems'] },
];
