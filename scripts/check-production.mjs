import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'vite';

// Inspect Rollup's real production module graph, then compare those chunks with
// npm run build's on-disk output. A text search alone would miss renamed code.
const result = await build({ logLevel: 'silent', build: { write: false } });
const chunks = result.output.filter((output) => output.type === 'chunk');
const modules = chunks.flatMap((chunk) => Object.keys(chunk.modules));
assert.ok(modules.some((id) => id.replaceAll('\\', '/').endsWith('/src/state/workspace.jsx')));
assert.ok(!modules.some((id) => id.replaceAll('\\', '/').includes('/src/dev/')), 'Development module present in production graph');
for (const chunk of chunks) assert.equal(readFileSync(resolve('dist', chunk.fileName), 'utf8'), chunk.code, `Production chunk differs: ${chunk.fileName}`);
const forbidden = /SYNQ_DEV_FIXTURE_ONLY_0_6|__SYNQ_DEV_FIXTURE__|Unknown development fixture|exam-in-3-days|empty-course|source-failed/;
const assets = readdirSync('dist', { recursive: true }).filter((file) => /\.(?:js|css|html|map)$/.test(file));
for (const file of assets) assert.ok(!forbidden.test(readFileSync(resolve('dist', file), 'utf8')), `Development fixture signature in ${file}`);
console.log(`Production exclusion passed: ${modules.length} bundled modules, no src/dev modules; ${chunks.length} chunks match the production build; ${assets.length} assets contain no fixture signatures.`);
