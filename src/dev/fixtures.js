import { dateFromToday } from '../content/workspace.js';
import { en } from '../copy/en.js';

// A build sentinel checked against every emitted production JS/CSS/HTML asset.
export const FIXTURE_SENTINEL = 'SYNQ_DEV_FIXTURE_ONLY_0_6';

export function loadFixture(workspace, name, today) {
  if (!import.meta.env.DEV || !name) return workspace;
  const state = structuredClone(workspace);
  const course = state.courses.find((entry) => entry.id === state.activeCourseId);
  if (!course) throw new Error('Fixture requires an active course');
  switch (name) {
    case 'empty-course':
      for (const key of ['sources', 'units', 'concepts', 'items', 'exams', 'evidence', 'misconceptions', 'keyIdeas', 'sideQuestions', 'sessions']) course[key] = [];
      break;
    case 'exam-in-3-days':
      course.exams[0].date = dateFromToday(today, 3);
      break;
    case 'after-exam':
      course.exams[0].date = dateFromToday(today, -1);
      break;
    case 'source-failed':
      course.sources[0].status = 'failed';
      course.sources[0].error = en.content.SOURCES_src_scan_fail_error;
      course.sources[0].sections = [];
      break;
    default:
      throw new Error(`Unknown development fixture: ${name}`);
  }
  return state;
}

export function installFixtureLoader(setWorkspace, today = new Date()) {
  if (!import.meta.env.DEV) return;
  // Console-only hook for captures. No control, route or label is rendered.
  window.__SYNQ_DEV_FIXTURE__ = {
    marker: FIXTURE_SENTINEL,
    load: async (name) => {
      const { createReferenceWorkspace } = await import('../content/workspace.js');
      const state = loadFixture(createReferenceWorkspace(today), name, today);
      setWorkspace(state);
      return structuredClone(state);
    },
  };
}
