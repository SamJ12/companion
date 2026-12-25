// What a finger that landed on the cue wants, from how far it has gone (test: beta/tests/pool-grip.mjs).
// A thumb pulls in an arc, so "down" is generous. Sideways has to be clear before it becomes aiming. Undecided: nothing moves yet.
export function wants(dx, dy) {
  const x = Math.abs(dx); if (dy >= 7 && dy >= x * .6) return 'pull';
  if (x >= 14 && dy < x * .6 || dy <= -14) return 'aim'; return '';
}
