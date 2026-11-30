import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { matchRoutes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { Screen } from './App.jsx';
import { screenRoutes, redirectRoutes, redirectTarget } from './routes.js';
import { en } from './copy/en.js';

const routes = [...screenRoutes, ...redirectRoutes];
for (const { path, screen } of screenRoutes) {
  it(`resolves ${path} to only the ${screen} heading`, () => {
    const url = path === '*' ? '/not-a-route' : path.replace(/:courseId/g, 'database-systems').replace(/:conceptId/g, 'normalization').replace(/:sourceId/g, 'src-db-pdf').replace(/:examId/g, 'final').replace(/:sessionId/g, 'measure');
    expect(matchRoutes(routes, url).at(-1).route.screen).toBe(screen);
    expect(renderToStaticMarkup(<Screen name={screen} />)).toBe(`<main><h1>${en.screens[screen]}</h1></main>`);
  });
}
it.each([
  ['/courses/database-systems', '/courses/database-systems/path'],
  ['/home', '/'], ['/learn/new', '/courses/new'], ['/practice/new', '/courses/database-systems/path'],
  ['/library', '/courses/database-systems/sources'], ['/flashcards', '/courses/database-systems/cards'],
  ['/flashcards/deck-testing', '/courses/software-testing/cards'],
  ['/sessions/s-db', '/courses/database-systems/sessions/s-db'],
  ['/sessions/s-testcase', '/courses/software-testing/sessions/s-testcase'],
  ['/sessions/s-derivative', '/courses/calculus/sessions/s-derivative'],
  ['/sessions/s-db/plan', '/courses/database-systems/path'],
  ['/sessions/s-db/sources', '/courses/database-systems/sources'],
  ['/sessions/s-db/sources/src-db-pdf', '/courses/database-systems/sources/src-db-pdf'],
])('redirects %s to %s', (path, expected) => {
  const match = matchRoutes(routes, path).at(-1);
  expect(redirectTarget(match.route.kind, match.params)).toBe(expected);
  expect(matchRoutes(routes, expected).at(-1).route.screen).toBeTruthy();
});
it('escapes route parameters rather than creating external redirects', () => {
  expect(redirectTarget('course', { courseId: '//evil.test' })).toBe('/courses/%2F%2Fevil.test/path');
});
