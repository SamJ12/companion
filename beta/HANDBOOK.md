# Handbook: how Companion beta works, and how to add to it

For whoever builds the next feature. For a small change (a colour, a text, an icon) you only need chapter 7. The rules are in `/CLAUDE.md`; this is the how and why. Written at V6.15.3. If the code says something else, the code is right: correct this page in the same release.

**Contents:** 1 How it's put together · 2 What happens in one picture · 3 Where the speed comes from · 4 Adding something · 5 Area by area · 6 Testing · 7 Releasing · 8 Mistakes already made

---

## 1. How it's put together

```
beta/index.html      the page, its styles, the start screen
  beta/start.js      loads everything, patches the engine, starts it
    beta/base.js     the ENGINE: version 6.2.0, minified, frozen, checked by SHA-256
    beta/*.js        one file per feature, loaded as modules
    src/*.js         parts shared with the main app (body physics, face, pool...)
```

- The engine is plain text to `start.js`. It downloads it, changes places in it with `replace('old text', 'new text')`, and runs the result. That's how a feature gets inside the engine.
- If `old text` isn't there, the whole app stops with "Incompatible beta build". Only the **first** match is replaced, so choose text that occurs once. Check: `grep -oF 'old text' beta/base.js | wc -l`.
- Later replacements see the result of earlier ones. Before you use a place, search `start.js` to see whether something already changed it.
- Keep a replacement tiny: a call to your module, such as `window.__myThing?.tick(this,e)`. The logic lives in your own file.
- Names in the engine are minified (`n`, `r`, `V`). Read the code around the place before you trust a name.
- Every import has a version: `./karaoke.js?v=61331`. **Change a file and you must change its `?v=` everywhere it is imported** (`grep -rn "karaoke.js?v" beta`). Otherwise phones keep the old file. A file imported under two versions runs twice.

**Useful in the console and in tests:** `window.__av` (the character and renderer: `vrm`, `bones`, `renderer`, `setQuality`, `performing`, `paused`), `__voice`, `__dance`, `__danceAhead`, `__softJig`, `__noteCore`, `__betaKaraoke`, `__daily`, `__together`.

**Page states** are classes on `body`: `dancepick` (song shelf), `dance` (dancing game), `songon` (a song is running; closed panels rest). Your feature must know when it isn't wanted.

**Saving:** use `keep.js` (`read`, `write`), never `localStorage` directly. The phone's small storage fills up, and then saving fails without a word.

---

## 2. What happens in one picture

`avatar.update()`, once per picture, on the page's one thread:

animation → mood, idle and gestures → gaze and face → body contact → bones are set → **body physics** → hair and clothes springs → stage, lights, camera → she is drawn.

Taps, text, menus and every other script wait in the same line. For 60 pictures a second **everything together** has 16.7 ms.

These run next to it, on their own:

| What | Where | Files |
|---|---|---|
| Track, notes, flashes, combo and score of the dancing game | own processor core, painted by the graphics chip in about 5 calls | `note-core.js` (page), `note-core-worker.js`, `note-paint.js` |
| Making a song ready | between her opening line and the first beat | `song-ready.js` |
| Body Mass and Smart Jiggle, live | own core, compiled (WASM) | `body-core.js`, `dance-ahead-worker.js`, `src/flesh-kernel.js` |
| Body Studio: measuring and shaping her | own core, compiled, only while she is being shaped | `body-studio.js`, `body/worker.js` |
| Developing her pictures for the relationship page | own core, only while pictures are made | `cover-develop.js`, `cover-develop-worker.js` |
| Preparing dances ahead | the same second core, in quiet moments | `dance-ahead.js` |
| Song shelf movement | the phone's graphics part (compositor) | `dance-floor.js`, `fly()` |

Each of them has a way back to the page's own version, for phones that can't do it. Keep that way back working.

---

## 3. Where the speed comes from

