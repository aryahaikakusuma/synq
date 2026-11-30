import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { en } from '../src/copy/en.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = readdirSync(resolve(root, 'src'), { recursive: true }).filter((file) => /\.(js|jsx)$/.test(file));
let references = 0;
for (const file of files) {
  if (file.replaceAll('\\', '/') === 'copy/en.js') continue;
  const source = readFileSync(resolve(root, 'src', file), 'utf8');
  for (const match of source.matchAll(/\ben\.([A-Za-z]\w*)\.([A-Za-z]\w*)/g)) {
    const value = en[match[1]]?.[match[2]];
    assert.ok(typeof value === 'string' || typeof value === 'function', `${file}: missing ${match[0]}`);
    references++;
  }
}
assert.equal(en.meta.language, 'en');
assert.equal(en.store.minutesAgo(1), '1 minute ago');
assert.equal(en.store.minutesAgo(2), '2 minutes ago');
assert.equal(en.store.hoursAgo(1), '1 hour ago');
assert.equal(en.store.daysAgo(2), '2 days ago');
assert.equal(en.shared.sourceCount(1), '1 source');
assert.equal(en.shared.sourceCount(2), '2 sources');
assert.equal(en.shared.cardCount(1), '1 card');
assert.equal(en.shared.cardCount(0), '0 cards');
assert.equal(en.shared.noMatchingSessions('calculus'), 'No sessions match “calculus”.');
assert.equal(en.shared.noMatchingSessions(''), 'No matching sessions.');
assert.equal(en.shared.viewSource('Calculus', 'p. 13'), 'View source: Calculus, p. 13');
assert.equal(en.shared.stepCount(1, 4), '1/4');
assert.equal(en.activity.number(1.25), '1.25');
assert.equal(en.activity.number(-1.25), '−1.25');
assert.equal(en.activity.sliderValue('1.25', '2.5'), 'x = 1.25, slope 2.5');
assert.equal(en.activity.practicedCount(1, 2).join(''), '1 of 2 concepts practised');
assert.equal(en.activity.prerequisites(true, 'Derivatives'), 'Unlocks after practising: Derivatives');
assert.equal(en.pages.sourcesSelected(1), '1 source selected');
assert.equal(en.pages.usedInSessions(1), 'Used in 1 session');
assert.equal(en.pages.aimWithContext('Explain derivatives', 'Classmates'), 'Explain derivatives (Classmates)');
assert.equal(en.pages.aimWithContext('Explain derivatives', ''), 'Explain derivatives');
assert.equal(en.pages.cardRatings(1, 2, 3), '1 got it · 2 shaky · 3 unrated');

const copySource = readFileSync(resolve(root, 'src/copy/en.js'), 'utf8');
// AGENTS.md's complete interface ban list. Match words, not identifiers or
// harmless substrings such as "demonstrated". Templates are checked too.
export const banned = /\b(?:demo|prototype|static|synthetic|mock|simulated)\b|\bnot\s+live\b|\bnot\s+connected\s+yet\b|\bprepared\s+for\s+this\s+snapshot\b|\bcoming\s+soon\b/i;
export function copyViolations(source) {
  const violations = [];
  for (const match of source.matchAll(/[\u2013\u2014]/g)) {
    violations.push(`Line ${source.slice(0, match.index).split('\n').length}: forbidden dash`);
  }
  for (const match of source.matchAll(/(['"`])(?:\\.|(?!\1)[\s\S])*?\1/g)) {
    const raw = match[0].slice(1, -1)
      .replace(/\\u([0-9a-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
      .replace(/\\x([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    if (banned.test(raw) || /[\u2013\u2014]/.test(raw)) {
      violations.push(`Line ${source.slice(0, match.index).split('\n').length}: ${raw.slice(0, 160)}`);
    }
  }
  return violations;
}
assert.deepEqual(copyViolations(copySource), [], 'Forbidden interface copy in src/copy/en.js');
assert.equal(en.terms.path, 'Path');
assert.equal(en.terms.unit, 'Unit');
assert.equal(en.terms.keyIdea, 'Key idea');
assert.equal(en.terms.thinking, 'Your thinking');
assert.equal(en.terms.ask, 'Ask');
assert.equal(en.terms.cite, 'Cite');
assert.equal(en.terms.examChip('Final', 6), 'Final · 6 days');
for (const key of ['resume', 'fix', 'reteach', 'start', 'practice']) {
  assert.match(en.nextStep[key], /^[A-Z][a-z]+$/, `Next step button must be a verb: ${key}`);
}
console.log(`Copy checks passed: ${references} references across ${files.length - 1} source files; plural, interpolation and accessibility labels verified.`);
