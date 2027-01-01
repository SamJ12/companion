# Companion: read this before you change anything

Sam's app: a 3D character who talks, dances, sings and plays, in the phone's browser. Sam designs and tests it by hand on his iPhone; he doesn't program. You do the building, and you are responsible for it staying fast.

## First: how big is the change?
**Small** (a colour, an icon, a text, a size, a position, a simple fix): just do it, in minutes. Don't read the handbook, don't run the speed check, don't write a plan. Change it, look at it once in a browser, release it (handbook, chapter 7 only). The eight points below still count.

**Big** (a new feature, a new animation or screen, anything that runs in every picture, the dancing game, body physics, `replace(...)` in the engine, or optimising): read `beta/HANDBOOK.md` in full first, and follow every step below.

Not sure? Treat it as small, unless it moves, runs all the time or touches the engine. If Sam says which one it is, that decides.

## The Safe Version
When Sam says "the Safe Version" (or "go back to the safe one") he means **V6.48.0 · Clean Scenes**, commit `5d68447`, branch `safe-version`, saved on 29 December 2026 before the experiments. Never push to that branch, move it or delete it, unless Sam names a new Safe Version.
Going back: on a new branch from `origin/main`, `git checkout origin/safe-version -- beta` (first `git rm -rq beta`, so newer files go too), give it a NEW version number and new `?v=` numbers for `start.js` and every file that differs, then release. Never force-push. Animations and faces Sam saved since then are in `beta/scenes/heart*`: ask him whether to keep them.

## Getting ready for release
Sam is preparing the first public version. What is decided, what is open and in which order: `docs/RELEASE-PLAN.md`. Keep it up to date. Features only for Sam belong in `beta/dev.js`, hidden and never deleted.

## The rule above all
A feature that stutters is not finished. Beautiful at 2 pictures per second counts as broken. Every feature ships smooth, or it doesn't ship.

## Eight things you must not do
1. **Don't edit `beta/base.js`.** It is a frozen engine with a checksum; one changed letter and the app doesn't start. Change it through `replace(...)` in `beta/start.js`.
2. **Don't work in the main app** (`index.html`, `app.js`, `version.txt` in the root) unless Sam asks for it. All work happens in `beta/`.
3. **Don't buy speed with looks.** No plainer art, fewer effects, lower sharpness or a 30 FPS cap. Same picture, less work. Sam noticed every time.
4. **Don't change how something moves while making it faster.** Timing, order and layering are part of the design.
5. **Don't add work to every picture** without knowing what it costs. His phone runs the page's code many times slower than your computer.
6. **Don't ask the page for sizes** (`offsetWidth`, `getBoundingClientRect`...) in a running animation or on a tap.
7. **Don't remove or switch off a feature or a setting** to solve a problem. If you see no other way, say so and ask.
8. **Don't say it works on his phone.** You can't test that. Say what you measured, and what he should try.

## A big change, in this order
1. `git fetch`; start a branch from `origin/main`. Other chats release too.
2. Read the handbook's part on the area you touch, and the top comment of each file you change. They say why things are the way they are.
3. Build it. Then run it in a browser and look at pictures of it.
4. `node --test beta/tests/*.mjs`. Three old tests fail and always have (listed in the handbook); no others may.
5. `python3 tools/speed/check.py`, with `--do "..."` to start your feature. "NOT READY" means not ready.
6. Release as described in the handbook: version, changelog, own branch, then `main`. Push once Sam has asked for the change to be built and released; if he only asked a question, answer it.

## Talking with Sam
Very short answers, plain words, the answer first. No lists of options he has to study, no jargon, no blaming his phone. Have an opinion and say when an idea is a bad one. If something you did made it worse, say so and fix it.
