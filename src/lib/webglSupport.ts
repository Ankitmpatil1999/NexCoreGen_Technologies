/**
 * Pure WebGL capability & adaptive 3D eligibility helper.
 * Kept free of Three.js imports so it stays tiny in the initial bundle
 * and can be unit-tested cleanly in Node.
 */

export const MIN_3D_VIEWPORT_WIDTH = 980;
export const MAX_3D_DPR = 1.75;

export interface WebGLEnvironment {
  prefersReducedMotion: boolean;
  viewportWidth: number;
  devicePixelRatio: number;
  hasWebGL: boolean;
  hardwareConcurrency?: number;
}

export type ThreeDDecisionReason =
  | 'supported'
  | 'reduced-motion'
  | 'small-viewport'
  | 'low-concurrency'
  | 'no-webgl';

export interface ThreeDDecision {
  enabled: boolean;
  reason: ThreeDDecisionReason;
  dpr: number;
}

export function shouldEnable3D(env: WebGLEnvironment): ThreeDDecision {
  if (env.prefersReducedMotion) {
    return { enabled: false, reason: 'reduced-motion', dpr: 1 };
  }

  if (env.viewportWidth < MIN_3D_VIEWPORT_WIDTH) {
    return { enabled: false, reason: 'small-viewport', dpr: 1 };
  }

  if (typeof env.hardwareConcurrency === 'number' && env.hardwareConcurrency > 0 && env.hardwareConcurrency <= 2) {
    return { enabled: false, reason: 'low-concurrency', dpr: 1 };
  }

  if (!env.hasWebGL) {
    return { enabled: false, reason: 'no-webgl', dpr: 1 };
  }

  const safeDpr = Math.min(Math.max(env.devicePixelRatio || 1, 1), MAX_3D_DPR);
  return { enabled: true, reason: 'supported', dpr: safeDpr };
}

export function canCreateWebGLContext(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) {
      loseExt.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}

export function detectBrowserWebGLEnvironment(): WebGLEnvironment {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: true,
      viewportWidth: 0,
      devicePixelRatio: 1,
      hasWebGL: false,
    };
  }

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const viewportWidth = window.innerWidth;
  const devicePixelRatio = window.devicePixelRatio || 1;
  const hardwareConcurrency =
    typeof navigator !== 'undefined' ? navigator.hardwareConcurrency : undefined;

  // Short-circuit BEFORE probing WebGL so mobile, reduced-motion, and low-core devices
  // never incur synchronous WebGL context creation overhead on the main thread.
  const preCheck = shouldEnable3D({
    prefersReducedMotion,
    viewportWidth,
    devicePixelRatio,
    hasWebGL: true,
    hardwareConcurrency,
  });

  return {
    prefersReducedMotion,
    viewportWidth,
    devicePixelRatio,
    hasWebGL: preCheck.enabled ? canCreateWebGLContext() : false,
    hardwareConcurrency,
  };
}