**Sam's phone runs the page's code far slower than your computer.** The body physics took under 1 ms here and 23 to 45 ms there. Treat 1 ms on your computer as 20 ms on his phone. So a new thing that runs in every picture should cost **under 0.2 ms here**, and nothing at all while it isn't on screen.

When something is too slow, go down this list and stop at the first that works:

1. **Not at all.** Nothing changed since the last picture? Don't touch it.
2. **Once.** Work it out ahead, keep the result. Dances, note glows and song covers do this.
3. **Not here.** Give the calculation to a worker, or the movement to the compositor (`transform` and `opacity` through `element.animate`, all steps handed over at once).
4. **Compiled.** Heavy arithmetic goes to C and WASM: `tools/tissue`.
5. **Less often, where nobody can see it.** With care, and never for something in focus.

Making it look plainer is not on the list.

**What makes this app slow, from experience:**
- Reading a size after changing a style. The phone lays out the whole page again, each time. To restart an animation use `__again(element, 'class')` from `smooth-taps.js`, not `offsetWidth`.
- Broad style rules (`:has()`, `body.x *`) and observers on the whole document. One new number on screen then restyles every button.
- Large canvases redrawn in every picture, `shadowBlur`, big `backdrop-filter` and `filter: blur`.
- Reading settings in every picture. `store.get` goes to the phone's storage and unpacks text each time; `__betaAdult()` is kept until something is saved (`__saves`), do the same.
- Making new objects in every picture (`new Vector3`, arrays, `.map`). The clean-up causes hiccups. Keep them outside and reuse them.
- Rebuilding a screen each time it opens. Keep it, and update what changed.
- Textures, models, sounds and canvases that are never released. A canvas is freed with `width = height = 1`.
- Starting several heavy things in the same moment, such as opening a panel while the stage changes.

**Compositor movement: two traps.** `z-index` can't run there and will lag behind the movement; put the order into the transform (see `pile()` in `dance-floor.js`). And when the user touches it, take over from the exact place it is at now.

**Heat** matters as much as smoothness. A phone that is smooth for one minute and slow after three is too hot. Do less in total, not only less per picture.

---

## 4. Adding something

**First decide what kind it is:**

