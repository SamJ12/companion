// Has a finger that landed on the cue begun to pull? Only how far down it has gone counts (test: beta/tests/pool-grip.mjs).
// V6.33.1: sideways or up used to become aiming, and a thumb that slipped a little turned the shot. Now the cue only pulls.
export const pulls = dy => dy >= 7;
