import { afterEach, expect, it, vi } from 'vitest';
import { createReferenceWorkspace } from '../content/workspace.js';
import { loadFixture, installFixtureLoader } from './fixtures.js';

const today = new Date('2026-11-30T12:00:00');
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
it.each([
  ['empty-course', (course) => expect(course.concepts).toEqual([])],
  ['exam-in-3-days', (course) => expect(course.exams[0].date).toBe('2026-12-03')],
  ['after-exam', (course) => expect(course.exams[0].date).toBe('2026-11-29')],
  ['source-failed', (course) => expect(course.sources[0].status).toBe('failed')],
])('loads %s only in development and leaves the reference untouched', (name, check) => {
  vi.stubEnv('DEV', true);
  const workspace = createReferenceWorkspace(today);
  const before = structuredClone(workspace);
  check(loadFixture(workspace, name, today).courses[0]);
  expect(workspace).toEqual(before);
});
it('clears every child collection in an empty course, without deleting the other courses', () => {
  vi.stubEnv('DEV', true);
  const state = loadFixture(createReferenceWorkspace(today), 'empty-course', today);
  expect(state.courses).toHaveLength(3);
  for (const key of ['sources', 'units', 'concepts', 'items', 'exams', 'evidence', 'misconceptions', 'keyIdeas', 'sideQuestions', 'sessions']) expect(state.courses[0][key]).toEqual([]);
});
it('does nothing in production, including installing no console hook', () => {
  vi.stubEnv('DEV', false);
  vi.stubGlobal('window', {});
  const workspace = createReferenceWorkspace(today);
  expect(loadFixture(workspace, 'empty-course', today)).toBe(workspace);
  installFixtureLoader(() => { throw new Error('must not set state'); });
  expect(window.__SYNQ_DEV_FIXTURE__).toBeUndefined();
});
it('sets application state through the console loader and can restore the reference', async () => {
  vi.stubEnv('DEV', true);
  vi.stubGlobal('window', {});
  const setWorkspace = vi.fn();
  installFixtureLoader(setWorkspace, today);
  await window.__SYNQ_DEV_FIXTURE__.load('empty-course');
  expect(setWorkspace.mock.calls[0][0].courses[0].concepts).toEqual([]);
  await window.__SYNQ_DEV_FIXTURE__.load(null);
  expect(setWorkspace.mock.calls[1][0].courses[0].concepts).toHaveLength(4);
});
it('rejects unknown fixture names instead of silently selecting another state', () => {
  vi.stubEnv('DEV', true);
  expect(() => loadFixture(createReferenceWorkspace(today), 'typo', today)).toThrow('Unknown development fixture');
});
