import assert from 'node:assert/strict';
import test from 'node:test';
import * as content from '../src/content/index.js';
import { createReferenceWorkspace } from '../src/content/workspace.js';
import { missingContent } from '../src/content/catalog.js';

const today = new Date('2026-11-30T12:00:00');
const workspace = createReferenceWorkspace(today);
test('reference workspace has three courses with relative dates and intact relations', () => {
  assert.deepEqual(workspace.courses.map((course) => course.name), ['Database Systems', 'Software Testing', 'Calculus']);
  assert.equal(workspace.courses[0].exams[0].date, '2026-12-06');
  assert.equal(createReferenceWorkspace(new Date('2027-01-30T12:00:00')).courses[0].exams[0].date, '2027-02-05');
  for (const course of workspace.courses) {
    for (const concept of course.concepts) {
      assert.ok(course.units.some((unit) => unit.id === concept.unitId));
      for (const required of concept.requires) assert.ok(course.concepts.some((entry) => entry.id === required));
    }
    for (const item of course.items) {
      assert.ok(course.concepts.some((concept) => concept.id === item.conceptId));
      assert.ok(['mcq', 'short-answer', 'order', 'explain-back', 'card'].includes(item.kind));
      const source = course.sources.find((entry) => entry.id === item.citation.sourceId);
      assert.ok(source?.sections.some((section) => section.loc === item.citation.loc));
    }
    for (const idea of course.keyIdeas) assert.ok(course.sessions.some((session) => session.id === idea.sessionId));
    for (const event of course.evidence) {
      assert.ok(course.sessions.some((session) => session.id === event.sessionId));
      if (event.itemId) assert.ok(course.items.some((item) => item.id === event.itemId && item.conceptId === event.conceptId));
    }
  }
});
test('all eight content boundaries reuse cited English material', () => {
  assert.equal(Object.keys(content).length, 8);
  assert.equal(content.getConcepts('database-systems').length, 4);
  const probe = content.getProbes('normalization')[0];
  assert.equal(probe.prompt, 'A contact row stores two email addresses together in one cell. Which 1NF rule needs attention?');
  assert.ok(content.getExplanation('normalization').passages[0].text.includes('atomic'));
  assert.notEqual(content.getCheck('normalization', [probe.id]).id, probe.id);
  assert.equal(content.getRecovery(probe.id).hints.length, 1);
  assert.equal(content.getProblems('normalization').length, 3);
  assert.equal(content.getKeyIdeas('normalization').length, 3);
  assert.equal(content.answerSideQuestion({ conceptId: 'normalization', itemId: probe.id, intent: 'hint' }).text, probe.hints[0]);
});
test('missing content and unsupported questions do not produce invented replies', () => {
  assert.ok(missingContent.some((entry) => entry.conceptId === 'c-write'));
  assert.ok(missingContent.some((entry) => entry.conceptId === 'd-opt'));
  assert.deepEqual(content.getProbes('d-opt'), []);
  assert.equal(content.getExplanation('c-write'), null);
  assert.equal(content.getCheck('c-write'), null);
  assert.equal(content.getRecovery('missing'), null);
  assert.deepEqual(content.getProblems('c-write'), []);
  assert.deepEqual(content.getKeyIdeas('c-write'), []);
  assert.equal(content.answerSideQuestion({ conceptId: 'normalization', intent: 'arbitrary question' }), null);
  assert.equal(content.answerSideQuestion({ conceptId: 'normalization', itemId: 'normalization-atomic', question: 'An unrelated question' }), null);
});
test('callers cannot mutate the content catalog or another workspace', () => {
  const first = content.getProbes('normalization');
  first[0].options[0].text = 'changed';
  assert.notEqual(content.getProbes('normalization')[0].options[0].text, 'changed');
  workspace.courses[0].concepts[0].name = 'changed';
  assert.notEqual(createReferenceWorkspace(today).courses[0].concepts[0].name, 'changed');
});
