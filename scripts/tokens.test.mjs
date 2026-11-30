import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const design = readFileSync(new URL('../DESIGN.md', import.meta.url), 'utf8').split('---')[1];
const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
test('every frontmatter colour is preserved exactly as a primitive token', () => {
  const colours = [...design.matchAll(/^  ([\w-]+): "(#[0-9A-Fa-f]{6})"/gm)];
  assert.equal(colours.length, 32);
  for (const [, name, value] of colours) assert.ok(css.includes(`--${name}: ${value};`), name);
});
test('dark is the default, light is opt-in, and reduced motion zeroes each duration', () => {
  assert.match(css, /:root\s*\{\s*color-scheme: dark/);
  assert.match(css, /\[data-theme="light"\]\s*\{\s*color-scheme: light/);
  for (const name of ['fast', 'base', 'reveal', 'stagger']) assert.equal(css.split(`--motion-${name}: 0ms;`).length - 1, 2);
});
test('spacing and radii match the new scale, fonts stay self-hosted', () => {
  for (const [index, value] of [4, 8, 12, 16, 24, 32, 48, 64, 96].entries()) assert.ok(css.includes(`--space-${index + 1}: ${value}px;`));
  for (const [name, value] of Object.entries({ stamp: 6, field: 14, tile: 20, panel: 28, pill: 999 })) assert.ok(css.includes(`--radius-${name}: ${value}px;`));
  const main = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
  assert.ok(main.includes('@fontsource/plus-jakarta-sans/800.css'));
  assert.ok(main.includes('@fontsource/jetbrains-mono/600.css'));
  assert.ok(main.includes('@fontsource/jetbrains-mono/700.css'));
});
