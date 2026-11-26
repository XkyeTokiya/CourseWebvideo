// Pure helpers for the stabilization step in capture.mjs.
//
// Several chapters reveal content with CSS `animation-delay` / `transition-delay`
// far beyond any practical wall-clock wait (up to ~23 s), so the in-page
// `pageStabilize` finishes finite animations instead of waiting for them.
// Keep the rules here and in the in-page function in `capture.mjs` in sync.

export const DEFAULT_MAX_STABILIZE_ROUNDS = 5;

/**
 * A finite animation can be pushed to its terminal state with
 * `Animation#finish()`. Infinite loops (decorative pulses) and animations that
 * already finished are excluded.
 */
export function isFinishableAnimation({ playState, iterations } = {}) {
  if (playState === "finished") return false;
  if (iterations === Infinity) return false;
  return true;
}

/**
 * Choose animations to finish in one round.
 * Returns indexes into `animations`; a fresh scan runs after each round because
 * finishing an animation can trigger new delay-based animations/transitions.
 */
export function selectFinishTargets(animations = []) {
  const targets = [];
  animations.forEach((animation, index) => {
    if (isFinishableAnimation(animation)) targets.push(index);
  });
  return targets;
}

/**
 * Decide what happens after a round finished `finishedThisRound` animations.
 * The loop stops when a round has no finishable animation, when a round makes no
 * progress, or when the round budget is exhausted (guard against new animations
 * being produced indefinitely).
 */
export function planStabilizeRound({ round, finishedThisRound, animations = [], maxRounds = DEFAULT_MAX_STABILIZE_ROUNDS }) {
  const targets = selectFinishTargets(animations);
  if (targets.length === 0) return { action: "stop", reason: "no-finite-animations", targets, nextRound: round };
  if (finishedThisRound === 0) return { action: "stop", reason: "no-progress", targets, nextRound: round };
  if (round >= maxRounds) return { action: "stop", reason: "round-limit", targets, nextRound: round };
  return { action: "continue", reason: null, targets, nextRound: round + 1 };
}

/** Normalize the raw in-page result into manifest-safe fields. */
export function summarizeStabilization(raw = {}) {
  const number = (value) => (Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0);
  return {
    finishedAnimations: number(raw.finishedAnimations),
    remainingRunning: number(raw.remainingRunning),
    stabilizeRounds: number(raw.rounds),
    brokenImages: number(raw.brokenImages),
    pendingImages: number(raw.pendingImages),
  };
}