| Kind | How to build it |
|---|---|
| A new screen or menu | Own module. Build it on first use, keep it, hide it. No loop while closed. Let her rest underneath if she can't be seen (`avatar.paused`, as the pool table does; always set it back). |
| A new animation of hers | Own clip. It must fit characters of every size: bodies, arms and faces differ. Look at how `blow-kiss.js` adapts to the character (the yawn is gone since V6.52.4 because it didn't). Let gestures, idle and contact know through `performing`. |
| An effect during a dance | The most expensive place there is. Measure on Low **and** Ultra, with a whole song. Prefer one draw call, and prepared pictures over live drawing. |
| Something in her body physics | Body Mass is `src/bodymass.js`. Smart Jiggle is `src/flesh.js` **and** its compiled twin `tools/tissue/solve.c` (build: `node tools/tissue/build.mjs`, needs clang). Both must move the same. Run the physics tests in chapter 6. |
| Something she says or knows | `smart-brain.js`, `smart-bubbles.js`, `together.js`, `daily.js`. No extra AI request per message without asking Sam: it costs him money and time. |

**The steps:**
1. New file `beta/your-feature.js`. First comment: version, name, what it does, and why it is built this way.
2. Import it in `start.js` with a version. If it needs the engine, add one small `replace`.
3. Give it an off state that costs nothing: no loop, no timer, no observer.
4. If it draws, use one `requestAnimationFrame` loop that stops itself when nothing moves.
5. Wrap engine hooks so an error in your feature can't stop her: `try { ... } catch { }`.
6. Release what you made when it closes. Open and close it twenty times; memory must not grow.
7. A rule that can be tested without a page gets a test in `beta/tests`.

**Design:** match what's there: same type, same glass, same springs. Real transitions, nothing that jumps. Respect `prefers-reduced-motion` and the safe areas of the iPhone. Sam's look is the reason for the app.

---

## 5. Area by area

**Dancing game** (engine, `note-core*`, `smooth-taps`, `dance-ahead`, `dance-floor`)
- The song's clock is the only clock. Never move notes by counting pictures.
- Touch, timing and scoring belong to the engine. The worker only draws. If you change how the track looks, change `note-paint.js` and keep `draw()` in `note-core-worker.js` (phones without WebGL2) and the engine's own `st()` in step: they are the way back.
- The combo and the score are painted there too. `#rh .cbm` and `.rsc .num` still exist but are hidden (`body.hudcore`); their styles in `index.html` are the design `board()` copies. Change both. Letters, rings and glows are drawn once in `sheet()` in `note-core.js`; a new word or colour goes there and into `T`/`WORDS` in `note-paint.js`.
- A new effect is a rectangle cut out of those pictures, never a page element with blur, shadow or a filter, and never something made per hit.
- Low promises: no body physics is worked out during a song. `dance-ahead.js` decides which prepared set is used (`pick`, `alike`, `still`).
- Low has the full design. The one thing it leaves out is keeping her arms from passing through her body.
- Songs of two kinds: three built in, and the ones Sam adds. Test both. All of them use the same five dances.
- The built-in songs are recordings (`beta/songs`, played by `song-press.js`). If you change a song or the synthesizer in the engine, press them again: `python3 tools/songs/press.py`. The live synthesizer is the way back and the first seconds of a first play.
- The stage lights are `party-light.js`, not the engine's `_partyTick`. Make nothing new in there: it runs in every picture, over 560 specks.
- Never read the graphics chip during a song (`drawImage` of her canvas, `readPixels`). `shot-later.js` shows how to wait.

**Song shelf** (`dance-floor.js`)
- Covers are painted ahead and kept. If you change what a cover shows, add it to `lookOf()`, or the old picture stays.
- `move()` is the single place for movement, live and prepared. Never add a second one.
- It also contains the results screen, adding songs, removing songs and the entry to Karaoke.

**Body physics** (`smart-jiggle.js`, `src/bodymass.js`, `src/flesh.js`, `src/softjiggle.js`, `body-core.js`)
- Shibu, the built-in character, is deliberately excluded. Leave it that way. So a test with her says **nothing** about body physics; use the physics tests (chapter 6), and ask Sam to try it with his characters.
- Her chest's weight (V6.66.0) is the **resting shape**, worked out in `weigh()` in `src/softjiggle.js`; the jiggle swings around it. Never put gravity back into the swing: it eats the room the bounce has. On Classic it moves the rest of her spring bone (`_initialLocalRotation`, `_initialLocalMatrix`), so give that back with `release()`. Anything that poses her without the engine's own picture loop calls `__softJig.step()` or `settle()`.
- Hip Shape (`src/hipshape.js`, `hip-shape.js`) is not physics: it bends the skin around the hips in the vertex shader, from her pose. It uses 3 vertex attributes, jiggle up to 4; phones allow 16 in all, so count before you add more. Its switch sits in the studio but is independent of Jiggle physics.
- Shoulders (`src/scanshoulder.js`) belong to the same switch. All shapes come from scan data (`beta/shoulder`, made by `tools/shoulder-lab/bake`): don't sculpt them by hand, that was tried and looked wrong. `beta/shoulder/worker.js` is a result: change `src/shoulder-*.js` and run `npm run build:shoulder`. It adds one vertex attribute and one texture, and changes collarbone and upper arm right after `humanoid.update`.
- Long hair and her back: `hair-guard.js`, set up once while she loads, then asked by the hair springs themselves. A strand that already touches her in the model's own shape gets a thinner margin; pushing hair at rest makes it float. Shibu's hair is too short for it, so test with a long-haired character.
- Test with a character that has spring bones **and** one that has none: the engine takes a different path for each (`start.js`, two `replace` calls).
- The button "Physics check" in Settings is gone since V6.52.3, on Sam's wish. To measure on his phone again: `import('./beta/physics-check.js').then(m => m.mount())`.

**Karaoke** (`karaoke*.js`, `singing.js`): the cameras of Too Shy are in `karaoke-camera.js`; a new one is an entry in `MODES` and a few numbers in `aim()`. Never frame closer than .85, or the words cover her mouth. Two tracks on one clock. The microphone grip is worked out from each character's own hand. Learning a song runs on GitHub machines (`.github/workflows/learn-song.yml`).

**My poses** (third tab of Text to Animation, `text-motion.js`): Sam sends positions as GitHub issues titled `[Pose] ...`. The body is JSON: per pose the hips' place `p`, `q` with one rotation per bone in the order of `BONES` (`pose-editor.js`, same convention as `anims/*.json`), the camera `view` (yaw, pitch, dist and `at` in hip heights, from the floor; the picture's middle sits 9.5 % above the screen's middle) and `look` (then turn her head with `Rig.lookTo`; it is not in `q`), and `face`, a key of `FACES` in `pose-editor.js`, shown with `hold()` and `draw()` of `performance.js`. Fingers are not included.

**First person scenes** (`scenes.js`, `scenes/throw.json`): you are the camera, in the red room. Her performance is one take, in hip heights around the spot where she stands at the end; `G` holds the moments of the grab, `film()` your eyes, `SHAPES`, `RIGHT` and `LEFT` the fingers, `pace()` the slow motion. A new move: key poses in `tools/scenes/keys.py`, `ask.py` sends them to the engine (field `keys` of a motion request), `bake.py` joins the clips and holds the feet. Look at one moment with `__fp.play()`, then `__fp.seek(seconds)`. The user's finger turns the head on top of the script (`scene-head.js`); it is applied last, in `hook()`, so a new scene gets it by itself. Her hand on her hip is fitted to each body once, before the picture opens (`scene-hip.js`); `__fp.state.lay.gaps()` says in millimetres how far palm and fingers are from her skin.

**What she says on her cover** (`her-lines.js`): eight lines a day from her AI in one request; `lines()` in `profile.js` are the app's own, for when there are none. Every line has an `about`; what is only true for a while is listed in `FLEETING` and checked in `fitting()`. Her words are already in the user's language: never send them through `d.tr`.

**Her pictures** (`cover-shot.js`): `shot()` takes one, `sharp()` borrows her full textures from her file for it (budget and crash note at its top). A new pose is an entry in `POSES` (`cover-poses.js`): `p`, `q`, `view` as they arrive from My poses, or `turn` in degrees. `take()` does all of it: lamps prepared (`warm()`), pose and shutter in one go (`expose()`, she stands as before when it returns), points lifted off the graphics chip without waiting (`lift()`), developed on a second core, a file comes back. Saved as `{ day, pose, cut, blob }`; `cut` means the fade into the page is part of the picture. While `window.__covered` is true the engine lives on but doesn't draw.

**Relationship page** (`profile.js`, `cover-poses.js`, `hero-keep.js`): `show()` replaces the engine's own drawing of `#sh-bond`; the engine's page is still there underneath and comes back if `show()` fails. All data comes from `window.__profileData()` in `start.js`. Look at every pose on a character with other proportions too, because hands that fit Shibu's face can cover a smaller one. Don't use a `<header>` inside a page: `body.paged header` hides it. The top is a stage with one set of layers per character (`layer()`), placed by `scene(t)`; `glide()` hands the whole movement to the compositor, because the engine changes the character in the middle of it. Text split into words must be translated first (`d.tr`), and kept from the translator with `data-noi18n`. iPhones ignore the canvas's `ctx.filter`: blur by hand (`cover-glow.js`).

**Pool, menu objects, live face:** built from `src/`. `beta/pool/pool.js`, `beta/hub/objects.js` and `beta/live-face.js` are results; change the source and run `npm run build:pool`, `build:hub` or `build:face`.

**Heartbeat** (`heartbeat.js`, `heart-moves.js`): the playable scene after "Grab and throw". Sam replaces its four animations, and sets where the character lies and the camera stands, himself, from his phone, with characters marked 18+ only (`adult()` in hip-shape.js; keep it that way); that makes commits on `main` in `beta/scenes/heart` (level 2: `heart2`, level 3: `heart3`, his own new ones `heart4`...), without a version. Which ones there are is `beta/scenes/hearts.json` (`heart-scenes.js`); he adds and deletes there too, so never overwrite that file either. Never overwrite those files, and `git fetch` before you release. Its song (90 beats a minute) lies in pieces in `scenes/heart-song`, cut by `tools/song/cut.py` and played by `heart-song.js`, whose `pos()` is the clock of the waves: a new song needs new pieces, its tempo and its kicks. The blood is `heart-splash.js`: Sam places it in the tab Splash, it is kept as `a4s.json` beside the views and thrown with every good tap in A4. Where a drop lands is worked out once, when it is thrown; after that the vertex shader does everything. Don't move that into the picture loop. What is said in each stage is `heart-lines.js` (`a1t.json`), recorded ahead in the character's own voice. The face of each stage is `heart-faces.js` (`a1f.json`; Sam's own faces: `faces.json`), Heartbeat 3 and his new ones only: `avatar.sceneFace`, drawn by `performance.js`.

**FBX files** (`fbx-motion.js`, `src/fbxmotion`): `beta/fbx/worker.js` is a result too (`npm run build:fbx`). `retarget.js` turns any human skeleton into the format of `anims/*.json`; a file whose bones aren't found needs a word in `LIMBS`, `NOISE` or `NOT` there, and a line in `tests/fbxmotion.mjs`.

**Body Studio** (`body-studio.js`, `body/worker.js`, `tools/body/fit.c`): changes the points of her meshes in place, never her skeleton. The page must not calculate anything here: the worker measures her once in her rest pose and puts any mix of shapes on her, the page copies the finished points in one go. The finished body is kept in the database (`bodyshape_<character>`), so a start needs neither the worker nor any arithmetic, and the worker ends a few seconds after the studio closes. A new dial is an entry in `DIALS`, `PART` (its camera) and a shape in `body/shapes.json`. `body/kernel.js` and `kernel-plain.js` are results: change `fit.c`, run `node tools/body/build.mjs`, and raise `REV` in `body-studio.js` so kept bodies are made anew. Body physics is still measured on her original shape.

**Holding her hand** (`hold-hands.js`): a layer after gestures and stance and before body contact, called from the engine through `window.__hold`. `feel()` is her character (how soon she holds back), the numbers in `work()` are her body. `undo()` runs before the mixer and puts back hips and fingers; the engine restores the other bones itself. A new thing that takes over her body must be known to `may()`. Toward her body the hand follows one fixed curve and stops at her middle (`path()`). Don't bring back body measuring or collision there: it glitched twice (V6.35.0, V6.34.1). While a hand is held `contact.js` leaves that arm alone. Her head is `hold-head.js`, added after the engine turned it to you. Pushing her torso is `hold-sway.js`: before the hand rule, feet planted, no steps.

**Loading screen and intro** (`boot.js`, `boot/film.js`, `shape.js`): `boot.js` is a plain script in the page, there before the modules. The engine ends it with `__boot.finish()` (`welcome-bridge.js`); `#loading` gets `done` there, and much of the app waits for that word. Everything that moves is handed over in one piece (`hand()`): never move it from a loop, the page stands still for seconds at that time. A new step of the start goes into `USUAL`, in order. The place of the shape on the screen, `box`, is also in the CSS (`.bt-shape`): change both, or the intro's end jumps. `shape.js` takes its picture on her own canvas and draws the normal one over it in the same moment; keep those two together, or she flickers. Look at the intro with `?intro=1`, film it anew with `tools/boot/film.py`.

**Browse** (`browse.js`, `browse-net.js`, server in `cloud/browse`): a page of its own; it reaches the engine only through `window.__castDoor`. What goes along with a character is decided in `pack()` and again in `clean()` on the server; add a new thing in both, and in `unpack()`. Words from the server were written by strangers: only through `esc()`. The server is a Cloudflare Worker with the storage and database `companion-browse`. A phone becomes a maker with a name (`/join`) or with the recovery key (`/recover`); `devices` says which phone belongs to whom. The maker with `role` dev is Sam: he approves first uploads, sees reports and may take anything down. Test it on your computer with `npx wrangler dev --local` in `cloud/browse` and `window.__browseServer` set before the page starts.

**Accessories** (`tail.js`, `tail-fit.js`; so far one tail, developer mode only): the file is read once into a neutral shape (root at 0, length 1, pointing to -z) with eight bones of its own; each character only adds a measurement, `fitTo()`. Everything is measured in the bind pose, seen from the hips bone, so her pose doesn't matter. The accessory is never put into her model: it lies beside it in the scene and takes its place from the bone in `updateMatrixWorld`, after all other movement. A new kind (ears, hat) needs its own reading and measuring in `tail-fit.js` and its own bone. Test bodies whose arms reach much wider than they are tall are turned on their side by the engine (`wT`): that is not the accessory.

**Developer mode** (`dev.js`): features only Sam sees. A new one is a line in `FEATURES`; its button goes through `button(id, element)`, its own file through `load`, and nobody else imports that file. Test every one as Developer and as User. It hides, it doesn't protect: no secrets behind it.

**Backup** (`vault.js`, `vault-core.js`, "vault" in `cloud/browse/worker.js`): copies the phone's storage and database as they are, so a new feature is in it by itself if it saves under `cmp_...` (through `keep.js`) or with `records`. Something the app can make again belongs into the exceptions, `wanted` and `wantedRecord`. A new big kind of record: add its beginning to `heavy`. Coming back happens in `boot()`, before the engine starts; never write restored things into a running app. The big backup is `full()`, a black screen with everything else stopped; `silent()` sends only small things. Test both with a slow and a lost connection, and with Cancel. Changing the format: old backups must still open. Never send the key or the master key anywhere, and never put them in a log.

**The guide** (`tips.js`, `tips-list.js`, `tips/index.html`, `tips/guide.js`): the light bulb and her mood share the engine's pill `#moodq`; `phase()` in tips.js says which one it is (setup, new, news, or her mood), and `since` in `tips-list.js` brings the bulb back after an update. Behind it is a page of its own in an iframe. Its words and pictures are in `tips/guide.js`: chapters `K`, their order `PARTS`, the small settings `SETTINGS`. **A new or changed feature needs its chapter there, its tip in `tips-list.js` and its place in `PAGE` (tips.js)**; the search finds it by itself. Pictures are real screens (`tips/g`), films are cut-outs (`tips/m`: colour in the left half, shape in the right half); the scripts that take them are in `tools/tips`. One font (Inter), the look of the games menu: Sam tried a different style per page and didn't want it.

**Characters:** anything goes, from drawn to lifelike, VRM or GLB, with other bones and face shapes. Never write a number that only fits Shibu. Measure from the bones.

---

## 6. Testing

```
python3 -m http.server 8123          then open /beta/index.html?safe=1   (safe=1: the built-in character)
node --test beta/tests/*.mjs
npm install && node tests/bodymass.mjs && node tests/flesh.mjs      the body physics (together with beta/tests/dance-ahead.mjs)
python3 tools/speed/check.py --do "window.__myThing.open()"
```

- **Known failures, not yours:** `captions-startup.mjs`, "pinned app compiles and keeps boundaries...", "all memory types share one relevance budget...". They describe an older version.
- **The speed check** compares your files with `origin/main` in the same browser. Run it before releasing anything big; a new colour or text doesn't need it. `--slow` turns off the browser's compiler, which is closest to his phone. It fails at 15 % more work per picture. Below that it may be chance: run it again rather than explain it away.
- It can't see graphics load. Look at its draw calls, triangles and textures yourself: they should grow only by what you drew.
- **If you optimise:** take pictures before and after at the same moments and compare them. For movement, compare several moments of it, not only the end.
- Test the awkward things: open and close quickly, touch in the middle of a movement, turn the phone, pause, leave a song halfway, start it again.
- A test browser that keeps its profile also keeps old files. Clear its cache, or you test yesterday's version.
- Safari is not Chrome. What only Safari shows (3D layers, sound, heat, memory), only Sam can see. Tell him exactly what to look at, in one line.

---

## 7. Releasing

1. `git fetch`. Has `origin/main` moved? Then bring your work onto it first. Never force-push `main`.
2. Next number: small fix `6.15.3 → 6.15.4`, new feature `6.15 → 6.16`. Give it a two-word name. Check that no branch has that number yet.
3. Change the version in: `beta/index.html` (footer, the line with `boot-stage`, and `start.js?v=`), `beta/start.js` (the version text). Then the `?v=` of every file you changed.
4. `beta/CHANGELOG.md`, on top: what changed in plain words, Code, Branch, "To go back: V...".
5. Commit. Push the branch `beta-vX.Y.Z-the-name`, then fast-forward `main`. Every version keeps its branch: that is Sam's way back.
6. The website needs one or two minutes. Give Sam the link with the new number, `https://samj12.github.io/companion/beta/?v=6160`, because phones like to show the old page.

One feature per release. If it turns out badly, it can be taken back without losing the others.

`before-optimization` is the version before the speed work (V6.13.32).

---

## 8. Mistakes already made

| What was done | What happened | Instead |
|---|---|---|
| A simpler note track on Low, for speed (V6.13.33) | It looked cheaper at once. Taken back | Same picture, drawn elsewhere |
| Said the physics wasn't the problem, without measuring | It was the biggest one | Measure on his phone first |
| Suggested phone settings as the cause | Wrong | Look for it in the code |
| Moved the shelf to the compositor but left the order of covers on the page (V6.15.1) | Covers lapped over each other | Everything that belongs to a movement travels together |
| Started a slide-in while the screen was still fading in (V6.15.1) | Its beginning was never seen | Faster loading must not cut the animation |
| Trusted tests with Shibu for body physics | She has none | Use the physics tests, and his characters |
| Read the graphics chip with `readRenderTargetPixelsAsync` and waited (V6.23.0) | The engine leaves its buffer attached meanwhile; every other picture taken in that moment fails | Let it go right after the call, see `lift()` in `cover-shot.js` |
| Took a picture with more lamps than the room has | Standstill: the graphics chip makes all its programs anew | Order them ahead with `compileAsync`, see `warm()` |
| Took `will-change` off something that reaches above the start of a scrolling page (V6.23.0) | Safari cut it off when the page was pulled down; Chrome showed nothing wrong | It needs a layer of its own, always. Only his phone can show it |
| Left `will-change` on hidden layers | Graphics memory for nothing | Only while they move |
| Looked only at the picture for a stutter late in a song | It was also the sound: a live synthesizer, busiest in the last chorus | Count sound sources as well (`_danceGroups`), and play the whole song, with taps |
| Measured her body on the page in small bites of 7 ms, again at every start (V6.36.0) | Bites follow each other without a gap: 1 to 16 pictures a second at phone speed, for as long as it took | A worker, compiled, and keep the finished result |
| Looked at an old version from the cache | Hours lost | Change `?v=`, clear the cache |

Add to this table when you learn something the hard way.
