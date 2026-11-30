// Dependency-free local browser verification via Chrome's DevTools protocol.
// Uses a disposable profile inside ignored node_modules; never your browser profile.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { matchRoutes } from 'react-router-dom';
import { screenRoutes, redirectRoutes, redirectTarget } from '../src/routes.js';
import { en } from '../src/copy/en.js';

const origin = process.env.SYNQ_CHECK_URL ?? 'http://127.0.0.1:5173';
assert.ok(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname));
const output = process.argv[2] ?? 'docs/phase-0-screenshots/checkpoint';
const chrome = spawn(process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
  `--user-data-dir=${resolve('node_modules/.cache/synq-browser')}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
let socket;
try {
  const endpoint = await new Promise((resolveEndpoint, reject) => {
    const timeout = setTimeout(() => reject(new Error('Chrome did not start')), 15000);
    chrome.on('error', reject);
    chrome.stderr.on('data', (data) => {
      const match = data.toString().match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) { clearTimeout(timeout); resolveEndpoint(match[1]); }
    });
  });
  socket = new WebSocket(endpoint);
  await new Promise((resolveOpen, reject) => { socket.onopen = resolveOpen; socket.onerror = reject; });
  let sequence = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) return;
    const request = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  };
  function send(method, params = {}, sessionId) {
    return new Promise((resolveCall, reject) => {
      const id = ++sequence;
      pending.set(id, { resolve: resolveCall, reject });
      socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const result = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Page.navigate', { url: origin });
  await evaluate(`new Promise(resolve => {
    const ready = () => { if (document.querySelector('h1')) resolve(); else requestAnimationFrame(ready); }; ready();
  })`);
  await evaluate('document.fonts.ready.then(() => true)');
  const samplePath = (path) => path === '*' ? '/not-a-route' : path
    .replace(':courseId', 'database-systems').replace(':conceptId', 'normalization')
    .replace(':sourceId', 'src-db-pdf').replace(':examId', 'database-systems-final')
    .replace(':sessionId', 's-db').replace(':deckId', 'deck-testing');
  async function navigate(path, heading, expectedPath = path) {
    await evaluate(`history.pushState({}, '', ${JSON.stringify(path)}); window.dispatchEvent(new PopStateEvent('popstate'));`);
    await evaluate(`new Promise((resolve, reject) => {
      let frames = 0;
      const ready = () => {
        if (document.querySelector('h1')?.textContent === ${JSON.stringify(heading)} && location.pathname === ${JSON.stringify(expectedPath)}) resolve();
        else if (++frames > 300) reject(new Error('Route did not settle: ' + location.pathname));
        else requestAnimationFrame(ready);
      }; ready();
    })`);
    assert.equal(await evaluate('document.querySelectorAll("h1").length'), 1);
    assert.equal(await evaluate('document.querySelector("main").textContent'), heading);
  }
  for (const route of screenRoutes) await navigate(samplePath(route.path), en.screens[route.screen]);
  for (const route of redirectRoutes) {
    const path = samplePath(route.path);
    const { params } = matchRoutes(redirectRoutes, path).at(-1);
    const target = redirectTarget(route.kind, params);
    const screen = matchRoutes(screenRoutes, target).at(-1).route.screen;
    await navigate(path, en.screens[screen], target);
  }
  await navigate('/library#p21', en.screens.sources, '/courses/database-systems/sources');
  assert.equal(await evaluate('location.hash'), '#p21');
  await navigate('/', en.screens.home);
  console.log(`Routes: ${screenRoutes.length} headings and ${redirectRoutes.length} redirects passed; citation hash preserved.`);
  const production = process.env.SYNQ_CHECK_PRODUCTION === '1';
  if (production) {
    assert.equal(await evaluate('typeof window.__SYNQ_DEV_FIXTURE__'), 'undefined');
    console.log('Production browser: no development fixture hook.');
  } else {
    await evaluate(`new Promise(resolve => {
      const ready = () => window.__SYNQ_DEV_FIXTURE__ ? resolve() : requestAnimationFrame(ready); ready();
    })`);
    for (const name of ['empty-course', 'exam-in-3-days', 'after-exam', 'source-failed']) {
      const result = await evaluate(`window.__SYNQ_DEV_FIXTURE__.load('${name}').then(state => {
        const course = state.courses.find(entry => entry.id === state.activeCourseId);
        const today = new Date();
        const days = course.exams.length ? Math.round((Date.parse(course.exams[0].date + 'T00:00:00Z') - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000) : null;
        return { concepts: course.concepts.length, days, failed: course.sources.some(source => source.status === 'failed') };
      })`);
      if (name === 'empty-course') assert.equal(result.concepts, 0);
      if (name === 'exam-in-3-days') assert.equal(result.days, 3);
      if (name === 'after-exam') assert.equal(result.days, -1);
      if (name === 'source-failed') assert.equal(result.failed, true);
    }
    console.log('Development browser: all four fixtures set the requested workspace state.');
  }
  for (const state of production ? ['reference'] : ['reference', 'empty-course']) {
    if (!production) await evaluate(`window.__SYNQ_DEV_FIXTURE__.load(${state === 'reference' ? 'null' : "'empty-course'"})`);
  for (const theme of ['dark', 'light']) {
    await evaluate(`document.documentElement.dataset.theme = '${theme}'`);
    for (const [width, height] of [[1440, 900], [375, 812]]) {
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
      const style = await evaluate(`({ background: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily, overflow: document.documentElement.scrollWidth > innerWidth })`);
      assert.equal(style.background, theme === 'dark' ? 'rgb(14, 19, 48)' : 'rgb(244, 245, 251)');
      assert.ok(style.font.includes('Plus Jakarta Sans'));
      assert.equal(style.overflow, false);
      const { data } = await call('Page.captureScreenshot', { format: 'png' });
      mkdirSync(output, { recursive: true });
      writeFileSync(resolve(output, `${state}-${theme}-${width}.png`), Buffer.from(data, 'base64'));
      console.log(`${state} ${theme} ${width}px: background ${style.background}; self-hosted UI font; no horizontal overflow`);
    }
  }
  }
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  assert.deepEqual(await evaluate(`['--motion-fast', '--motion-base', '--motion-reveal', '--motion-stagger'].map(token => getComputedStyle(document.documentElement).getPropertyValue(token).trim())`), ['0ms', '0ms', '0ms', '0ms']);
  console.log('Reduced motion: all four durations are 0ms.');
  await send('Browser.close');
} finally {
  socket?.close();
  chrome.kill();
}
