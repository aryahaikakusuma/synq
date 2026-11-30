import { concepts, items, keyIdeas, sourceCatalog } from './catalog.js';
import { en } from '../copy/en.js';

// Generation boundary: every function returns detached, existing content.
// Missing content is null (single result) or [] (collection), never invented.
const copy = (value) => structuredClone(value);
export function getConcepts(courseId) {
  return copy(concepts.filter((concept) => concept.courseId === courseId));
}
export function getProbes(conceptId) {
  return copy(items.filter((item) => item.conceptId === conceptId && item.kind !== 'card'));
}
export function getExplanation(conceptId) {
  const concept = concepts.find((entry) => entry.id === conceptId);
  if (!concept?.citations.length) return null;
  const passages = concept.citations.map((citation) => ({
    text: sourceCatalog.find((source) => source.id === citation.sourceId).sections.find((section) => section.loc === citation.loc).text,
    citation, grounding: en.shared.fromSources,
  }));
  return copy({ conceptId, passages });
}
export function getCheck(conceptId, excludedItemIds = []) {
  return getProbes(conceptId).find((item) => !excludedItemIds.includes(item.id)) ?? null;
}
export function getRecovery(itemId) {
  const item = items.find((entry) => entry.id === itemId && entry.kind !== 'card');
  if (!item) return null;
  return copy({
    itemId, citation: item.citation,
    hints: (item.hints ?? []).map((text) => ({ text, citation: item.citation })),
    source: sourceCatalog.find((source) => source.id === item.citation.sourceId).sections.find((section) => section.loc === item.citation.loc),
    summary: { text: item.explain, citation: item.citation },
    similar: getCheck(item.conceptId, [item.id]),
  });
}
export function getProblems(conceptIds) {
  const ids = Array.isArray(conceptIds) ? conceptIds : [conceptIds];
  return copy(items.filter((item) => ids.includes(item.conceptId) && item.kind !== 'card'));
}
export function getKeyIdeas(conceptId) {
  return copy(keyIdeas.filter((idea) => idea.conceptId === conceptId));
}
export function answerSideQuestion({ conceptId, itemId, question, intent = 'explanation' }) {
  if (question) return null;
  const item = items.find((entry) => entry.id === itemId && entry.conceptId === conceptId);
  if (intent === 'hint' && item?.hints?.length) return copy({ text: item.hints[0], citation: item.citation });
  if (intent === 'explanation' && item?.explain) return copy({ text: item.explain, citation: item.citation });
  // An arbitrary question is not answered by pretending a canned passage fits.
  // The later provider can accept free-form questions behind this same boundary.
  return null;
}
