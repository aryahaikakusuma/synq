import assert from 'node:assert/strict';
import test from 'node:test';
import { copyViolations } from './check-copy.mjs';

for (const word of ['demo', 'prototype', 'static', 'synthetic', 'mock', 'simulated', 'not live', 'not connected yet', 'prepared for this snapshot', 'coming soon']) {
  test(`rejects banned interface text: ${word}`, () => {
    assert.ok(copyViolations(`label: '${word.toUpperCase()}'`).length);
    assert.ok(copyViolations('label: (name) => `' + word + ' ${name}`').length);
  });
}
test('rejects both literal and escaped prohibited dashes', () => {
  for (const dash of ['\u2013', '\u2014', '\\u2013', '\\u2014']) {
    assert.ok(copyViolations(`label: 'one${dash}two'`).length);
  }
});
test('rejects escaped banned words', () => {
  assert.ok(copyViolations("label: '\\u0064emo'").length);
});
test('allows product grounding and harmless substrings', () => {
  assert.deepEqual(copyViolations("label: 'From your sources. Extra explanation. Not backed by a source. Demonstrated understanding.'"), []);
});
