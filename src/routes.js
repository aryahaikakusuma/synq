// IA section 5. The manifest is shared by the router and route-contract tests.
export const screenRoutes = [
  { path: '/welcome', screen: 'landing' },
  { path: '/', screen: 'home' },
  { path: '/courses', screen: 'courses' },
  { path: '/courses/new', screen: 'setup' },
  { path: '/courses/:courseId/path', screen: 'path' },
  { path: '/courses/:courseId/path/:conceptId', screen: 'concept' },
  { path: '/courses/:courseId/calibration', screen: 'calibration' },
  { path: '/courses/:courseId/sources', screen: 'sources' },
  { path: '/courses/:courseId/sources/:sourceId', screen: 'source' },
  { path: '/courses/:courseId/cards', screen: 'cards' },
  { path: '/courses/:courseId/history', screen: 'history' },
  { path: '/courses/:courseId/exams/:examId', screen: 'exam' },
  { path: '/courses/:courseId/sessions/:sessionId', screen: 'session' },
  { path: '/courses/:courseId/sessions/:sessionId/summary', screen: 'summary' },
  { path: '/settings', screen: 'settings' },
  { path: '/help', screen: 'help' },
  { path: '*', screen: 'notFound' },
];
export const redirectRoutes = [
  { path: '/courses/:courseId', kind: 'course' },
  { path: '/home', kind: 'home' },
  { path: '/learn/new', kind: 'setup' },
  { path: '/practice/new', kind: 'practice' },
  { path: '/sessions/:sessionId', kind: 'session' },
  { path: '/sessions/:sessionId/plan', kind: 'plan' },
  { path: '/sessions/:sessionId/sources', kind: 'sources' },
  { path: '/sessions/:sessionId/sources/:sourceId', kind: 'source' },
  { path: '/library', kind: 'library' },
  { path: '/flashcards', kind: 'cards' },
  { path: '/flashcards/:deckId', kind: 'cards' },
];
const oldCourses = {
  's-testcase': 'software-testing', 's-blackbox': 'software-testing',
  's-derivative': 'calculus', 's-db': 'database-systems',
  'deck-testing': 'software-testing', 'deck-calc': 'calculus', 'deck-db': 'database-systems',
};
export function redirectTarget(kind, params = {}) {
  const course = encodeURIComponent(params.courseId ?? oldCourses[params.sessionId ?? params.deckId] ?? 'database-systems');
  const base = `/courses/${course}`;
  switch (kind) {
    case 'home': return '/';
    case 'setup': return '/courses/new';
    case 'session': return `${base}/sessions/${encodeURIComponent(params.sessionId)}`;
    case 'source': return `${base}/sources/${encodeURIComponent(params.sourceId)}`;
    case 'sources':
    case 'library': return `${base}/sources`;
    case 'cards': return `${base}/cards`;
    default: return `${base}/path`;
  }
}
