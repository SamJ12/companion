# Companion beta — versions

Newest first. Every release gets a line here, and its branch.

## V5.7.2 · Test Animation Engine — 2026-12-17
- Test of keyframes measured from a reference image with MediaPipe (pose 1, one open palm). Finger curls, spread and thumb come from the measured hand; joints are capped at human range.
- Settings → Animation engine → "Test engine · pose 1 · V5.7.2" (default): every spoken line moves to this pose and holds it. A "Play test pose 1" button shows it without speech.

## V5.7.1 · Expressive Hands Animation Engine — 2026-12-17
- New finger engine (beta/fingers.js) for the reference poses. Every pose has its own hand, measured from the reference sheet: palm-up offering, "this one" (index and thumb long), casual point, index bent under the chin, a fanned excited hand, the hand being counted on, a raised explaining hand, a loose low hand.
- Fingers are not one shape: the index is the most open and each next finger curls a little more, the fingers fan apart, the thumb sits out on its own.
- Hands stay alive: each finger moves to its shape at its own speed (the index leads opening, the little finger leads closing); the fingers soften while the hand travels and form the shape as it arrives; tiny independent finger movement on a held pose; an open hand flicks slightly open on a stressed word.
- Wrists bend back on palm-up poses, as in the reference. Raised hands now come up from a low elbow at her side (no more forearm pointing at the camera). Counting: the index meets the other hand's fingertips. Excited: hands open in a wide fan.
- Never the same pose twice in a row.

## V5.7.0 · Reference Animation Engine — 2026-12-17
- New animation engine, built from a reference sheet of a real person talking: offer one open palm, raised hand + point, hand to chin while thinking, both hands up when excited, both palms up (who knows), counting on fingers, explain with one hand raised, present with both palms.
- While she talks her hands stay up in front of her and move from pose to pose on the stressed syllables, instead of rising from her sides and dropping back for every gesture. A short pause keeps the hands up; when she stops, they lower.
- Words pick the pose: "let me think" → hand to chin, "first / two reasons" → counting, "who knows" → palms up, "amazing" → both hands up, questions → open palms.
- Elbows stay close to the body, fingers keep a natural curl, elbows and palms glide between poses, and the head tilts with each pose.
- Settings → Voice & display → **Animation engine**: Reference poses · V5.7 (new default), Natural gestures · V5.3, or Original animations. Gesture speed works with all of them. "Preview a gesture" lists the new poses and a tour of all eight.
- Code: beta/reference.js (new). Natural gestures are unchanged.

## V5.6.10 · Best Scores Fit — 2026-12-15
- Fix: on iPhone (screen about 750 tall in Safari) the "Your best" strip was squashed into a thin line. It can't shrink anymore, and the results use their compact layout on screens up to 830 tall, so everything fits.

## V5.6.9 · Best Scores — 2026-12-15
- Dance results show "Your best" for the song on Easy, Normal and Hard: score and grade for each, the difficulty you just played highlighted, a glow when you beat your old best. Not played yet shows a dash.
- Bests were already saved per song and difficulty; this shows them.

## V5.6.8 · Liner Notes Confirm — 2026-12-15
- The "remove song" question is now design 2, "Liner notes": no box, a small caps label, a thin rule, a big italic serif "Take it off the shelf?", and two underlined words, KEEP IT / REMOVE, like the back of a record sleeve.
- The shelf's own text (song title, Easy / Normal / Hard) fades away while you pull, so nothing shows through behind the question.

## V5.6.7 · Elastic Song Removal — 2026-12-15
- Dance Floor song picker: pulling one of your songs up is now elastic (rubber band). You have to pull high; a pill at the bottom says "Keep pulling to remove", then locks with a small pop: "Release to remove".
- Let go early: the cover flies back into place on a real spring, keeping the speed of your flick.
- Let go when locked: the cover floats and holds, and a sheet rises from the bottom: Keep / Remove. Remove flips the cover over, shrinks and fades it away.
- Code: beta/song-remove.js (replaces the old delete dialog).

## V5.6.6 · Language Storage Fix — 2026-12-15
- Downloaded languages are saved in the phone's database storage instead of the (often full) browser storage. Before, the save failed silently on a full phone, so a language looked finished but was never kept and kept downloading again.
- Texts the AI won't translate stay in English instead of making the language count as unfinished.
- Languages downloaded before move over automatically.

## V5.6.5 · Character Life Engine — 2026-12-15
- Daily events come from each character's own life and story instead of generic ones.

## V5.6.4 — revert of V5.6.1
## V5.6.1 · Welcome Audio
## V5.6.0 · Natural Welcome
