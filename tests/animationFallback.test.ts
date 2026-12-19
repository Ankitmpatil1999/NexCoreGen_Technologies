import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_3D_DPR,
  MIN_3D_VIEWPORT_WIDTH,
  detectBrowserWebGLEnvironment,
  shouldEnable3D,
} from '../src/lib/webglSupport.ts';

test('disables 3D immediately when prefers-reduced-motion is enabled', () => {
  const decision = shouldEnable3D({
    prefersReducedMotion: true,
    viewportWidth: 1440,
    devicePixelRatio: 2,
    hasWebGL: true,
    hardwareConcurrency: 8,
  });

  assert.equal(decision.enabled, false);
  assert.equal(decision.reason, 'reduced-motion');
});

test('disables 3D on mobile and tablet viewports below desktop threshold', () => {
  const mobileDecision = shouldEnable3D({
    prefersReducedMotion: false,
    viewportWidth: 390,
    devicePixelRatio: 3,
    hasWebGL: true,
    hardwareConcurrency: 8,
  });

  const tabletDecision = shouldEnable3D({
    prefersReducedMotion: false,
    viewportWidth: MIN_3D_VIEWPORT_WIDTH - 1,
    devicePixelRatio: 2,
    hasWebGL: true,
    hardwareConcurrency: 8,
  });

  assert.equal(mobileDecision.enabled, false);
  assert.equal(mobileDecision.reason, 'small-viewport');
  assert.equal(tabletDecision.enabled, false);
  assert.equal(tabletDecision.reason, 'small-viewport');
});

test('disables 3D on low-concurrency hardware', () => {
  const decision = shouldEnable3D({
    prefersReducedMotion: false,
    viewportWidth: 1280,
    devicePixelRatio: 1,
    hasWebGL: true,
    hardwareConcurrency: 2,
  });

  assert.equal(decision.enabled, false);
  assert.equal(decision.reason, 'low-concurrency');
});

test('disables 3D gracefully when WebGL context is unavailable', () => {
  const decision = shouldEnable3D({
    prefersReducedMotion: false,
    viewportWidth: 1440,
    devicePixelRatio: 2,
    hasWebGL: false,
    hardwareConcurrency: 8,
  });

  assert.equal(decision.enabled, false);
  assert.equal(decision.reason, 'no-webgl');
});

test('enables 3D on capable desktop and caps devicePixelRatio', () => {
  const decision = shouldEnable3D({
    prefersReducedMotion: false,
    viewportWidth: 1440,
    devicePixelRatio: 3,
    hasWebGL: true,
    hardwareConcurrency: 8,
  });

  assert.equal(decision.enabled, true);
  assert.equal(decision.reason, 'supported');
  assert.equal(decision.dpr, MAX_3D_DPR);
});

test('detectBrowserWebGLEnvironment safely falls back in non-browser runtimes', () => {
  const env = detectBrowserWebGLEnvironment();
  assert.equal(env.hasWebGL, false);
  assert.equal(env.prefersReducedMotion, true);
  assert.equal(shouldEnable3D(env).enabled, false);
});
