import { test } from 'node:test';
import assert from 'node:assert/strict';

// The WebGL capability probe only touches `document.createElement('canvas')`
// at call time, so we can stub `document` and exercise it without a browser.
function stubCanvas(contexts) {
  const ctxMap = contexts;
  globalThis.document = {
    createElement: () => ({
      getContext: (name) => ctxMap[name] ?? null,
    }),
  };
}

// Load the module lazily so the stub is in place before any call (the probe
// reads `document` at call time, not import time).
const { detectWebGL, webglSupported } = await import('../src/game/world.ts');

test('detectWebGL: returns webgl2 when a webgl2 context is available', () => {
  stubCanvas({ webgl2: {} });
  assert.equal(detectWebGL(), 'webgl2');
  assert.equal(webglSupported(), true);
});

test('detectWebGL: returns webgl1 when only webgl1 is available', () => {
  stubCanvas({ webgl: {} });
  assert.equal(detectWebGL(), 'webgl1');
  // three.js r150+ needs WebGL2, so a WebGL1-only browser must NOT pass.
  assert.equal(webglSupported(), false);
});

test('detectWebGL: returns webgl1 for experimental-webgl fallback', () => {
  stubCanvas({ 'experimental-webgl': {} });
  assert.equal(detectWebGL(), 'webgl1');
  assert.equal(webglSupported(), false);
});

test('detectWebGL: returns none when no WebGL context exists', () => {
  stubCanvas({});
  assert.equal(detectWebGL(), 'none');
  assert.equal(webglSupported(), false);
});

test('detectWebGL: webgl2 takes priority over webgl1', () => {
  stubCanvas({ webgl2: {}, webgl: {} });
  assert.equal(detectWebGL(), 'webgl2');
  assert.equal(webglSupported(), true);
});

test('detectWebGL: returns none when createElement throws', () => {
  globalThis.document = {
    createElement: () => {
      throw new Error('boom');
    },
  };
  assert.equal(detectWebGL(), 'none');
  assert.equal(webglSupported(), false);
});
