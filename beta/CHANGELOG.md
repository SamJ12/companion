# Companion beta — versions

Newest first. Every release gets a line here, and its branch. Building something? Read `/CLAUDE.md` and `HANDBOOK.md` first.

> **The Safe Version: V6.48.0 · Clean Scenes** (5d68447), branch `safe-version`. Everything after it is experimental. How to go back: `/CLAUDE.md`.

> **The version before the optimization work: V6.13.32 · Steady Hand.** Branches: `before-optimization` and `beta-v6.13.32-steady-hand` (the same commit, 2fd78e5).
> The optimization work is V6.13.33 Light Lanes, V6.13.35 Bright Lanes, V6.13.36 Light Step, V6.13.37 Your Stage, V6.14.1 Dance Ahead, V6.15.0 Own Core, V6.15.1 Instant Shelf and V6.15.2 True Sweep.
> V6.13.34 True Lyrics (the "Correct lyrics" button in karaoke) came in between and is not optimization: keep it when going back.

## V6.70.8 · Her Own Body
Fixed: changes made in Body Studio went to the wrong character. After a switch the app needs a moment to know who is on stage; if that took longer than 1.5 seconds, the new one got the body of the one before, and her changes were saved under that one's name. Now each has and keeps her own.
A change is also saved when the app is closed in the same moment, and the loading picture is made anew after a change (it looked for the body under a wrong name).
Bodies that were mixed up before can't be told apart any more: set them once again.
Code: `body-studio.js` (`coming`, `named`, `undress`), one line in `start.js`, `shape.js`. Branch: `beta-v6.70.8-her-own-body`. To go back: V6.70.7.

## V6.70.7 · Crease Anchor
Where a tail starts is measured better: a depth profile over the whole pelvis, smoothed, and the deepest place of the crease instead of its first dip. The middle is found on the mesh, not taken from the bones. Under clothes and on flat bodies: a tenth of the way from the leg joints to the spine. The measurement is kept for each character and made anew when her body or clothes change.
Heights saved before this were corrections of the old spot and count as 0 now; sideways, in and out, size and rotation stay. New in Adjust: "Only her", a small trim for one character. "Save to the app" still counts for everybody.
Fixed: for users she didn't turn round when choosing a tail. The camera for it was only loaded in developer mode.
Code: `tail-fit.js` (`measureHips`), `tail.js` (`fitTo`, `trimOf`), `free-cam.js` is loaded for everybody. Branch: `beta-v6.70.7-crease-anchor`. To go back: V6.70.6.

## V6.70.6 · Sleek Switch
Choosing a tail looks finer: the same buttons in the same places, now in one slim glass bar with thin arrows; "Done" has her colour, as in the studios. Upload and Adjust (developer mode) are a smaller bar above it.
Code: `tail.js` (styles, `paint`). Branch: `beta-v6.70.6-sleek-switch`. To go back: V6.70.5.

## V6.70.5 · Tail Switch
The row of pictures is gone (Sam didn't like it). Wardrobe, Accessories, "Tail" opens a chooser: she is seen slightly from behind, the name of the tail stands at the top, left and right go through them on her, "Take off" is none. Developer mode has Upload and Adjust there too.
New in Adjust: "Rotation", to the side, up and down, and round itself. Saved with the tail, for every character.
Code: `tail.js` (`pick`, `step`, `view`, `settle`). Branch: `beta-v6.70.5-tail-switch`. To go back: V6.70.4.

## V6.70.4 · Tail Carousel
For everybody: Wardrobe, Accessories, Tail is a row of pictures to swipe. A tap puts a tail on, "None" or a second tap takes it off. Each character remembers hers. In developer mode the same row also has + and Adjust.
The picture of a tail is made when Sam saves it. "Only for 18+ characters" in Adjust: such a tail isn't offered to other characters, never to Shibu. A tail with a name like "plug" is always one of these.
Code: `tail.js` (`shown`, `paint`, `picture`), `dev.js`, `start.js`. Branch: `beta-v6.70.4-tail-carousel`. To go back: V6.70.3.

## V6.70.3 · Pool Body
At the pool table she looks as she does in the app: the body from Body Studio, the hip and glute shape when she bends, and her tail, with its movement. Before, the table took her plain file and only carried over her clothes. Not carried over: Jiggle physics and the scanned shoulders.
Tails: the place is what is measured on each character plus Sam's adjustment. What he saves last also counts for every tail he hasn't adjusted itself.
"Delete" in Adjust (tap twice) takes a tail out of the app.
Code: `pool-host.js` (`looks`), `src/pool/her.js` (`shaped`, `paint`), `tail.js` (`guest`, `rule`), `src/pool/game.js`; `beta/pool/pool.js` is built. Branch: `beta-v6.70.3-pool-body`. To go back: V6.70.2.

## V6.70.2 · Tail Library
Developer mode, Wardrobe, Accessories, Tail: several tails now. Upload them, give each a name, adjust place and size, and "Save to the app" puts the model and its settings into the code, with the same key as Heartbeat. One adjustment counts for every character.
"Bend and move" off: a stiff tail that keeps the shape it was made in. The tail from before moves into the library by itself.
The repository is public, so a saved tail is too. Up to 20 MB. Users don't see any of it yet; choosing a tail with pictures comes later.
Code: `beta/tail.js`, `beta/tails/tails.json` (the list; never overwrite it, Sam saves there from his phone); the other files only have new `?v=` numbers. Branch: `beta-v6.70.2-tail-library`. To go back: V6.70.1 · Tail Tools.

## V6.70.1 · Tail Tools
Wardrobe, Accessories, Tail: "Adjust" (developer mode). She is seen from behind; three sliders move the tail up and down, left and right, in and out, with − and + for small steps. "Save and copy" keeps it for this character and copies the numbers, so Sam can send them and the rule for all characters can be made from them.
Released on Sam's wish without a test run. Code: `beta/tail.js` (`adjust`, `settle`); the other files only have new `?v=` numbers. Branch: `beta-v6.70.1-tail-tools`. To go back: V6.70.1 · Hanging Tail (branch `beta-v6.70.1-hanging-tail`). Both have the same number, on Sam's wish.

## V6.70.1 · Hanging Tail
The tail (still only in developer mode) comes out of her back, rises a little, bends over and hangs down, whichever way its maker drew it. Toward the tip it belongs more to the ground than to her hips, so it falls when she bends over. Each piece follows the one before it: a movement runs down the tail, the tip comes late and swings past.
Standing still it has a slow movement of its own, never twice quite the same; the more she moves, the less of that.
It starts lower: at the tailbone, just above where her bum parts, found on her surface. Under clothes the tops of her legs say it.
Filmed in a browser with one home-made tail on Shibu: standing, dancing, spinning. Not tested on a phone or with Sam's own tail. The fur doesn't ripple by itself. Lying down it can go through the bed.
Code: `beta/tail.js` (`place`, `swing`), `beta/tail-fit.js` (`ARCH`, `frames`, the height in `measureHips`); the other files only have new `?v=` numbers. Branch: `beta-v6.70.1-hanging-tail`. To go back: V6.70.0.

## V6.70.0 · Fox Tail
A test, only in developer mode: Wardrobe, Accessories, "Tail". Upload any tail model once; a tap puts it on, a tap takes it off. No sliders. It works for every character, each remembers whether she wears it.
The app finds out by itself which end of the tail is the root and which way it points, measures how wide her hips are and where her surface is at the back of the pelvis, and sets place, direction and size. It follows her hips in everything she does, swings with a spring and sways a little when she stands.
Tested in a browser with three home-made tails (with and without bones, in other sizes and directions), on Shibu, the saved NPC and two changed bodies (wider hips, shorter legs), and in a dance. Not on a phone, and not with Sam's own characters or a bought tail. Lying down it can go through the bed: it doesn't know it.
Code: `beta/tail.js`, `beta/tail-fit.js` (new), `dev.js` (`tell`), `start.js` (`__tailKit`, the wardrobe button), `vault-core.js` (`acc:` only goes into the big backup); the other files only have new `?v=` numbers. Test: `beta/tests/tail-fit.mjs`. Branch: `beta-v6.70.0-fox-tail`. To go back: V6.68.1.

## V6.68.1 · Npc Model
All Heartbeats, "Animations": "Save" now also puts the NPC's model into the app, so he is there on every device, not only on the phone where he was chosen. "Nobody" and "Save" takes him out again.
The repository is public, so a saved model is too. GitHub takes files up to 100 MB.
Code: `heart-moves.js` (`whoIs`, `save`, `push`), `start.js` (`__bodyFile`, `__loadBody`). Branch: `beta-v6.68.1-npc-model`. To go back: V6.68.2.

## V6.68.2 · Each Its Own
The chain is off also on a phone that remembered it as on. Code: `heart-moves.js`. Branch: `beta-v6.68.2-each-its-own`. To go back: V6.68.1.

## V6.68.1 · Each Its Own
"Animations": the chain beside A4 is off at first now. It was on, so moving the character or the NPC in A1 moved it in A2, A3 and A4 too. A tap on the chain still links all four. A new FBX keeps the position that stage has.
Code: `heart-moves.js`. Branch: `beta-v6.68.1-each-its-own`. To go back: V6.68.0.

## V6.68.0 · Anchor
All Heartbeats, "Animations", Character (or NPC, Position): a new first button, Anchor. You choose what stays on its spot: feet, knees, hips, hands, chest, head, or one foot, knee or hand. The rest of the body moves round it. Each of A1 to A4 has its own, for the main character and the NPC apart. "…", "Use for all four" gives it to all. "Save" puts it into the app.
With two feet, knees or hands the middle between them stays. Without an anchor everything is as before.
Code: `heart-moves.js` (`PINS`), `heartbeat.js` (`held`, `hold`). Branch: `beta-v6.68.0-anchor`. To go back: V6.67.0.

## V6.67.0 · Your Scenes
"Animation test" shows only the Heartbeats now. "+ New scene" makes a blank Heartbeat 4, 5 and so on, with all the same tools (animations, NPC, camera, splash, speech, face). "Save" puts it into the app, with the same key as before.
Once its A1 to A4 are all in the app it joins the order behind the lock by itself: Heartbeat, 2, 3, 4, 5, then from the beginning. New ones have a bin: "Delete" takes them out of the app for everyone. The first three stay.
New in "Animations", behind "…": "Bring back the app's version" throws away what you changed on this phone and didn't save, and shows the scene as it is in the app: animations, NPC, places, cameras, faces, splashes and lines.
"Grab and throw", "The grab", "Walk to me", "Thrown" and "Feminine / Extra" have no button any more; "Grab and throw" is still the way in behind the lock.
Code: `beta/heart-scenes.js` (new), `beta/scenes/hearts.json` (the list), `heart-moves.js`, `heartbeat.js`, `scenes.js`, `beta/tests/heart-scenes.mjs`. Branch: `beta-v6.67.0-your-scenes`. To go back: V6.66.0.

## V6.66.0 · True Weight
Her chest has weight now, in every pose. On her back it flattens and falls outward, bent over it hangs, on her side both go to the floor, upside down toward her chin. When she turns over it follows in about a third of a second. Standing looks exactly as before.
No new switch: it is part of Jiggle physics, in Classic, Smart and Both, and their own sliders say how much she gives. The bounce works around the new shape, so she still bounces lying down. Before, Classic knew no gravity at all, and on Smart it used up the room the bounce needs.
Also in prepared dances (they are prepared once more; until then she dances with the last ones), in her pictures and in the pose editor. Only for characters marked 18+, never Shibu. The second body in Heartbeat doesn't have it. It doesn't know the bed or the floor: nothing presses against her.
Tested in the app with one test character, not with Sam's own and not on a phone. Code: `src/softjiggle.js` (`weigh`), `smart-jiggle.js`, `dance-ahead.js`, one line each in `cover-shot.js` and `pose-editor.js`; the other files only have new `?v=` numbers. Test: `beta/tests/true-weight.mjs`. Branch: `beta-v6.66.0-true-weight`. To go back: V6.65.0.

## V6.65.0 · Her News
New: when friendship, partner in crime or romance goes up a step, a slim bar slides out from behind the circle with her name: an icon that fills up, "Crush → Dating", five small bars, and a soft light in the colour of the path. The last step has a shine. A tap opens her page.
The note for a finished daily task is the same bar now, in the same place, without the light.
It lives with the rest: it waits while a game, page, sheet, level up or message is there, comes again if something opened over it before it could be read, and no step gets lost, even if the app was closed. Messages move down a row while it is there.
Code: `beta/her-news.js` (new), `daily.js`, `progress.js`, one word in `start.js` (`steps`), `beta/tests/her-news.mjs`. Branch: `beta-v6.65.0-her-news`. To go back: V6.64.2.

## V6.64.2 · To the Window
The end of Heartbeat 1, 2 and 3: no more chance, and no circling round her. At the burst of petals the camera sets off at once and glides slowly past her while its look lifts to the window behind her. The eyes close while it is still moving. Each heart has its own one: over her, a long way in, and the third stays on her face longest and ends closest to the window.
Filmed in a browser with one model, not tested on a phone. Code: `beta/heart-ending.js`, one line in `heartbeat.js`, `beta/tests/heart-ending.mjs`. Branch: `beta-v6.64.2-to-the-window`. To go back: V6.64.1.

## V6.64.1 · Own Place
Fixed: the progress button (developer mode) lay on top of the animation test button. It has its own place below it now, and its panel has a close button.
Code: `beta/progress.js`. Branch: `beta-v6.64.1-own-place`. To go back: V6.64.0.

## V6.64.0 · Fast Forward
Only in developer mode: a round button on the right opens a small panel to move the level, friendship, partners in crime and romance up and down by hand, to test what unlocks. It changes the real values of the character on stage, as if the step had been reached. "Back to my real progress" puts back exactly what was there before the first change. Romance only with a character marked 18+, never Shibu. Users don't even load the file.
Code: `beta/progress.js` (new), one line in `dev.js`, `beta/tests/progress.mjs`. Branch: `beta-v6.64.0-fast-forward`. To go back: V6.63.4.

## V6.63.4 · Soft Touch
Tap a soft area: it gives a little, then returns. Drag it: that side follows your finger a little and springs back when you let go. Same soft-tissue engine and same limits as the existing physics, so it never goes further than that does.
Only for characters marked 18+ in the Cast, never Shibu, and only while Jiggle physics is on for her. Everywhere else, pushing her torso still works as before. On Classic, Smart is borrowed for the touch and the settle, then Classic resumes.
Not tested on a phone. Code: `beta/touch-soft.js` (new), `smart-jiggle.js` (`softAt`, `softTouch`), `src/softjiggle.js` (`nudge`, `holdTo`). Test: `beta/tests/touch-soft.mjs`. Branch: `beta-v6.63.4-soft-touch`. To go back: V6.63.3.

## V6.63.3 · First Picture
Every character gets her big picture while she loads for the first time, before you see her: new character, from the store, from Characters, when you leave her page, and at the start of the app. The loading covers her until it is taken (15 seconds at most), then she comes out and says hello.
Fixed: a model with a single texture that didn't load never got a picture at all.
Gone: the small card from Characters on the relationship page. Whoever was never loaded since has her colour and the number there, until she is.
Code: `hero-keep.js` (`firstPicture`), `profile.js`, five `replace` in `start.js`. Branch: `beta-v6.63.3-first-picture`. To go back: V6.63.2.

## V6.63.2 · Quiet Number
The percentage on the loading screen was far too big (Sam). Now it is one small line under the character: "Waking up 67%". The white filling the shape stays as it was.
A character without a shape yet gets "Waking up", the percentage and a thin bar in the middle instead of a lonely number on black.
Code: `#loading` in `index.html`, `boot.js`. Branch: `beta-v6.63.2-quiet-number`. To go back: V6.63.1.

## V6.63.1 · Kept Pictures
Her big picture on the relationship page is there from the first time and stays until the next one is finished.
Before, it was only ever taken while that page was open and you held still; closing, swiping or scrolling cancelled it, and the small card from Characters was blown up instead.
Now: an uploaded character gets her first picture by itself, once, as soon as she stands there and isn't talking, and it is saved. A character from the store uses her sharp picture from there at once (also the ones you already have). Who never got one gets it the next time she is used. The daily one is taken as before and replaces the old one only when it is done; scrolling no longer uses up its tries. A new model gets a new picture at once.
A character that was never on stage since has no picture yet: her small card is shown small and sharp, never blown up.
Hair and clothes go on after the picture from where they were.
Code: `profile.js` (`has`, `adopt`, `complete`), `hero-keep.js` (`quietly`), `cover-shot.js` (`expose`), `browse.js` (`face`, `faces`). Branch: `beta-v6.63.1-kept-pictures`. To go back: V6.63.0.

## V6.63.0 · First Light
Two things when the app opens (Sam chose both from a demo).
**The very first time:** an intro of about 9 seconds. A line of light draws Shibu, then "Talk. Sing. Dance." in hard black and white, and the white shape melts into her. Only on a phone that never had anything saved, never again after that, with Skip. To look at it again: `?intro=1` behind the address.
**Every time:** instead of "Waking up" and the thin line, the last character you used stands there as a dark shape and fills with white. The big percentage rides on the surface and changes colour where it crosses them. At 100 the shape moves to where they really stand. In a light room it is black on white. Changing characters and opening games stay as they were.
The percentage follows the real steps of the start; the phone remembers how long its last starts took. The movement is done by the graphics chip, so it goes on while the phone is busy, and the intro is drawn on a core of its own.
The shapes: Shibu's comes with the app. Everybody else gets theirs once, a few seconds after they stand there and nothing is going on; until then there is only the number. Made again only after a new model or a change in Body Studio. Not part of the backup.
Code: `boot.js`, `boot/` (film, Shibu's shape), `shape.js`, `shape-worker.js`, `tools/boot/film.py`, `tests/boot.mjs` (all new), `#loading` in `index.html`, two `replace` in `start.js`, one line in `welcome-bridge.js`, two words in `vault-core.js`. Branch: `beta-v6.63.0-first-light`. To go back: V6.62.1.

## V6.62.1 · Store Wall
The small "Browse more" button on the Characters page is now a card that looks like what it opens: a wall of characters drifting past, "Find someone new", and a white Browse button (Sam picked it out of three designs).
Without pictures it is a medium-size bar with the same words and button. The pictures of the characters in the store (best rated first) load in the background; once every one is ready the bar opens up into the wall. Then they stay on the phone, small, and are there at once from then on, also offline. The store is asked at most once a day. With fewer than two characters or four pictures in the store it stays the bar.
The drift is done by the graphics chip and only runs while the page is open; off with "Reduce Motion". The saved pictures are not part of the backup.
The text with the version on the loading screen now only exists in developer mode. Users get the help there (try again, built-in character) only when the start failed or takes more than 30 seconds, without the version.
Code: `#browsemore` and the startup script in `index.html`, `wall()`, `small()`, `hang()` and `front()` in `browse.js`, one word in `vault-core.js`. Branch: `beta-v6.62.1-store-wall`. To go back: V6.62.0.

## V6.62.0 · Developer Mode
Three things are now only for Sam: the red screen button, the animation test in the red room (try, swap, save animations) and Text to Animation next to the message field. Nothing was deleted. Settings, at the very bottom, has the group "Developer" when the account is Sam's: a switch between Developer and User, and one switch for each feature. It starts as User. Everybody else sees none of it.
For users the buttons aren't in the page and Text to Animation isn't even loaded. The moment alone with her from the games menu stays as it is.
Code: `dev.js` (new), `red-room.js`, `scenes.js`, `browse.js`, `start.js`, `tests/dev.mjs`. The plan for the release: `docs/RELEASE-PLAN.md`. Branch: `beta-v6.62.0-developer-mode`. To go back: V6.61.1.

## V6.61.1 · Any Provider
Fixed for good: 18+ and Ultra Goon no longer stay grey with an AI service the app doesn't know. Before, a built-in list went by the name picked under AI service, so a new provider's address under "DeepSeek" or "Claude" was blocked.
Now: known companies are recognised by their real address and stay as they were (OpenAI, Claude, Gemini, Groq, DeepSeek, Mistral and Together off; OpenRouter and Grok on). Every other address is allowed. The first time, the app asks the model once whether it goes along, and the line under the buttons says what it answered. A "no" only informs, it locks nothing.
Unchanged: the tap that confirms you're 18, and the character has to be marked 18+ (never Shibu).
Code: `beta/model-check.js` (new), three `replace` in `start.js`, `beta/tests/model-check.mjs`. Branch: `beta-v6.61.1-any-provider`. To go back: V6.61.0.

## V6.61.0 · Studio Dance
Physics studio, Butt & thighs: she now dances one animation (Sam's Dancing Twerk) on a loop, so you see the physics while you set it. Another tab or Done stops it.
Code: `beta/studio-dance.js`, `beta/studio/twerk.json`, three words in `smart-jiggle.js`. Branch: `beta-v6.61.0-studio-dance`. To go back: V6.60.0.

## V6.60.0 · Backup Screen
A backup is now a screen of its own: black, she and all sound stop, the phone's screen stays on. It shows a percentage that moves, the megabytes, which character is being saved, and what is done. At the end it says what was saved. Cancel says what is already safe, and the next backup goes on from there. Bringing everything back on a new phone looks the same.
Fixed: the first backup of V6.59.0 seemed stuck at 0%. It sent hundreds of tiny files one by one, many only notes about deleted things, and waited for her to be quiet before each. Small things now go together, deleted things not at all.
A character that is in Browse isn't uploaded again. When its maker takes it down, the model stays hidden on the server as long as somebody's backup needs it, then it is deleted. If a dev takes down someone else's, nothing is kept.
On its own only small things are saved (chats, progress, settings). For a new character or song Settings says that it isn't backed up yet.
Code: `vault.js`, `vault-core.js`, `cloud/browse/worker.js`, table `kept` in `schema.sql` (create it before the server goes live). Branch: `beta-v6.60.0-backup-screen`. To go back: V6.59.1, but backups made with this version need this version to come back.

## V6.59.1 · Still Hands
Fixed: her fingers and toes flipped on and off for moments while she stood there, as if tapping to music.
The cause: Dance Ahead rehearses her dances off screen while she stands, and put everything back afterwards except the fingers and toes. Now those too. Nothing else changes; dances already prepared stay valid.
Code: one line in `rigOf()` in `beta/dance-ahead.js`. Branch: `beta-v6.59.1-still-hands`. To go back: V6.59.0.

## V6.59.0 · Full Backup
The recovery key brings back everything on a new phone: her, chats, memories, level and progress, characters and their models, songs, clothes, backgrounds, settings and all API keys. Before, it only brought back the page in Browse.
Turn it on once: Settings, at the very bottom, "Backup and recovery key". Someone new only picks a name. From then on it keeps itself up to date, in quiet moments and when the app is left, and sends only what is new. On a new phone: "I have a key", in the same place, or the quiet line "Been here before?" on a fresh start. She is back first; other characters and songs arrive while you already talk to her.
Locked on the phone before anything leaves it. The server sees neither the key nor the content. So a lost key can't be replaced by anybody; while the phone is there, the key can be shown again in Settings.
Keys from before this version still bring back the Browse page. For the full backup a new one is made.
Limits: 1.5 GB per person (Sam: what the storage has, 9 GB for everybody). One phone at a time keeps the backup. Prepared dances and her daily pictures are made anew.
Code: `beta/vault.js`, `beta/vault-core.js`, `beta/tests/vault.mjs` (new), `start.js`, `browse.js`, `browse-net.js`, `cloud/browse/worker.js` (vault), two tables in `schema.sql`. Branch: `beta-v6.59.0-full-backup`. To go back: V6.58.1 (the server may stay as it is).

## V6.58.1 · Living Face
Live face animation is on by default now. Whoever switched it off keeps it off. The first time a character loads, the face finder is downloaded once (about 10 MB) and her lips are fitted; after that it is remembered.
Planned: a version for others and one for Sam as developer, with switches like this one hidden for the others, not removed.
Code: one word in `src/liveface/entry.js` and `beta/live-face.js`. Branch: `beta-v6.58.1-living-face`. To go back: V6.58.0.

## V6.58.0 · Hair Guard
Long hair lies on her back when she bends over, instead of sinking in and coming out of her chest. It works for every imported model, also those that bring no body shapes for their hair.
How it works: while a character loads, her own skin is measured once (how wide and deep she is between hips and neck) and becomes a simple back that bends with her spine. Only strands long enough to reach it take part. No loop, no timer, nothing drawn; characters with short hair, such as Shibu, cost nothing.
Limits: hair that reaches far past its last bone can still dip in a little at the ends, and arms are not part of it. Dances of long-haired characters are prepared once more in the background.
Code: `beta/hair-guard.js` (new), one `replace` in `start.js`, the key in `dance-ahead.js`, `beta/tests/hair-guard.mjs`. To compare: add `&nohairguard` to the address. Branch: `beta-v6.58.0-hair-guard`. To go back: V6.57.0.

## V6.57.0 · Welcome
The light bulb is a welcome now, not a permanent guest. As long as she has no brain or no voice it stays and says what is missing ("Text only", saved, counts as a voice). In the first week it is there for up to five minutes each time you open the app, with one thing you haven't tried; then it turns into her mood, in the same circle: the icon shrinks away, the yellow melts into the mood's colour, the mood's icon grows in. Only in a quiet moment, never while you read it, type or talk. After the week, or once you know most things, her mood has the place for good, and the bulb comes back only for something new after an update.
Settings begins with "Guide". Using a feature counts like reading about it: it gets its check by itself.
For whoever builds a feature: give its tip in tips-list.js `since: 'x.y.z'`, that is what brings the bulb back.

## V6.56.2 · Shining Bulb
The light bulb at the top right has a new icon, chosen by Sam: a bulb with rays.

## V6.56.1 · Quiet Guide
Fixed: a white flash after tapping the light bulb. The guide is a page inside the page, and an empty one is white on the iPhone. It now stays unseen on black until it is drawn, then it comes in softly.
The guide is quieter: numbers only where there are real steps (they had been on every card, row and dot), the search is an icon that opens into a field, one line instead of the progress box, a soft check on what you have seen.
More in it: hands-free by holding Talk, double tap to zoom, head, hands, shoulders and hips, what happens if you tap her too often, the five karaoke cameras, Too shy, Correct lyrics, second table views, her daily page, known characters.

## V6.56.0 · The Guide
The Tips page is a real guide now. 20 chapters in five parts, each with real pictures of the app: tap the numbers on a screen, switch the levels, read how points, XP, paths and the store work. A search that looks into every chapter and setting. A list that remembers what you have seen, with "Continue". Every setting explained. One font and the look of the games menu instead of a different style per page. A card grows into its page and back.
How it works: words in `beta/tips/guide.js`, page in `beta/tips/index.html`, pictures in `beta/tips/g`, films in `beta/tips/m`. Films stop while a page opens or closes. What you have seen is kept in `cmp_guide`.

## V6.55.1 · Make Her Yours
Tips: "Made to measure" (tape measure, looked like a tailor) is now "Make her yours", with character sliders. "More games are coming" is now "More for you two": things to do together, some open later, new ones keep arriving. Two new fonts that read at a glance: Dela Gothic One and Fraunces Black Italic (both free, SIL Open Font License), for the titles that were squeezed or thin. "Anything" is no longer split.

## V6.55.0 · Made to Measure
Tips, everything is in it now. Two new posters: "Made to measure" (Body Studio with its real looks, jiggle physics, wardrobe) and "More games are coming" (they will unlock as you two grow closer; also in "Closer"). "Good to know" covers every setting, in four groups. Body Studio and jiggle physics are shown without a picture of Shibu: they never work for her. Not in the guide on purpose: Text to Animation, the red room and its scenes, the Body shape switch, the test switches.

## V6.54.1 · One Colour
Tips: every story has one colour now. She stands on it as a cut-out with the words next to her, in big type and few words. Opening is a calm fade, and she no longer jumps: every film begins with exactly its still picture and runs back and forth without a seam. The mirror ball on the first poster is gone.

## V6.54.0 · Living Posters
The Tips page is new. Every feature is a moving poster, filmed in the app itself; tap it and it opens into an article: big pictures, what it is and how to do it. The white button at the end leads to the real thing. Small settings are a short list at the end. "Make her move" is no longer mentioned. The page lives in `beta/tips/index.html` and is thrown away when it closes.

## V6.53.0 · Bright Idea
- The light bulb: at the top right, where the mood clue was. It suggests one thing a day (never something you've seen or already set up), a tap shows it, "Read more" and "All tips" open the guide.
- Tips: 35 short pages in seven chapters, with the main character in her own photos. Each has a button that opens the real thing, and Settings lights up at the right place. "Start here" ticks off brain, voice and first words by itself.
- The mood clue is on the first page of Tips. How she feels, the points and the streak work as before.
- Tested: every page, and all 20 places the buttons lead to. Speed check: no change. Not tested on a phone.
- Words: beta/tips-list.js. When a feature changes, change its tip; a new feature gets a new one. Photos: `python3 tools/tips/shoot.py`.
- Code: beta/tips.js, tips-list.js, tips/ (new), start.js (two places in `ta`). Test: beta/tests/tips.mjs. Branch: beta-v6.53.0-bright-idea. To go back: V6.52.4.

## V6.52.4 · Wide Awake
- She doesn't yawn or doze off anymore: some characters looked deformed in it. Every other idle moment (weight shift, nails, fly, push-ups) is as it was. The two animations aren't downloaded either.
- Code: beta/start.js, text-motion.js (list), yawn.js removed. Branch: beta-v6.52.4-wide-awake. To go back: V6.52.3.

## V6.52.3 · Two Keys
- Settings tells the two kinds of keys apart: "Check API keys" (brain and voice) and, as the last section, "Account recovery key" (your account in Browse). "Recovery code" is called "recovery key" everywhere.
- The button "Physics check" is gone from Settings.
- Code: beta/index.html, browse.js, start.js. Branch: beta-v6.52.3-two-keys. To go back: V6.52.2.

## V6.52.2 · Her Photo
- A downloaded character's card in Characters is her first photo from Browse, there at once. Before, the phone made a picture itself when she appeared, and with a big model that sometimes came out blank. Characters downloaded earlier get their photo the next time Browse is opened.
- Code: beta/browse.js (`card`). Branch: beta-v6.52.2-her-photo. To go back: V6.52.1.

## V6.52.1 · Spare Key
- Settings, near the bottom: Recovery code, with "Get my code" and "I have a code". It stands above "Reset this device".
- Code: beta/index.html, browse.js (`account`). Branch: beta-v6.52.1-spare-key. To go back: V6.52.0.

## V6.52.0 · Makers
- Browse, accounts without accounts: pick a name and share. No email, no password, the phone's key is the account. A recovery code (shown once, only its fingerprint is kept) brings it back on another phone; a new code replaces the old one.
- Everyone can share now. Somebody's first character waits until Sam says yes (Browse > You, "Waiting for your OK"), the next ones go online by themselves. 20 characters and 400 MB each. Names can't look like somebody else's.
- "by ..." opens the maker's page: since when, characters, downloads, rating, tips.
- Tips: the maker's own page, or Phantom with amount and address filled in (Solana Pay link). The app never touches money.
- Report on every character; Sam sees it under You and can take anything down.
- Voices: a downloaded character speaks with her own voice service and voice if the phone has a key for it. If not, the app says which key it takes, and she gets her voice as soon as there is one.
- Tested with three phones against a server on the same computer. Phantom itself was not opened.
- Code: beta/browse.js, start.js (`voiceKey`, `revoice`), cloud/browse/worker.js, tables `makers` (wallet, trusted, spare_hash) and `reports`. Branch: beta-v6.52.0-makers. To go back: V6.51.5.

## V6.51.5 · First Owner
- Browse: whoever puts a model online first owns it there, also after taking it down. Nobody else can upload the same file; the owner can put it back. Only the fingerprint and the owner are kept, the model is deleted as before.
- Code: cloud/browse/worker.js (`free`), table `prints`. Branch: beta-v6.51.5-first-owner. To go back: V6.51.4.

## V6.51.4 · Clean Cast
- The two buttons "+ Add Panam" and "+ Add Eve" under the characters are gone, and the app no longer asks the old storage for them at every start. Browse does that now. Characters already on the phone stay.
- Code: beta/start.js. Branch: beta-v6.51.4-clean-cast. To go back: V6.51.3.

## V6.51.3 · She Is Coming
- Browse, "Talk to ...": the app's loading screen with her name stands there while she loads. Before, nothing showed for as long as it took (about 30 seconds with a big model in the test), and it looked broken. If she doesn't load, it says so.
- Code: beta/browse.js, start.js (`veil`). Branch: beta-v6.51.3-she-is-coming. To go back: V6.51.2.

## V6.51.2 · Only Once
- Browse: the same model file can be online only once, whoever uploads it. It is checked before anything is sent, so it takes no space.
- A character you shared from this phone says "Talk to ..." instead of "Download".
- Code: beta/browse.js (`here`, `print`), cloud/browse/worker.js (`twin`). Branch: beta-v6.51.2-only-once. To go back: V6.51.1.

## V6.51.1 · Browse On
- Browse is connected to its server on Cloudflare.
- `wrangler.jsonc` in the main folder starts that server; Cloudflare builds it again with every push to `main`. The copy in cloud/browse is for testing on a computer: keep both the same.
- Code: beta/browse-net.js (`SERVER`). Branch: beta-v6.51.1-browse-on. To go back: V6.51.0.

## V6.51.0 · Browse
- Characters has a button "Browse more": characters other people share, in a calm dark page of its own. Top rated, New, Popular and search. Each with maker, rating, downloads, size, what comes with her, and a tip link if the maker has one.
- Download puts her in Characters with her words, clothes, voice choice, jiggle and body shape. Never along: chats, memories, bond, keys, background, music.
- Sharing: at the end of New character ("Share in Browse"), or for characters you already have under Browse > You. Her photographer takes three pictures. Taking her down deletes her from the server.
- Uploading only works on a phone that is linked to a maker (for now: Sam's). Uploads stop at 9 GB.
- She rests while Browse is open. Speed check: no change. Tested with a server on the same computer. Not tested on a phone.
- Needs the server in cloud/browse to be switched on in Cloudflare, and its address in `SERVER` (beta/browse-net.js). Until then Browse says so.
- Code: beta/browse.js, beta/browse-net.js, cloud/browse (new), start.js (`__castDoor`). Test: beta/tests/browse.mjs. Branch: beta-v6.51.0-browse. To go back: V6.50.1.

## V6.50.1 · Lighter Room
- The NPC is drawn in one piece per picture instead of one per mesh (202 > 52 draw calls with a model of 65 meshes, fewer with simpler ones), with one skeleton, and the pictures of his that nobody sees are given back. He looks the same.
- The check that keeps arms out of the body only works out the parts of the body an arm is near. Compared over 240 poses: the same numbers. It runs at home too, except on Low.
- Measured at phone-like speed, two runs each: red room 25.5 > 22.0 ms a picture, with the NPC 38.9 > 31.4. Dancing and the games menu were not slower than in the Safe Version and were left alone. Not tested on a phone.
- Code: beta/npc-ghost.js, contact.js (`envelope`), heartbeat.js. Branch: beta-v6.50.1-lighter. To go back: V6.50.0.

## V6.50.0 · Just Us
- The heart lock is a reward now: it opens at Lovers, the fourth step of romance. Before that nobody sees it. She brings it up herself, once, in a quiet moment, with two playful answers. Yes takes you there at once; with the other one the lock is simply there from then on.
- One of the four tasks of the day is about it, in five wordings with her name. Tapping it goes straight there.
- Played to the end for the first time in a day: love points (25 the very first time, then 12), her mood rises, and at home she says something, grateful and flustered. More visits the same day bring nothing and go back to the menu. She remembers it when you talk, without describing it.
- The hint in the game ("Tap as each wave...") stays only until you have learned it once.
- How often one may visit is still open: `may()` in beta/her-secret.js. Sam's button "Animation test" is as it was.
- Not tested on a phone. Code: beta/her-secret.js (new), daily.js, together.js, smart-bubbles.js (`offer`), game-hub.js, scenes.js. Test: beta/tests/her-secret.mjs. Branch: beta-v6.50.0-just-us. To go back: V6.49.4.

## V6.49.4 · Way to the Window
- The end of Heartbeat 1, 2 and 3: the camera holds still, and at the burst of petals it sets off at once, slowly, to the window. Three ways, never the same twice in a row (`beta/heart-ending.js`): past her at head height, once round her, or up and back.
- Before, it moved back to her face, waited there for 4.5 seconds and only then turned.
- With reduced motion the camera stays where it is.

## V6.49.3 · Full Ghost
- The NPC's head is see-through with an outline as well, like his body. Code: beta/npc-ghost.js (SHOW.solidHead). Branch: beta-v6.49.3-full-ghost.

## V6.49.2 · Ghost
- The NPC's body is see-through with a clear outline, like the trace of somebody, so you see who is in front of him. His head stays solid. He throws no shadow.
- Not tested on a phone. Code: beta/npc-ghost.js (new; its look: SHOW). Test: beta/tests/npc-ghost.mjs. Branch: beta-v6.49.2-ghost.

## V6.49.1 · NPC, panel mended
- In "Who" the whole panel had jumped to the top of the screen: its class names were already used elsewhere in the app. Branch: beta-v6.49.1-npc-panel.

## V6.49.0 · NPC (EXPERIMENT)
- All three Heartbeats: a second character in the scene. In "Animations" there is a switch, Main character / NPC; blue means you are changing the NPC. Who: any character marked 18+ in the Cast, never Shibu. Position: up, sideways, along the bed, turn, tilt, roll, further than the main character. "More": his own FBX for A1 to A4. "Save" puts his animations and places into the app.
- He starts every round together with the main character. Recorded standing, he stays standing.
- Who the NPC is stays on this phone, because the models do. There is one camera, the main character's. No bounce, face, lines, splash or touch for him yet.
- An experiment, nothing optimized: two whole characters at once. Not tested on a phone. Code: beta/heartbeat.js (`bring`, `second`), heart-moves.js (`npc`), start.js (`__loadBody`). Branch: beta-v6.49.0-npc. To go back: the Safe Version, V6.48.0.

## V6.48.0 · Clean Scenes
- The heart lock in the games menu is the version for everybody: no "Animations" button, and when the eyes have closed at the end it goes back to the games menu by itself, without Again and Done. The order is now Heartbeat, Heartbeat 2, Heartbeat 3, then from the beginning. Sam's tools are where they were, behind the button "Animation test".
- Lighter dancing: who is 18+ and the rhythm setting were read from the phone's storage about 27 times in every picture, more with every feature that asked. Now the answer is kept until something is saved.
- The games menu opens faster: its objects are made ahead, in a quiet moment at home, also after a game. The page no longer waits for the graphics chip to confirm every program. Its real frosted glass switches off sooner where it slows the menu down (under 50 pictures a second, before: under 37).
- The jiggle switch watches only the wardrobe, no longer the whole page.
- Measured in a browser at phone-like speed, one round: dance on Low 12.6 > 10.1 ms a picture, on Ultra 26.3 > 21.9. Menu, first opening: 0.84-0.88 > 0.26 s. Not tested on a phone.
- Code: beta/scenes.js (`close(now, menu)`), start.js (`__saves`), game-hub.js (`ahead`), smart-jiggle.js, src/hub/objects.js. Branch: beta-v6.48.0-clean-scenes. To go back: V6.47.1.

## V6.47.1 · Own Views
- The movie camera of V6.47.0 is out again, completely: Sam didn't like it. Heartbeat keeps the views he sets himself. Everything else is as in V6.46.0. The movie camera is still on the branch beta-v6.47.0-movie-camera.
- Branch: beta-v6.47.1-no-movie-camera.

## V6.46.0 · Bounce
- All Heartbeats, "Animations", Character: a new slider, Bounce, 0 to 100 %: how much the body jumps at a good tap. Every stage has its own, whatever the chain says. 100 % is as before, 0 % is none.
- Not tested on a phone. Code: beta/heartbeat.js (`shock`), heart-moves.js (`jolt`, in a1v.json). Branch: beta-v6.46.0-bounce. To go back: V6.45.0.

## V6.45.0 · Face Maker
- Heartbeat 3, "Animations", tab Face: "New face" makes a face of your own. A close-up of the character, one slider for everything that face can do (mouth, eyes, brows, cheeks, moods, and under "More" every shape the model itself has), a name, "Save face". It begins with the face that is chosen.
- Your faces stand first in the list and can be used in every stage, edited and deleted. "Save" puts them into the app.
- Shapes under "More" belong to that model; on another character they do nothing.
- Not tested on a phone, no speed check, as Sam asked. Code: beta/heart-faces.js (`controls`), heart-moves.js (`making`), heartbeat.js, performance.js. Test: beta/tests/heart-faces.mjs. Branch: beta-v6.45.0-face-maker. To go back: V6.44.0.

## V6.44.0 · Her Faces
- Heartbeat 3: a new tab, Face, in "Animations". For each stage you choose one of the 14 faces of My poses (Smile, Laugh, Love, Shy, Excited, Surprised, Angry, Sad...) and how strong it is, 50 to 200 %. They begin at 150 %. The chain gives it to all four, "Save" puts it into the app.
- With a face the eyes are open and blink. With "None" it is as before.
- Not tested on a phone. Code: beta/heart-faces.js (new), performance.js (`sceneFace`), heart-moves.js, heartbeat.js. Test: beta/tests/heart-faces.mjs. Branch: beta-v6.44.0-her-faces. To go back: V6.43.0.

## V6.43.0 · Heartbeat 3
- New button "Heartbeat 3" in the menu: the same game as Heartbeat 2, with its own four animations, places, cameras, splashes and lines, and all the same tools. Saved apart from the other two.
- Only for characters marked 18+, never for Shibu: with her the button isn't there.
- The heart lock is as it was: it goes to Heartbeat and Heartbeat 2, not to 3.
- Not tested on a phone. Code: beta/scenes.js, heartbeat.js, beta/scenes/heart3. Branch: beta-v6.43.0-heartbeat-3. To go back: V6.42.0.

## V6.42.0 · Her Lines
- Heartbeat and Heartbeat 2: a new tab, Speech, in "Animations". Every stage has its own lines, as many as 60. In the game they come in random order, with a pause between them, and none comes again before all were said.
- No AI is asked. Each line is recorded once in the character's own voice and kept on the phone. Each line can be heard at once, and "Send to code" puts them into the game.
- Not tested on a phone. Code: beta/heart-lines.js (new), heart-moves.js, heartbeat.js. Test: beta/tests/heart-lines.mjs. Branch: beta-v6.42.0-her-lines. To go back: V6.41.0.

## V6.41.0 · Her Secret
- The heart lock in the games menu leads somewhere: "Go to her" starts "Grab and throw" and goes on into Heartbeat. The next time it is Heartbeat 2, then from the beginning again. Kept for each character.
- "Grab and throw", Heartbeat and Heartbeat 2 begin with your eyes opening.
- Heartbeat 2 begins with a view from the foot of the bed and glides in 6 seconds to the camera of A1. The waves come when it is nearly there.
- Not tested on a phone. Code: beta/scenes.js (`wake`, `__hubSecret`), heartbeat.js (`come`). Branch: beta-v6.41.0-her-secret. To go back: V6.40.5.

## V6.40.5 · Five Beats
- Splash: every good tap in A4 throws it, all five, not only the last one. Nothing in A1, A2 and A3.
- Not tested on a phone. Code: beta/heartbeat.js. Branch: beta-v6.40.5-five-beats. To go back: V6.40.4.

## V6.40.4 · On the Skin
- Splash: drops no longer hang in the air. Each one lands on the real skin or clothes it meets, stays on that very spot and moves with it, fingers included. What misses flies on.
- Bed and pillows are followed as they are; before, drops also lay on an invisible flat plane beside the mattress.
- Not tested on a phone. Code: beta/heart-splash.js, red-room.js (`bed`), heartbeat.js. Branch: beta-v6.40.4-on-the-skin. To go back: V6.40.3.

## V6.40.3 · Last Beat
- Splash: it is thrown once, by the tap that fills the heart in A4. Nothing on the other beats, nothing in A1, A2 and A3.
- It stays about three seconds before the morning washes it away. The tab Splash goes to A4 by itself.
- Not tested on a phone. Code: beta/heartbeat.js, heart-moves.js, heart-splash.js. Branch: beta-v6.40.3-last-beat. To go back: V6.40.2.

## V6.40.2 · Fine Drops
- Splash: "Drop size" goes down to 5 % instead of 40 %, so they look like drops. A new splash starts at 30 %; the ones already placed keep their size.
- Not tested on a phone. Code: beta/heart-splash.js. Branch: beta-v6.40.2-fine-drops. To go back: V6.40.1.

## V6.40.1 · Soft Colours
- Splash: the colours are red, white, off-white and pink. Gold and green are gone; a splash kept in one of them turns red.
- With four splashes the row of buttons no longer runs out of the picture.
- Not tested on a phone. Code: beta/heart-splash.js, heart-moves.js. Branch: beta-v6.40.1-soft-colours. To go back: V6.40.0.

## V6.40.0 · Movie Hit
- Heartbeat and Heartbeat 2: cartoon blood that Sam places himself. In "Animations" there is a new tab, Splash: a tap on the body says where it hits, the white ball where it is thrown from. It plays again and again meanwhile. Force, amount, drop size, how long it flows, spread, three colours, up to four splashes a stage.
- In the game every good tap throws a little, more the fuller the heart. The tap that fills the heart throws all of it. It stays on the body, runs, and the morning at the end washes it away.
- "Send to code" asks once more and then puts only the splashes into the game, with the key that "Save" uses. Without a splash placed nothing is thrown.
- Only with characters marked 18+, like everything of your own in this scene.
- Tried in a browser with a plain test dummy, not on a phone. Code: beta/heart-splash.js (new), heart-moves.js, heartbeat.js. Test: beta/tests/heart-splash.mjs. Branch: beta-v6.40.0-movie-hit. To go back: V6.39.12.

## V6.39.12 · Heartbeat 2
- New button "Heartbeat 2" in the menu: the same game with its own four animations, places and cameras, and all the same tools. Saved apart from the first one.
- A4 fills with 5 good taps instead of 10.
- Not tested. Code: beta/heart-moves.js (level), heartbeat.js, scenes.js, beta/scenes/heart2. Branch: beta-v6.39.12-heartbeat-2. To go back: V6.39.11.

## V6.39.11 · Free View
- Heartbeat: your view can be moved from anywhere on the screen, also while another finger taps the heart. The head, arms and legs take only fingers that are really on them.
- Moving the view never costs water: a wrong tap counts only when the finger is off again quickly without having moved.
- A4 is the calm end: every second beat, a generous moment to tap, and nothing is taken away for a mistake.
- Not tested. Code: beta/scenes.js, heartbeat.js, swell.js, scene-grip.js. Branch: beta-v6.39.11-free-camera. To go back: V6.39.10.

## V6.39.10 · Soft Limbs
- Heartbeat: arms and legs can be moved by touch as well, only a little and heavily, and settle back. Same rules as for the head.
- Not tested on a phone. Code: beta/scene-grip.js. Branch: beta-v6.39.10-soft-limbs. To go back: V6.39.9.

## V6.39.9 · Soft Head
- Heartbeat: put a finger on the head and move it. It follows softly, ends where a neck ends, and springs back, as on the home screen. Beside the head a finger still turns your own view.
- Moving the head never costs water. A quick tap on it counts like a tap anywhere else.
- Only with characters marked 18+, like everything of your own in this scene.
- Not tested on a phone. Code: beta/scene-grip.js, heartbeat.js, swell.js, scenes.js. Branch: beta-v6.39.9-soft-head. To go back: V6.39.8.

## V6.39.8 · Slow Glide
- Heartbeat: between the stages the camera glides over in 3 seconds, starting and stopping softly, instead of 0.8. In "Animations" it stays quick.
- Not tested on a phone. Code: beta/heartbeat.js. Branch: beta-v6.39.8-slow-glide. To go back: V6.39.7.

## V6.39.7 · On the Kick
- Heartbeat plays to the drums: every wave arrives exactly on a kick of "Closer", and the sound of the heart is placed on the kick (or, for a late tap, on the next sixteenth).
- Longer: a good tap fills the heart by 10 %, a mistake (a tap at the wrong moment, or a wave that goes by) takes 5 %. A miss no longer empties it.
- Faster: at first every second beat, then every beat, and in A2 and A3 the quick double kicks too. In A4 as in A1. The tap has to be a little more exact than before.
- The song goes round on the beat, without its quiet ending, and is put on the sound clock in pieces of 6 bars.
- Not tested on a phone. Code: beta/heart-song.js, swell.js, heartbeat.js, tools/song/cut.py. Branch: beta-v6.39.7-on-the-kick. To go back: V6.39.6.

## V6.39.6 · One Song
- "Closer" begins with the section, at "Grab and throw", and runs through Heartbeat to the end without starting again in between.
- Only one song at a time: the background music sinks and is really stopped before "Closer" rises, and nothing can start it until the section is over. Then it goes on where it was.
- Fixed: the background music could be loaded twice at once, and the second one played on at its own volume.
- Not tested on a phone. Code: beta/heart-song.js, scenes.js, start.js. Branch: beta-v6.39.6-one-song. To go back: V6.39.5.

## V6.39.5 · Closer
- Heartbeat has its own song, made by Sam. When the scene begins the background music sinks away while the song rises, every time, also after "Again".
- It repeats until the eyes shut and sinks away with them. When the scene is closed, the background music rises again.
- Not tested on a phone. Code: beta/heart-song.js, beta/scenes/heart-song.mp3, scenes.js, start.js. Branch: beta-v6.39.5-closer. To go back: V6.39.4.

## V6.39.4 · Softer Swell
- Heartbeat: the picture ripples only when a tap succeeds, no longer at every tap, and about half as strongly. The waves coming in bend it a little less too.
- The glass heart is 30 % smaller.
- Not tested on a phone. Code: beta/swell.js. Branch: beta-v6.39.4-softer. To go back: V6.39.3.

## V6.39.3 · Swell
- The golf bar in Heartbeat is replaced by Sam's own design, Swell: waves close in on a glass heart in the corner by bending the live picture behind it. Tap anywhere as one reaches the heart: it beats, sends the wave back out and fills with red water. Full, it releases and the next stage begins.
- The rules stay: four stages, three taps each. The waves come faster from A1 to A3 (1.1 to 0.66 seconds apart), A4 is calm again. A wave that goes by empties the heart, back to the first tap of the stage you are in. A tap where no wave is costs nothing, so a finger can still turn your head.
- The hint is only there for the first three good taps. The only sound is the heartbeat.
- Left out of the design: the double waves and the fail state, because a stage can't be lost here.
- Not tested on a phone. This draws part of the picture a second time while you play, so watch for stutter.
- Code: beta/swell.js (new), beta/swell/, beta/heartbeat.js. Test: beta/tests/swell.mjs. Branch: beta-v6.39.3-swell. To go back: V6.39.2.

## V6.39.2 · Morning
- Heartbeat has an ending. After the last hit the room holds its breath, then the heart beats: a wave runs through the silk of the bed, the red gives way to morning light behind it, and rose petals fly up, hang in the air and fall. The eyes open.
- Then the camera turns slowly to the window and your eyes close from above and below. Again and Done come on the black.
- Nothing is laid over the picture: the bed itself moves, and the room's own light changes. For people who ask their phone for less motion the camera stays where it is.
- Tried in a browser with an adult test character and with Shibu. Not tested: a phone.
- Code: beta/petals.js (new), beta/red-room.js (`alive`), beta/heartbeat.js (`ending`), beta/scenes.js. Branch: beta-v6.39.2-hearts. To go back: V6.39.1.

## V6.39.1 · Clear View
- "Animations" in Heartbeat no longer covers the picture. The stages are at the top; at the bottom there is one slider, for the one thing you are changing, with − and + for exact steps, and a thin bar. While you move something, everything but that slider disappears; while you turn the camera, everything does.
- The chain beside A1 to A4: on, what you change in one stage changes in all four; off, only in this one. On at first for the character, off for the camera, and remembered.
- Upload, Reset, "Use for all four" and the key are behind "More".
- Not tested on a phone. Code: beta/heart-moves.js. Branch: beta-v6.39.1-clear-view. To go back: V6.39.0.

## V6.39.0 · Own Camera
- "Animations" in Heartbeat has two halves now, for each of the four stages. Character: up and down, left and right, along the bed, turn, tilt, roll. Camera: drag to turn it, two fingers move it and zoom, plus lens and tilt. "Use for all four", "Reset". It is all kept on the phone, and "Save to app" writes it into the code together with the animations (a1v.json and so on).
- Characters no longer sink into the bed or float above it: the thickness of each body and the lowest moment of each animation are measured, and the body is laid on the mattress by itself.
- Own animations, places and cameras are only for characters marked 18+ in the Cast, never for Shibu. With everyone else Heartbeat plays with the placeholders and its own camera, and the button isn't there.
- With a recorded A4, that one goes on after the last hit, instead of the placeholder ending. Mended: the camera's little flinch at every hit, missing since V6.38.0.
- Tried in a browser with one adult test character and a made-up GitHub. Not tested: a phone, a real key, a recording made lying down. No speed check.
- Code: beta/heart-moves.js, beta/heartbeat.js. Branch: beta-v6.39.0-own-camera. To go back: V6.38.1.

## V6.38.1 · A4
- Heartbeat has a fourth stage, A4, with its own place under "Animations" for an FBX.
- Speeds: A1 begins at normal speed, A2 is a little faster, A3 a little more (at most 1.4 times). A4 goes back to normal, and its bar begins as slow as in A1. The rules are the same.
- Not tested on a phone. Code: beta/heartbeat.js, beta/heart-moves.js. Branch: beta-v6.38.1-a4. To go back: V6.38.0.

## V6.38.0 · Own Moves
- Heartbeat has a button "Animations", top left: upload an FBX for A1, A2 or A3 and it plays at once on whoever lies there, over and over. Height, Turn and Place fit it to the bed. A recording made standing is laid down by itself. Where its end isn't its beginning, the two are blended.
- "Save to app" writes the new ones into the code, in one commit, for everyone. It needs a GitHub key once (Contents "Read and write", this repository only); it stays on the phone. Without one, everything can still be tried.
- Whatever isn't replaced stays the placeholder. The files: beta/scenes/heart.
- Tried in a browser with one standing FBX and a made-up GitHub. Not tested: a lying recording from Sam, the real GitHub key, a phone. No speed check.
- Code: beta/heart-moves.js (new), beta/heartbeat.js, beta/scenes.js. Test: beta/tests/heart-moves.mjs. Branch: beta-v6.38.0-own-moves. To go back: V6.37.1.

## V6.37.1 · Golf Bar
- Heartbeat: the bar with the jumping yellow zone is gone. Now it is the power bar of golf games: it fills from green to red and empties again; tap it while it is red, from 80 %. No words, numbers or outlines.
- Three stages with three hits each. The red always stays in the same place, only the bar gets faster with every hit. A miss goes back to the first hit of the stage you are in, never to an earlier stage.
- Not final: the look will be worked on. Not tested on a phone. Code: beta/heartbeat.js. Branch: beta-v6.37.1-golf-bar. To go back: V6.37.0.

## V6.37.0 · Heartbeat (first version)
- The first playable scene. After "Grab and throw" your eyes open again: the character lies on the bed and the heart is stopping. Also on its own: Animation test, Play "Heartbeat".
- A light runs up and down a bar. Press the heart while it is in the gold. Three stages, A1, A2, A3, each a loop of 6 seconds; three hits in a row lead on, every hit makes the animation and the light faster. A miss drops you to the first speed of the same stage. After A3: back to life.
- The three animations are placeholders, to be replaced by motion capture (STAGES in beta/heartbeat.js).
- Seen in a browser with the starting character only. Not tested: lifelike characters, a phone. No speed check.
- Code: beta/heartbeat.js (new), beta/scenes.js, beta/red-room.js. Test: beta/tests/heartbeat.mjs. Branch: beta-v6.37.0-heartbeat. To go back: V6.36.5.

## V6.36.5 · Soft Light
- The first person scenes ("Grab and throw" and the other three in Animation test): she is lit as in a photo studio. One big warm lamp beside your eyes and soft light all round, so skin looks like skin and bumps are smoothed; the red only draws her outline. Before, hard red light from the sides showed every flaw.
- The room, the window and the Red Dream button are as they were. No extra lights: the same ones, set differently.
- Seen in a browser with the drawn starting character only. Not tested: lifelike characters, a phone. No speed check.
- Code: beta/red-room.js (numbers in SOFT). Branch: beta-v6.36.5-soft-light. To go back: V6.36.4.

## V6.36.4 · Closing Eyes
- "Grab and throw" (Animation test): the fade of V6.36.3 came too early and is gone. Now the picture closes like eyelids, black from the top and the bottom, starting when she crouches to jump on the bed and shut as she pushes off. Then Again and Done.
- For characters not marked 18+ there is no jump onto the bed, as before: there the lids close as she stops in front of it.
- Not tested on a phone. Code: beta/scenes.js. Branch: beta-v6.36.4-closing-eyes. To go back: V6.36.3.

## V6.36.3 · Fade Out
- "Grab and throw" (Animation test): the picture fades to black on her last steps to the bed, before she is close to you. The scene ends there, with Again and Done on black.
- The part on the bed no longer plays in this scene. It is kept in the code (FADE in beta/scenes.js) and unchanged in Text to Animation.
- Not tested on a phone. Code: beta/scenes.js. Branch: beta-v6.36.3-fade-out. To go back: V6.36.2.

## V6.36.2 · Free Camera
- In Text to Animation (where FBX files are uploaded), once a motion plays and the card is folded into the slim bar, the camera is free: one finger turns all the way round her, two fingers zoom and move, a double tap goes back. It no longer springs back, and the view stays from one motion to the next.
- Everywhere else the camera is as it was. Opening the card or closing it gives the normal camera back.
- Not tested on a phone. Code: beta/free-cam.js. Branch: beta-v6.36.2-free-camera. To go back: V6.36.1.

## V6.36.1 · Body Studio Fast
- Fixed: the app became very slow with a changed body. The page measured her and mixed the shapes itself, in script, and did it all again at every start.
- Now a second processor core does it, in compiled code. The page only copies the finished points. Measuring a character of 60,000 points went from seconds to a quarter of a second here, one mix takes 2 ms, and the page doesn't wait for either.
- The finished body is saved. At the next start she simply has it, at once, with nothing to calculate. A few seconds after the studio closes, the worker ends and its memory is free again.
- Only the part of her that can change goes to the graphics chip again. Dials and camera make nothing new in every picture.
- Same bodies as before: compared point by point on two characters. Only the light on mixed shapes is slightly more exact.
- The first start with a character shaped in V6.36.0 makes her body once more, in the background, and then keeps it.
- Tried at phone speed in a browser with characters of 60,000 and 234,000 points, also without compiled code. Not on a phone.
- Code: beta/body-studio.js, beta/body/worker.js, tools/body. Branch: beta-v6.36.1-body-studio-fast. To go back: V6.36.0.

## V6.36.0 · Body Studio (TEST)
- New in the wardrobe, right under Jiggle physics: **Body Studio**. Shape her body while you look at her: nine dials (weight, muscle, hips, glutes, thighs, legs, calves, waist, bust) and seven looks, from Athletic to Squat season to Heavy. Her clothes move along.
- She keeps most of the screen: one low card with a row of dials and a ruler to slide. Pick a dial and the camera glides to that part. One finger turns her all the way round, two fingers zoom and move, a double tap goes back to the start. Hold "Before" to see her as she was.
- Kept per character, and put back a moment after she is on stage.
- Only for characters marked 18+, never Shibu, like Jiggle physics.
- The shapes come from Anny, an open model of real adult bodies (beta/body/LICENSE-anny.txt). They are fitted to each character the first time (a few seconds).
- Tried in a browser with a free test character. Not tested: Sam's own characters, any phone. No speed check.
- Known: Jiggle physics and the hand's distance to her body are still measured on her original shape.
- Code: beta/body-studio.js, beta/body/. Branch: beta-v6.36.0-body-studio. To go back: V6.34.9.

## V6.34.9 · Shoulders Back (TEST)
- An exact copy of V6.34.5: pushing her body moves her 40 % less, and pushing a shoulder turns her a little.
- Known: on Sam's characters the shoulder bone may stick out while she turns.
- Branch: beta-v6.34.9-shoulders-back. To go back: V6.34.8.

## V6.34.8 · Sway Again (TEST)
- An exact copy of V6.34.4: pushing her body and hips, at full size. Sam: arms and hips didn't work in V6.34.7.
- Branch: beta-v6.34.8-sway-again. To go back: V6.34.3.

## V6.34.7 · Smaller Sway (TEST)
- V6.34.4 again, with 40 % less movement when you push her body.
- Out: the shoulder push of V6.34.5 (her shoulder bone stuck out) and the test button of V6.34.6.
- Hands, head and fist as they were.
- Looked at in a browser with Shibu. Not tested: Sam's own characters, any phone.
- Code: beta/hold-sway.js. Branch: beta-v6.34.7-smaller-sway. To go back: V6.34.4.

## V6.34.6 · Shoulder Switch (TEST)
- A button on the right of the main screen: "Shoulders on / off". It switches the shoulders from body scans (V6.28.14 and later), and only those, to see whether they make her shoulder bone stick out. Kept per character. The hips and everything else stay as they are.
- It is only there for characters that have this feature: marked 18+, not Shibu, and Body shape on in the studio.
- Tested in a browser with a stand-in character. Not tested: Sam's own characters, any phone.
- Code: beta/hip-shape.js. Branch: beta-v6.34.6-shoulder-switch. To go back: V6.34.5.

## V6.34.5 · Shoulder Turn (TEST)
- Pushing her chest or waist moves her 40 % less than before.
- Push one of her shoulders and she turns: that shoulder goes back, the other comes forward. Pull it outward or toward you and it comes forward. Her feet stay planted, she keeps looking at you, and she turns back when you let go.
- Hands, head and fist are untouched.
- Looked at in a browser with Shibu. Not tested: Sam's own characters, any phone.
- Code: beta/hold-sway.js. Test: beta/tests/hold-sway.mjs. Branch: beta-v6.34.5-shoulder-turn. To go back: V6.34.4.

## V6.34.4 · Sway (TEST)
- New: push her shoulder, chest or waist with your finger. Her upper body gives way, her hips shift, her knees bend a little, and she swings back. Her feet stay where they are. However hard you push, it ends at a soft limit.
- Push sideways, up the screen (away from you) or down (toward you). High up her back bends more, low down her hips go more. Her torso is one piece: anywhere on it pushes her upper body.
- Dragging on her torso no longer turns the camera; drag beside her for that. A short tap is still a tap.
- Hands, head and fist are untouched. Only where she stands and talks with you.
- Looked at in a browser with Shibu, six pushes. Not tested: Sam's own characters, any phone.
- Code: beta/hold-sway.js, beta/start.js (hold-hands.js and hold-head.js: only shared parts). Test: beta/tests/hold-sway.mjs. Branch: beta-v6.34.4-sway. To go back: V6.34.3.

## V6.34.3 · Shoulder Stop (TEST)
- Her hand can't be pulled above her shoulder any more: it slows down and stops just below it. V6.34.1 had loosened that by letting her hand slip out later, to leave time for the fist.
- Everything else is V6.34.2.
- Looked at in a browser with Shibu, both hands. Not tested: Sam's own characters, any phone.
- Code: beta/hold-hands.js. Branch: beta-v6.34.3-shoulder-stop. To go back: V6.34.2.

## V6.34.2 · Soft Stop (TEST)
- Pull her hand toward her body: it lifts a little over her and stops in front of her middle. That's as far as it goes, at any height, both hands. The collision code of V6.34.1 is out; nothing about her body is worked out any more.
- Head and fist are untouched.
- Looked at once in a browser with Shibu, both hands. Not tested: Sam's own characters, any phone.
- Code: beta/hold-hands.js (path, guide), beta/contact.js, beta/start.js. Branch: beta-v6.34.2-soft-stop. To go back: V6.34.1.

## V6.34.1 · Softer Hands (TEST)
- Back to V6.34.0; V6.35.0 is out (the arm behind her back, looking at her hand, the early fist). Numbering stays in 6.34.
- Push her hand toward her body and it slides around the front of her. Never through her, never behind her back.
- Pull her hand and hold it for over 3 seconds: she makes a fist.
- New: her head. Move it with your finger; it follows a little, stops softly and springs back. Stroke her: someone close closes her eyes and leans in, a friend smiles, a stranger moves away. A short tap on her head is still a tap.
- Her hand no longer jumps when you take it: the app's own arm protection and the hold rule worked on the same arm at once.
- Her eyes don't go to your hand any more. All of it only where she stands and talks with you.
- Tested in a browser with Shibu. Not tested: Sam's own characters, any phone. No speed check, as Sam asked.
- Code: beta/hold-hands.js, beta/hold-head.js, beta/contact.js, beta/start.js. Tests: beta/tests/hold-hands.mjs, hold-head.mjs. Branch: beta-v6.34.1-softer-hands. To go back: V6.34.0.

## V6.35.0 · Around Her (TEST)
- Her hand doesn't go into her body any more, it goes around it: in front of her, or behind her back when her hand hangs beside or behind her hip. Her shoulder turns with it and she resists.
- The second and third time you play with her hand and keep holding it, she looks at it for a moment, then at you, brows up. The first time she just lets it happen; after the third she doesn't look again until you have left her hand alone for 25 seconds. No words yet.
- The more tension on her arm, and the longer it lasts, the more her hand closes, up to a fist. Her hand slips out later than before, so there is time for it.
- Only where she stands and talks with you. In no game, room, scene or menu.
- How it stays light: her torso is measured once per character as a stack of ovals; after that it is a few sums, and nothing at all while you don't hold her hand.
- Tested in a browser with Shibu. Not tested: Sam's own characters, any phone. No speed check, as Sam asked.
- Code: beta/hold-hands.js, beta/contact.js (outline), beta/start.js. Test: beta/tests/hold-hands.mjs. Branch: beta-v6.35.0-around-her. To go back: V6.34.0, or V6.33.1 for none of it.

## V6.34.0 · Hold Hands (TEST)
- Take her left or right hand with your finger and pull. Pull gently and she comes along and leans in; pull hard and she holds back; yank it and she is startled; pull much too far and her hand slips out. Let go and she returns to what she was doing.
- How far she comes along depends on how well you know each other. A stranger holds back early, someone close leans in. Anger makes her hold back sooner.
- Her feet stay where they are: her hips shift, her knees give way and her back follows. She goes on talking and moving with the rest of her body.
- Only her hands. A drag anywhere else still turns the camera, a short tap on a hand is still a tap. Off during dances, karaoke, pool, scenes and big moves.
- Not in it yet: words about it, taking a step when you pull far, holding both hands at once.
- Tested in a browser with Shibu. Not tested: Sam's own characters, any phone. With `?nohold` in the address it is off.
- Code: beta/hold-hands.js, beta/start.js. Test: beta/tests/hold-hands.mjs. Branch: beta-v6.34.0-hold-hands. To go back: V6.33.1.

## V6.33.1 · Steady Aim
- Pool: the moment you touch the cue to pull it, the aim is locked until you let go. Before, a thumb that slipped sideways or up turned the shot, and the last soft bit of your aiming could still arrive during the pull.
- To aim, swipe anywhere on the table left of the cue, or tap a ball, as before. Sliding back up still cancels the shot.
- Code: src/pool/game.js, src/pool/grip.js (built into beta/pool/pool.js), beta/pool-host.js. Test: beta/tests/pool-grip.mjs. Branch: beta-v6.33.1-steady-aim. To go back: V6.33.0.

## V6.33.0 · Playful No
- Tap a character too often who knows you well (level 8 and up), and she no longer kicks you. She leans in, wags her finger and says a playful "no, no, no", annoyed but not angry. Ten lines, never the same twice in a row. The finger starts together with her voice.
- Below level 8 she still kicks. Being really rude in the chat can still end in a kick at any level.
- Code: beta/playful-no.js, beta/gestures/no.json (Sam's animation), beta/start.js. Branch: beta-v6.33.0-playful-no. To go back: V6.32.7.

## V6.32.7 · No Buttons
- The two buttons for testing the kisses are out again. The kisses stay as they are now: eyes closed in time, "Mwah" in both.
- Code: beta/start.js, beta/kiss-test.js (removed). Branch: beta-v6.32.7-no-buttons. To go back: V6.32.6.

## V6.32.6 · Mwah
- The big kiss where it goes dark has the "Mwah" as well now, the moment the screen is black. The other one had it already.
- Code: beta/start.js. Branch: beta-v6.32.6-mwah. To go back: V6.32.5.

## V6.32.5 · Eyes First
- The two big kisses: her eyes close while the camera is coming closer. Before, they stayed open until it was almost at her face. Everything else about them is the same, also when they open again.
- FOR TESTING, comes out again: the buttons "Kiss 1" (it goes dark) and "Kiss 2" (she takes the camera), only for characters whose 18+ switch is on, like the kisses. To take them out: beta/kiss-test.js and its import in beta/start.js.
- Code: beta/start.js, beta/kiss-test.js. Branch: beta-v6.32.5-eyes-first. To go back: V6.32.4.

## V6.32.4 · Daily Again
- Relationship page: the tap for testing poses is out again. A tap on her shows the next thing she says, as before, and her pose changes once a day.
- Code: beta/profile.js. Branch: beta-v6.32.4-daily-again. To go back: V6.32.3.

## V6.32.3 · Arms Down
- Relationship page: the pose with both arms over her head is gone, for every character. It showed the shoulder joints. Pictures already taken in it aren't shown any more.
- Code: beta/cover-poses.js. Branch: beta-v6.32.3-arms-down. To go back: V6.32.2.

## V6.32.2 · Same Size
- Relationship page: she fills the top now. In every pose she is about equally big and begins equally close to the top edge, whatever her body or hair. Arms stretched out wide make her a little smaller, so they stay on the page.
- Code: beta/cover-shot.js, beta/profile.js. Test: beta/tests/profile.mjs. Branch: beta-v6.32.2-same-size. To go back: V6.32.1.

## V6.32.1 · New Poses
- Relationship page: six new poses by Sam (7, 8, 9, 10, 12 and 13 from My poses) join the daily ones.
- The pose with the tilted head and a hand on her hip is gone, for every character. It didn't suit some bodies. Pictures already taken in it aren't shown any more.
- Poses seen from low down or lying (new 9, 12 and 13, and two older ones) are only for characters whose 18+ switch is on. Never Shibu.
- FOR TESTING, comes out again: a tap on her picture shows the next pose, with its number. Test pictures aren't kept. To take it out: the TEST block in beta/profile.js.
- Code: beta/cover-poses.js, beta/profile.js, beta/start.js. Test: beta/tests/profile.mjs. Branch: beta-v6.32.1-new-poses. To go back: V6.32.0.

## V6.32.0 · Last Chorus
- The dancing game does much less work, above all in the last part of a song. It looks and sounds the same.
- The three built-in songs are recordings now. Before, a synthesizer made them live, note by note, during the whole song, on every quality setting: 8 % of a processor core at the start, 14 % in the last chorus (measured on a computer; now 1 to 2 %). The page itself has about a third less to work out in the last chorus. The recordings come from that same synthesizer, without loss. The first time a song is played it is loaded (about 9 MB, then it stays on the phone); until it is there the live one plays.
- The light beams are only drawn where there is light. The mirror ball and the fever glitter no longer make over a thousand objects in every picture, which the phone had to clean up.
- Her photo in the middle of a song stays on the graphics chip and is developed afterwards.
- The rest of the app, already faded out, no longer blurs the picture behind it during a song.
- Not tested: any phone.
- Code: beta/song-press.js, beta/party-light.js, beta/shot-later.js, beta/songs, tools/songs (all new), song-ready.js, smooth-taps.js, note-core.js, dance-ahead.js, start.js. Test: beta/tests/last-chorus.mjs. Branch: beta-v6.32.0-last-chorus. To go back: V6.31.1.

## V6.31.1 · Light Key
- The games menu does less work, and looks and moves the same.
- Opening: the graphics chip prepares its programs beside the page instead of holding it up. Unlocking the heart: everything inside is ready beforehand, nothing is loaded in the middle of it.
- In every picture: springs and objects that have come to rest cost nothing, and the page is only told what changed. The lock and the microphone are drawn in fewer pieces. The lock's shape is only worked out for those who have it.
- Not tested: any phone.
- Code: beta/game-hub.js, src/hub/objects.js, src/hub/secret.js. Branch: beta-v6.31.1-light-key. To go back: V6.31.0.

## V6.31.0 · Her Key
- Games menu: a new card, "Eve's Secret" (always with her own name). A heart-shaped lock in 3D with a key on a chain. "Unlock it": the key turns, the heart opens like a locket, inside is a note for you.
- It is only there with characters whose own 18+ switch (Cast) is on. With everyone else, and always with Shibu, the menu is exactly as before.
- It works in both layouts (all games on one screen, and your two latest sharing the big place) and in light and dark. New, it has the big place until you opened it once with her; then it is a small card.
- "Go to her" closes the menu for now. Its scene comes later: window.__hubSecret = { open() }. Who gets the card is decided in one place, secretOn() in beta/game-hub.js.
- Not tested: any phone.
- Code: beta/game-hub.js, src/hub/secret.js (new), src/hub/objects.js. Test: beta/tests/game-hub.mjs. Branch: beta-v6.31.0-her-key. To go back: V6.30.0.

## V6.30.0 · Clear View
- Text to Animation: as soon as a motion plays, the card folds into one slim bar and she has the whole screen; the buttons at the top step aside too. In the bar: stop or play, the motion's name, one back, one on, and the arrow that brings the card back.
- By hand: swipe down on the top of the card to fold it, swipe up on the bar or tap the name to open it.
- Between two motions the picture stays whole: the camera no longer comes closer each time one ends.
- Code: beta/text-motion.js. Branch: beta-v6.30.0-clear-view. To go back: V6.29.1.

## V6.29.1 · On Repeat
- Text to Animation: a small repeat button beside "Done". On (as it is at first), a motion plays round and round; tap the motion again to stop it. Off, it plays once, as before. Switched off in the middle, she finishes her round. "Done" does the same.
- Where the end of a motion isn't its beginning, she moves back to the start in a short, soft way instead of jumping. The motion itself is unchanged.
- Code: beta/text-motion.js. Test: beta/tests/my-poses.mjs. Branch: beta-v6.29.1-on-repeat. To go back: V6.29.0.

## V6.29.0 · FBX Preview
- Text to Animation: "+ Upload FBX", first in the list. Choose a file and whoever is on stage plays its movement at once. It stays in the list like any other motion, so the pose editor can open it too and "Moment" goes to any place in it.
- Works with skeletons from Mixamo, Unreal, Blender, 3ds Max, VRoid and SMPL, whichever way is up and however big. A walk becomes a walk on the spot. The first 59 seconds of a longer one. Only the movement is used, not the body, clothes or face in the file.
- The file is read next to the app, on its own core, and never leaves the phone.
- Tested with two real Mixamo files and with made-up skeletons for the other kinds. Not tested: any phone.
- Code: beta/fbx-motion.js, beta/fbx/worker.js, src/fbxmotion (new), beta/text-motion.js, src/vendor/FBXLoader.js. Test: tests/fbxmotion.mjs. Branch: beta-v6.29.0-fbx-preview. To go back: V6.28.23.

## V6.28.23 · Clean Notes
- "Grab and throw" is a fight move. Notes around it that made it read as something else are gone, from the code and from this list. One walk of "Thrown" is now called "extra" inside too, as on its button.
- Only words changed: every scene moves as before, and plays its part on the bed for the same characters as before.
- Code: beta/scenes.js, beta/scenes/throw.json, beta/text-motion.js, tools/scenes/bake.py. Test: beta/tests/scenes.mjs. Branch: beta-v6.28.23-clean-notes. To go back: V6.28.22.

## V6.28.22 · Advanced Animations
- Text to Animation: "Grab and throw" can now be chosen like any other motion, under "Advanced: Grab throw": in the list, and as a start in Poses and My poses. The pose editor opens it on its last keyframe; "Moment" goes to any other.
- It is the stored movement: she stays on her spot, what happens on the bed is brought down to the floor, and what the scene works out on top (fingers, hand on her own hip, hands and knees on the bed) is not in it.
- The scene itself is unchanged.
- Tested in a browser with Shibu, with both endings. Not tested: Sam's characters, any phone.
- Code: beta/text-motion.js, beta/pose-editor.js (other files: version only). Branch: beta-v6.28.22-advanced-animations. To go back: V6.28.21.

## V6.28.21 · Hand Meets Hip
- "Grab and throw", the pose after the throw: her hand now lies on her own hip, on every character. Before, it stopped at the same place for everyone: inside wide hips, in the air beside slim ones.
- The body decides, not the clothes. Only clothes that lie close (jeans, a sweater, up to about 3.5 cm) count as her, so the hand doesn't sink into them; skirts and coats don't.
- The pose, its timing and its height are the same. The whole arm goes to the new place in one movement, the palm lies flat, every finger bends until it touches, and coming and going the hand passes around a wide hip instead of through it.
- Measured once while the picture is still black. Afterwards it is one arm and twelve finger joints per picture (0.02 ms on the test computer).
- Tested in a browser with Shibu, five smooth dummies (slim, wide, very wide, tall, short arms) and one of them as an imported GLB: the wrist and fingers have no jolt the old movement didn't have. Not tested: Sam's characters, any phone. "Thrown", the older scene, is unchanged.
- Code: beta/scene-hip.js (new), beta/scenes.js, beta/scene-contact.js. Test: beta/tests/scenes.mjs. Branch: beta-v6.28.21-hand-meets-hip. To go back: V6.28.20.

## V6.28.20 · Own Bones
- Fixed: Body shape changed the skeleton of the upper body. It moved the shoulder joints to where a scanned person has them and lifted the collarbones, so slim characters built with their arms straight out (Eve) got broad shoulders and arms standing off. It now only reads the bones and never moves one.
- The skin is measured from her own shoulder joint too, not from the scan's: right bones alone still left the skin broad.
- With her arms hanging (up to 25 degrees) she looks exactly as the artist made her. The improvement comes in as she lifts them, fully from 70 degrees, and the learned corrections are gentler (a third) because they dented slim chests.
- Gone with it: the elbow that made up for the lifted shoulder. Her hands are always exactly where the animation puts them.
- What it costs: with the arms straight up, the shoulders don't lift by themselves any more. The hips are not touched.
- Tested in a browser with test characters (athletic, slim, slim with arms straight out and shoulder joints 2.5 and 5.5 cm off, one cut in pieces): every bone the same with the switch on and off, and the same width standing. Not tested: Sam's characters (Eve only from his pictures), any phone. No speed check, as Sam asked.
- Code: src/scanshoulder.js, src/shoulder-core.js, src/shoulder-fit.js, beta/shoulder/worker.js, beta/hip-shape.js. Branch: beta-v6.28.20-own-bones. To go back: V6.28.19.

## V6.28.19 · Clean Front
- Fixed: the hip shaping stretched the crotch. The front and the crotch now move exactly as they did before the hip shaping existed (V6.28.12).
- The glutes and the outer hips are not touched: every measured point there has the same numbers as in V6.28.15 (checked on two versions of the test character). The blend between the two sits in the strip between the legs.
- Tested in a browser with one test character in leggings, squat, half squat and toe touch. Not tested: Sam's characters, any phone. No speed check, as Sam asked.
- Tried and thrown away: fixing the crotch to the pelvis, or moving it halfway with the legs. Both made hard folds and gashes in the groin.
- Code: src/hipshape.js (untouched), beta/hip-shape.js. Branch: beta-v6.28.19-clean-front. To go back: V6.28.18.

## V6.28.18 · Glutes Back
- A copy of V6.28.15. V6.28.16 Hands Off is taken back completely: it kept the front still, but damaged the shape of the glutes, which Sam wants as they were.
- So the open problem from before is back too: the hip shaping bends the front and the crotch. The next attempt must leave the glutes exactly as they are here.
- V6.28.17 belongs to another chat and was not online when this was released: put it on top of this version, not on V6.28.16.
- Code: src/hipshape.js, beta/hip-shape.js. Branch: beta-v6.28.18-glutes-back. To go back: V6.28.15 (the same).

## V6.28.16 · Hands Off
- Fixed: the hip shaping (since V6.28.12) also bent the front and the crotch, and pulled that area apart when the legs opened. It now does exactly nothing there: the front, the crotch and everything between the legs stay as the artist made them, in every pose.
- The glutes, the outer hips and the back of the thighs keep their shape. It fades out softly towards the inner thighs.
- Tested in a browser with one test character in leggings, squat and toe touch, against the original without Body shape. Not tested: Sam's characters, any phone. No speed check, as Sam asked.
- Code: src/hipshape.js (behind), beta/hip-shape.js. Branch: beta-v6.28.16-hands-off. To go back: V6.28.15.

## V6.28.15 · Whole Skin
- Fixed: with Body shape on, the skin tore at the shoulders, chest and neck, even standing still. My mistake in V6.28.14: each piece of a model (skin, top, sleeves, neck) was fitted by itself, so the edges where pieces meet moved apart. Pieces that shared one material could even read each other's numbers.
- Now all pieces are fitted together as one body, and points on the same spot always move the same. The effect fades out softly towards the neck, waist and middle instead of stopping at a line.
- Characters whose pieces only know their own few bones now get the shoulders too (before: "no skin around her shoulders").
- Tested in a browser with one test character built in four ways (whole, cut in 12 pieces, pieces with separate skeletons, pieces sharing one material) and a badly rigged one, at rest and with arms front and up: no tears. No speed check, as Sam asked. Not tested: Sam's characters, any phone.
- Code: src/shoulder-fit.js, src/scanshoulder.js, src/shoulder-worker.js, beta/shoulder/worker.js. Branch: beta-v6.28.15-whole-skin. To go back: V6.28.13 (without shoulders).

## V6.28.14 · Body Shape
- Shoulders: when her arms move, shoulders, armpits and upper back now follow real bodies. Twist runs down the upper arm instead of wringing the shoulder, the collarbone lifts with the arm, and the arm turns around the right place even when the model's own joint is off.
- The shapes come from Meta's Momentum Human Rig (Apache 2.0), learned from body scans, and are fitted to each character by itself. The fitting runs on a second core for some seconds after she loads; until then she moves as before.
- One switch for hips and shoulders: "Hip shape" in the physics studio is now **Body shape**. Same rule as before: only characters marked 18+, never Shibu, on by default, independent of Jiggle physics. A choice already made for Hip shape is kept.
- New test moves there: Arms front, Arms up, Press, Pulldown. After an arm move the five cameras look at her shoulders.
- Her hands stay close to where the animation puts them near her face, and exactly in karaoke and the first person scenes, as far as her arm reaches: the elbow makes up for the lifted shoulder.
- Tested in a browser with one test character in a good and a badly rigged version. Sam asked for no speed check this time, so none was made. Not tested: Sam's characters, karaoke, the first person scenes, any phone. Not included: the pool table.
- Code: src/scanshoulder.js, src/shoulder-core.js, src/shoulder-fit.js, src/shoulder-worker.js, beta/shoulder (new), beta/hip-shape.js, beta/workout.js, beta/smart-jiggle.js, beta/start.js, beta/index.html; test page and data preparation: tools/shoulder-lab. Branch: beta-v6.28.14-body-shape. To go back: V6.28.13.

## V6.28.13 · Calm Head
- First person scenes: your finger turns your head 60 % less far in every direction (24 degrees to the sides, 16 up, 14 down; before 60, 40, 35), and it goes there and back slower and softer. Sam got dizzy from the old one.
- Everything else is V6.28.12 Hip Shape, untouched.
- Code: beta/scene-head.js (numbers only). Test: beta/tests/scenes.mjs. Branch: beta-v6.28.13-calm-head. To go back: V6.28.12.

## V6.28.12 · Hip Shape
- When she bends, squats or sits, her hips, butt and upper thighs stay round and athletic instead of going flat or getting an edge. In every animation on the main stage, for any character, with nothing set up by hand. Standing straight she looks as before. Knees, elbows and shoulders are unchanged.
- New third section in the physics studio (wardrobe, Jiggle physics, Studio): **Hip shape**, with five cameras of its own (Whole, Side, Angle, Behind, Close-up), two test moves (Toe touch, Squat) and its own switch, kept per character. It is separate from Jiggle physics: turning that off leaves Hip shape as it is.
- Same rule as the body physics: only for characters marked 18+, never for Shibu.
- Fixed on the way: characters without a single hair, chest or cloth bone got no body physics at all, and the studio's cameras stood still for them.
- Tested in a browser with one test character in a good and a badly rigged version, together with Body Mass and Smart Jiggle. Not tested: Sam's characters, any phone. Not included: the pool table, which draws her on its own.
- Code: src/hipshape.js, beta/hip-shape.js, beta/workout.js (new), beta/smart-jiggle.js, beta/start.js, beta/index.html; test page: tools/hip-lab. Test: beta/tests/workout.mjs. Branch: beta-v6.28.12-hip-shape. To go back: V6.28.11.

## V6.28.11 · Free Head
- In all first person scenes your finger turns your head: up, down, left, right and everything between. The scripted camera runs on underneath, the turn is added to it. It gets heavier toward the end of what a neck can do (60 degrees to the sides, 40 up, 35 down), stays while you hold it, and springs back to the script when you let go.
- The scenes themselves are unchanged. If nobody touches the screen, the picture is exactly the old one.
- Tested in a browser with real touches at six moments. Not tested: any phone.
- Code: beta/scene-head.js (new; `NECK` and `FEEL` hold the limits and the speed), beta/scenes.js. Test: beta/tests/scenes.mjs. Branch: beta-v6.28.11-free-head. To go back: V6.28.10.

## V6.28.10 · Climb On
- "Grab and throw", getting on the bed: a new move, chosen by Sam from an MP4 first. She steps in and leans on her hands, one knee goes onto the bed, then the other, she crawls up and settles with both hands on your chest. The leg swing is gone.
- The whole move was made by the app's NVIDIA engine from where she stands at the bed; only what touches something was held still afterwards. The places are in `touch` in toss.json, and scene-contact.js fits them to her size.
- The little jolt of the camera at the end is gone, because nothing drops any more. Everything before the bed is unchanged.
- Tested with a figure of boxes in two sizes only. Not tested: lifelike characters, any phone.
- Code: beta/scene-contact.js, beta/scenes.js, beta/scenes/toss.json, tools/scenes/climb.py and settle.py (new). Test: beta/tests/scenes.mjs. Branch: beta-v6.28.10-climb-on. To go back: V6.28.9.

## V6.28.9 · Real Weight
- "Grab and throw", climbing on: she no longer flies. One knee goes onto the mattress and stays there, she leans on both hands, the other leg comes over, the other knee goes down, she sits, and both hands push on your chest.
- Why it looked like flying: the bed was taken to be equally high everywhere, taller characters stopped inside its edge, and there was nothing under her. Now everything that carries her is worked out from her own size, and your own body lies on the bed, dark.
- She stops in front of the bed at any height. The other scenes are unchanged.
- Tested with a figure of boxes in two sizes only. Not tested: lifelike characters, any phone.
- Code: beta/scene-contact.js (new), beta/scenes.js. Test: beta/tests/scenes.mjs. Branch: beta-v6.28.9-real-weight. To go back: V6.28.8.

## V6.28.8 · Back Again
- "Grab and throw", climbing on: the move of V6.28.6 is back, exactly. Sam found the bike leg of V6.28.7 worse.
- Branch: beta-v6.28.8-back-again.

## V6.28.7 · Bike Leg
- "Grab and throw", climbing on: the legs move as on a bike. The first knee goes straight up onto the bed and stays there; before, it lifted and moved about again. Then the other leg makes one wide half circle over you and comes down on your other side. Where she ends up is the same.
- Code: beta/scenes/toss.json, tools/scenes/mount.py, beta/scenes.js (version only). Branch: beta-v6.28.7-bike-leg. To go back: V6.28.6.

## V6.28.6 · Both Hands
- "Grab and throw", the last part: a calm camera, so the move can be read. You roll onto your back early, while she still comes closer, and lean up against the pillow; from there the picture stands still, wide enough for all of her, with one slow tilt and no zooming, shaking or blur.
- No fist any more: she holds your shoulders down with both hands and stays there, breathing. An even pose to go on from.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/mount.py. Branch: beta-v6.28.6-both-hands. To go back: V6.28.5.

## V6.28.5 · Pinned
- "Grab and throw" goes on: when she has stopped at the bed she comes at you with a fighter's full mount. A knee on the bed, the other leg swings over you, her hand turns you onto your back, her weight drops with a jolt, and she holds you down with one hand, the other one a fist beside her head. It ends there; no punches yet.
- The bed has one height for everyone, so where she kneels and sits is worked out from her own size.
- Tested with a plain figure of boxes only. Not tested: lifelike characters, any phone.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/mount.py (new). Test: beta/tests/scenes.mjs. Branch: beta-v6.28.5-pinned. To go back: V6.28.4.

## V6.28.4 · First Step
- "Grab and throw": from the hand on her hip she no longer comes to attention before she walks. Her weight shifts, the foot behind swings straight through into a full stride, and the hand slides off the hip into the swing of her arms. Made by the app's own engine between the pose and the recorded walk. Everything else is unchanged.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/ready.py, chase.py, walk.py. Branch: beta-v6.28.4-first-step. To go back: V6.28.3.

## V6.28.3 · Hand On Hip
- "Grab and throw": in the pause after the throw she stands with one hand on her hip, the other arm hanging loose; before, both arms were held up stiffly. The hand comes off as her foot lifts, and that step already leads into the walk. The stop between the pose and the walk is gone.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/ready.py, chase.py. Branch: beta-v6.28.3-hand-on-hip. To go back: V6.28.2.

## V6.28.2 · Ready Stance
- "Grab and throw" goes on: out of the throw she sets her feet wide apart, ready like a fighter, and pauses. Then she steps together, walks up to the bed on the recorded walk, a tenth faster than the first time, slows down and stops. You keep watching her lying on your side.
- The stance is like State 2 of her conversations, but made by the app's own engine (NVIDIA Kimodo): the Ubisoft recordings may not be used to build new clips.
- Everything up to the throw is unchanged, and so are the other scenes.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/ready.py and chase.py (new), beta/start.js.
- Branch: beta-v6.28.2-ready-stance. To go back: V6.28.1.

## V6.28.1 · Grab And Throw
- Animation test: "Grab and throw" goes on from "The grab". She gathers herself, turns with her whole upper body and throws you onto the bed behind her; you swing along in her hand and see it open. No flip: you look at her all the way. You bounce twice on the bed and end lying on your side, so you see her sideways, as from a pillow.
- Slow until the lift, then faster into the throw, and slower again.
- The other three scenes are unchanged.
- Code: beta/scenes.js, beta/scenes/toss.json, tools/scenes/grab.py, beta/start.js. Test: beta/tests/scenes.mjs.
- Branch: beta-v6.28.1-grab-and-throw. To go back: V6.28.0.

## V6.28.0 · The Grab
- Animation test: a new scene, "The grab". The same walk as "Walk to me"; just before she has quite stopped, her hand comes for your neck at the same slow speed, the fingers open one after the other and close, and she lifts you a little (about 20 cm). The camera hangs in her hand and looks at her. It ends there, without a throw.
- Both her feet stay where they are while the walk goes over into the grab; then she steps in.
- "Walk to me" and "Thrown" are unchanged.
- Code: beta/scenes.js, beta/scenes/grab.json, tools/scenes/grab.py (new), beta/start.js. Test: beta/tests/scenes.mjs.
- Branch: beta-v6.28.0-the-grab. To go back: V6.27.2.

## V6.27.2 · Locked Step
- "Walk to me": where the start goes over into the walk, the foot she stands on slid about 4 cm sideways. It stays in its place now. Nothing else changed.
- V6.27.1 had the number but not the repaired walk; don't go back to it.
- Code: tools/scenes/walk.py, beta/scenes/walk.json. Branch: beta-v6.27.2-locked-step. To go back: V6.27.0.

## V6.27.0 · Walk To Me
- Animation test: a new scene, "Walk to me". She stands, starts to walk, comes close to you, stops and stands. Only the recordings of Pool Night, at 70 % of their speed, with her way through the room slowed by the same amount. No foot is held, no head turned, and the camera has no shake.
- The regular feminine walk only. "Thrown" is unchanged; its choice of walks is now under its own button.
- Code: beta/scenes.js, beta/scenes/walk.json, tools/scenes/walk.py (new), beta/start.js. Test: beta/tests/scenes.mjs.
- Branch: beta-v6.27.0-walk-to-me. To go back: V6.26.0.

## V6.26.0 · First Person
- Animation test: a new button under the red lamp plays "Thrown", a scene in which you are the camera. In the red room she walks up to you, takes you by the throat, lifts you, spins and throws you onto the bed behind her. You see her finish the move, she walks after you and stops with a hand on her hip. Again and Done at the end, Close at any time.
- Two walks to choose from, both from Pool Night: Feminine and Extra.
- The grab, the throw and the last pose are made by the app's own engine (NVIDIA Kimodo), now through key poses at given seconds. Her fingers open one after the other as the hand comes, and close from the little finger.
- While she holds you the camera hangs in her real hand, so it fits every character's arms. With "Reduce motion" the camera doesn't roll over.
- Red room: for scenes it is dark all around, and her light and shadow walk with her. Red Dream itself looks the same.
- Not tested: characters other than Shibu, and any phone.
- Code: beta/scenes.js, beta/scenes/throw.json, tools/scenes (new), beta/red-room.js, beta/start.js, tools/text-to-motion. Test: beta/tests/scenes.mjs.
- Branch: beta-v6.26.0-first-person. To go back: V6.25.0.

## V6.25.0 · One Stamp
- The track, the notes, the flashes, the combo and the score are now painted together by the graphics chip, from pictures made before the song. Before, every flash and every combo step was built by the page again, and more of it the higher the combo got. The look is the same.
- Everything a song needs is ready before the first beat; nothing loads for the first time in the middle of it.
- Dance Ahead is on for everyone (the switch stays). The last complete set of dances is kept until all five new ones are done.
- Low: nothing heavy runs during a song. With new jiggle settings she dances with the last set until the new one is ready, and that starts with the next song; a character without prepared dances dances without body physics.
- Phones without WebGL2 on a second core keep the way it was painted before.
- Code: beta/note-paint.js, song-ready.js, digits.js (new), note-core.js, note-core-worker.js, dance-ahead.js, smart-jiggle.js, start.js. Branch: beta-v6.25.0-one-stamp. To go back: V6.24.2.

## V6.24.2 · Whole Glow
- Fixed: pulling the relationship page down showed a hard cut again, in white and black mode. The speed work of V6.23.0 had taken the glow's own graphics layer away, and Safari paints nothing above a scrolling page without one.
- Code: beta/profile.js. Branch: beta-v6.24.2-whole-glow. To go back: V6.24.1.

## V6.24.1 · Dark Glow
- Relationship page, black mode: pulling it down shows her color above the edge, fading out slowly, as in white mode. Before, it turned black almost at once. White mode and the page at rest are unchanged.
- Code: beta/profile.js. Branch: beta-v6.24.1-dark-glow. To go back: V6.24.0.

## V6.24.0 · Her Own Words
- Relationship page: what she says on her picture is written by herself. Once a day her AI thinks of eight short lines from her character, her day, her diary and what you two talked about, and marks the word that gets the paint. Tap her to see the next one.
- One small AI request per character and day, only if you stay on her page for about three seconds. Kept in the database, so the page never waits.
- A line only shows while it is true: her challenge while it is open, the evening in the evening. Secrets are never sent, she only knows that there is one.
- The app's own twelve lines stay for when there is no AI, no internet or no usable answer. They no longer always start with the same one.
- Code: beta/her-lines.js (new), beta/profile.js, beta/start.js. Test: beta/tests/her-lines.mjs.
- Branch: beta-v6.24.0-her-words. To go back: V6.23.0.

## V6.23.0 · Second Core
- Relationship page, same look, much less work. Measured in a test browser:
  - Her pictures: only the pose and the shutter need her now. Taking them off the graphics chip, sharpening, light and saving happen on a second processor core. The longest standstill went from about 2 s to about 0.2 s.
  - The lights of the photo studio are prepared in the background before the first picture.
  - She is not drawn any more while the page covers her. Before, she was, until her dance or sentence was over.
  - Pictures are kept as files, not as long texts, so they don't fill the memory at every start. The ones you have stay.
  - Changing characters: about 15 % less work. The layers at the top take graphics memory of their own only while they move.
- Without a second core everything is done on the page, with the same picture.
- Fixed: a picture taken in the same moment as hers could have failed. And her challenge no longer breaks a word like "superpower".
- Code: beta/cover-develop.js and beta/cover-develop-worker.js (new), beta/cover-shot.js, beta/cover-glow.js, beta/profile.js, beta/hero-keep.js, beta/start.js. Test: beta/tests/profile.mjs.
- Branch: beta-v6.23.0-second-core. To go back: V6.22.2.

## V6.22.2 · Soft Top
- Relationship page: pulling it down no longer shows a hard edge. Her color goes on above the top and fades into the page. Nothing else changed.
- Code: beta/profile.js. Branch: beta-v6.22.2-soft-top. To go back: V6.22.1.

## V6.22.1 · White Inside
- White mode: opening Friendship, Partner in crime, Romance or the Moments up close is light now too. It stayed black before.
- Code: beta/profile.js. Branch: beta-v6.22.1-white-inside. To go back: V6.22.0.

## V6.22.0 · Photo Studio
- Relationship page: 15 new poses, chosen by Sam. Six are his own from My poses, with his camera angles and faces, nine are still moments from the app's animations. A new one every day, all of them before one repeats.
- Two sharp lamps behind her, left and right. The light follows her real 3D shape and fades where she turns away.
- Her pictures are taken with her full textures, not the small ones a phone uses. It happens while the relationship page covers her: the originals are borrowed for a moment and given back. If the app ever dies in the middle of it, it is not tried again with that character.
- Not measured yet: speed and memory on the phone.
- Code: beta/cover-shot.js (new), beta/cover-poses.js, beta/cover-glow.js, beta/profile.js, beta/hero-keep.js, beta/start.js. Test: beta/tests/profile.mjs.
- Branch: beta-v6.22.0-your-poses. To go back: V6.21.0.

## V6.21.0 · Faces
- My poses: choose her face with one tap, 14 to pick from. They are the app's own faces (brows, lids, cheeks, mouth), so they fit every character. Each pose keeps its face, and it goes to Claude with the rest.
- Code: beta/pose-editor.js, beta/performance.js, beta/text-motion.js. Test: beta/tests/my-poses.mjs.
- Branch: beta-v6.21.0-faces. To go back: V6.20.0.

## V6.20.0 · My Poses
- Text to Animation has a third tab, My poses: make a position (from a picture, a motion or by hand), and keep it together with the angle you look at her from. Name it, change it, remove it.
- "Look at me" in that editor: her eyes and head follow the camera, as far as a neck goes. Drag her head and it switches off.
- "Send to Claude" opens a ready-made GitHub page with the positions in it. Only the numbers go there, never your picture.
- Text and Poses work as before.
- Code: beta/text-motion.js, beta/pose-editor.js, beta/picture-pose.js. Test: beta/tests/my-poses.mjs.
- Branch: beta-v6.20.0-my-poses. To go back: V6.19.1.

## V6.19.1 · Painted Light
- Relationship page: no more even line around her. A wide soft glow behind her, and strokes of light only on the edges a lamp would hit. Her pictures are made anew once.
- Tapping her: the picture stays still, no little bounce. She only says something new.
- Code: beta/cover-glow.js, beta/profile.js, beta/hero-keep.js.
- Branch: beta-v6.19.1-painted-light. To go back: V6.19.0.

## V6.19.0 · Painted Words
- Relationship page, changing characters: the page has two halves now. The top stays and turns into the next one: the color travels, the level changes, one character glides out while the next glides in. It follows your finger, and springs back if you let go early. The lower half leaves and comes back as before.
- The speech bubble is gone. What she says is written on the picture by hand, and the word that matters gets a stroke of paint in her color. It is written once and then stays still. Works in every app language.
- Her glow: a soft light in her color around her, and a thin edge of light on her hair and shoulders, on all three pictures. The old one was never soft on an iPhone.
- Tapping her no longer flashes or changes her pose. She only says something new.
- As before: her model and room load when you leave the page.
- Code: beta/profile.js, beta/cover-glow.js (new), beta/hero-keep.js, beta/start.js. Test: beta/tests/profile.mjs.
- Branch: beta-v6.19.0-painted-words. To go back: V6.18.0.

## V6.18.0 · Cover Story
- A test: the relationship page is new. She is on the cover in a still picture, with your level big behind her and a line in a speech bubble. Everything else lies straight on the page, without boxes.
- Seven new poses. She no longer turns joint by joint: a pose says where her hands go, and her arms follow from her own bones, so it fits every character. A new one each day; tap her for the next.
- The ways it can go are 3D objects that fill up: two friends, a bandit mask, a heart. Tap one to turn it with your finger and see what comes next.
- Her challenge, your moments, how she feels, her life, her diary, your streak, your road and the reset are all there, with the same data as before. "Tell her" takes you to the keyboard with her challenge in the message field.
- As before: swiping to another character changes only the page. Her model and room load when you leave it.
- She rests while the page covers her. The day's cover is taken in a quiet moment, as before; two more pictures once a week, while the page covers her and nothing moves. If the new page can't be shown, the old one comes.
- Fixed: after making a new character the app still thought the one before was on stage, so leaving the profile could show the wrong model.
- Code: beta/profile.js, beta/cover-poses.js, beta/profile/ (new), src/hub/path-objects.js (new, part of beta/hub/objects.js), beta/hero-keep.js, beta/game-hub.js, beta/start.js. Test: beta/tests/profile.mjs.
- Branch: beta-v6.18.0-cover-story. To go back: V6.17.2.

## V6.17.2 · Soft Red
- Red Dream: light now comes back from the floor and the walls. Her face, skin and clothes can be seen from the front, with soft half shadows where it was black; the mood stays dark.
- Hard light from the sides for style: crimson from the left, warmer from the right. Every 14 seconds a light outside travels past and brushes over her. The bed and the walls glow a little more.
- Lifelike characters are lit by one tiny picture of the glowing room, made once, in place of the white one the app always uses. Measured here: the same work per picture as V6.17.1.
- Code: beta/red-room.js, beta/start.js.
- Branch: beta-v6.17.2-soft-red. To go back: V6.17.1.

## V6.17.1 · Red Dream
- The red light test is a new scene: she has just woken up in a dream. A tall window stands in the dark with no wall around it, its light falls across the bed behind her and along the floor, and the sheet trails from the bed to her feet. The eclipse is gone.
- She is lit by the window: burning edges, her face in half dark, a long shadow towards you. The light breathes, and now and then something passes outside.
- The light was rendered once with Blender and baked into two small pictures (tools/red-dream/bake.py, 540 KB in all, loaded on the first tap).
- Code: beta/red-room.js, beta/red/, beta/start.js.
- Branch: beta-v6.17.1-red-dream. To go back: V6.17.0.

## V6.17.0 · Red Light Test
- A test: a lamp button under the wardrobe puts her in a picture made only of red light, and takes her out again. An eclipse with a travelling edge, silky folds of light, two thin lines (the right one unsteady), a black mirror floor, and now and then a line of light that passes over her.
- She is lit by what you see, with the lights the app already had. On quality levels with shadows, soft bars of shadow glide over her.
- It ends by itself when a dance, karaoke or the studio starts. Flashes stay under three a second.
- Code: beta/red-room.js (new), beta/start.js.
- Branch: beta-v6.17.0-red-light-test. To go back: V6.16.1.

## V6.16.1 · Clean Cue
- Pool: the soft gradient strip behind the cue you pull is gone. The cue and the area you can grab are unchanged.
- Code: src/pool/index.src.html, beta/pool-host.js.
- Branch: beta-v6.16.1-clean-cue. To go back: V6.16.0.

## V6.16.0 · Camera Crew
- Karaoke, Too Shy: a camera button under pause. Every tap switches how you watch her sing: Front (as before), Live show (a crew films her, cut on the bar, bolder in the chorus), Close-up, Flight (once all the way around her) and Front row (from the crowd, moving with the beat). The app remembers the last one.
- Changing swings the camera around her. Her head and eyes follow it as far as her neck goes, with the tracking she already had.
- Duets, the title at the start and the countdown are unchanged.
- Code: beta/karaoke-camera.js (new), beta/karaoke.js. Test: beta/tests/karaoke-camera.mjs.
- Branch: beta-v6.16.0-camera-crew. To go back: V6.15.4.

## V6.15.4 · Free Table
- Fixed, pool: the table reacts to your fingers again. Aiming, looking around, two-finger zoom, tapping a ball and placing the cue ball did nothing since V6.13.32; only the cue did.
- The cause: in V6.13.32 the line that notes a finger on the table had slipped behind a comment, so it never ran.
- The cue is unchanged: the bigger area, the glow, and everything holding still while you pull.
- Code: src/pool/game.js, beta/pool-host.js.
- Branch: beta-v6.15.4-free-table. To go back: V6.15.3.

## V6.15.3 · Clear Moods
- Light mode, the mood circle at the top right: the icons no longer have a black outline. They are the same white icons as in dark mode, for every mood.
- Their colours are stronger in light mode, so they stand out on white. The question mark's circle is a soft blue instead of grey.
- Dark mode is unchanged. This is not optimization: keep it when going back.
- Code: beta/index.html.
- Branch: beta-v6.15.3-clear-moods. To go back: V6.15.2.

## V6.15.2 · True Sweep
- The song shelf moves the way it did before V6.15.1, at its new speed. Which sleeve is in front is now part of the movement itself; in V6.15.1 it came late when the phone was busy, and one sleeve lay over another for a moment.
- The movement is worked out at 60 steps a second instead of 30, and finer.
- The sweep waits a third of a second, until the shelf has faded in. In V6.15.1 its beginning passed unseen.
- Code: beta/dance-floor.js, beta/start.js.
- Branch: beta-v6.15.2-true-sweep. To go back: V6.15.0.

## V6.15.1 · Instant Shelf
- Dance Floor and Karaoke: the song shelf opens at once. The sleeves are painted ahead while she just stands there, and stay painted when the shelf closes. Before, every opening threw them away, painted them all again and then waited until the phone ran calmly.
- The sweep, and the shelf rolling to a stop, are worked out once and played by the phone's graphics part. They no longer wait for her. The movement is the same.
- A shelf that stands still no longer costs anything. On a phone that can't keep up with your finger, she lets up to two pictures go by while you swipe.
- The sleeves stand at the same height every time (the first opening had them 16 pixels lower).
- Code: beta/dance-floor.js, beta/start.js.
- Branch: beta-v6.15.1-instant-shelf. To go back: V6.15.0.

## V6.15.0 · Own Core
- Dancing game, every quality: the notes run on a processor core of their own, at the screen's full rate. They no longer wait for her, however long she takes to draw. The same drawing as before, at about a third of the work. Touch, timing and scoring are unchanged.
- A tap no longer makes the phone lay out the whole page several times (more, the higher the combo), and a new digit in the score no longer restyles every button of the app. The animations are the same.
- Body Mass and Smart Jiggle run on another core, everywhere: standing, talking, dancing. The app hands over how she stands and draws on. Smart Jiggle is compiled now, about three times faster. The movement is the same.
- During a song, the closed panels of the app rest.
- A phone that can't do one of these gets it the old way.
- Code: beta/note-core.js, beta/note-core-worker.js, beta/body-core.js, beta/smooth-taps.js, src/flesh-kernel.js, tools/tissue/ (new), beta/dance-ahead-worker.js, beta/smart-jiggle.js, beta/start.js. Test: beta/tests/own-core.mjs.
- Branch: beta-v6.15.0-own-core. To go back: V6.14.1.

## V6.14.1 · Dance Ahead
- A switch in Settings, "Dance Ahead" (off to begin with). On: her dances are worked out before the song, in the background, while she stands there or you pick a song. During the song that is read back instead of calculated: hair, clothes, chest, hips and thighs (Body Mass or Smart Jiggle, as set), and her arms keeping clear of her body, also on Low.
- All songs use the same five dances, your own songs too, so she prepares them once per character. Kept on the phone. Other clothes need nothing new; other physics settings are prepared again. The line under the switch says how far it is.
- A dance that isn't ready runs live, as before. Off is exactly how it was. Outside the dancing game everything runs live.
- Her steps, face, gaze, the camera, lights and notes stay live.
- With the switch on, on Ultra and Medium: when a song falls under 50 frames per second, the picture gets a little less sharp in small steps, on a beat, never under 1.5x (Medium 1.25x). Her shadow is drawn for every other picture. Both are put back after the song.
- Code: beta/dance-ahead.js, beta/dance-ahead-worker.js (new), beta/contact.js, beta/classic-boost.js, beta/smart-jiggle.js, beta/start.js. Test: beta/tests/dance-ahead.mjs.
- Branch: beta-v6.14.1-dance-ahead. To go back: V6.13.37.

## V6.13.37 · Your Stage
- Dancing game on Low: the original design is back, exactly as before V6.13.33. Light Lanes and Bright Lanes are gone, with the line about the last dance in Settings.
- On Low, her hands and arms are no longer kept from going through her body. It was the biggest single cost while she stands. Medium, Ultra and Auto keep it.
- Code: beta/contact.js, beta/start.js. Removed: beta/light-lanes.js.
- Branch: beta-v6.13.37-your-stage. To go back: V6.13.36.

## V6.13.36 · Light Step
- Body physics (Body Mass and Smart Jiggle): how the result reaches her skin is meant to be lighter work for the graphics chip (not measured on a phone yet: that is what Physics check is for). It was a texture, uploaded again in the middle of every frame and read up to 24 times per point of her skin; now it's 144 plain numbers. The movement is the same, picture for picture.
- When the phone falls under about 30 frames per second, the physics no longer asks for more and more steps per frame, which made it slower still.
- Settings, under the version: "Physics check". In 20 seconds it switches the parts of the physics off one after the other and shows what each one costs on this phone. Everything is put back afterwards.
- Code: src/bodymass.js, src/flesh.js, beta/smart-jiggle.js, beta/physics-check.js (new). Test: beta/tests/physics-check.mjs, tests/flesh.mjs, tests/bodymass.mjs.
- Branch: beta-v6.13.36-light-step. To go back: V6.13.34 (or beta-v6.13.35-bright-lanes, never released on its own).

## V6.13.35 · Bright Lanes
- Dancing game on Low: the effects Light Lanes had cut are back, drawn the cheap way. The tall light on a hit, the glow round every sparkle, the ribbon of a held note, the side rails beating with the music and cycling in Fever, the coloured combo numbers, the glow behind the score. The track is sharper too: 1.5x instead of 1x.
- Still different from Medium on Low: the pause button isn't glass, and the combo's rainbow doesn't run by itself from 100 on.
- During a song on Low, the closed panels of the app (Cast, Settings, Voice) stop their glass and moving lights.
- Settings, under the version: how many frames per second the last dance on Low ran at, for each tenth of the song.
- Medium, Ultra and Auto are unchanged. So are her body physics and how she is drawn.
- Code: beta/light-lanes.js. Test: beta/tests/light-lanes.mjs.
- Branch: beta-v6.13.35-bright-lanes. To go back: V6.13.34.

## V6.13.34 · True Lyrics
- Karaoke, Lyrics and parts: a button "Correct lyrics" at the bottom. It looks the song up and puts misheard words right. Corrected lines are tinted, and "Undo corrections" brings back what was heard.
- Only the words change. Lines, times, verses and who sings them stay. A line you typed yourself is never touched.
- The song is looked up by its name in LRCLIB, a free, open collection of lyrics. If it isn't there under that name, the brain from Settings says which song it is. If it still can't be found, that brain corrects only what is clearly misheard. No new key.
- A text is only used when enough of the heard words are in it, so another song's lyrics don't get in.
- A line corrected to more or fewer words keeps the times of the words that stayed. Before, all of them moved.
- Code: beta/karaoke-lyrics.js (new). Test: beta/tests/karaoke-lyrics.mjs.
- Branch: beta-v6.13.34-true-lyrics. To go back: V6.13.33.

## V6.13.33 · Light Lanes
- Dancing game, only when Quality is on Low: the track is drawn a much cheaper way. The glass, rails, docks and lane lights are painted once and reused, at 1x, and only on the part of the screen they cover. Before, all of it was painted again for every frame at 2x over the whole screen.
- The lanes still light up with the music and your finger. Notes, timing, scoring and touch are unchanged.
- Also on Low: the score, combo and pause button have no blurred glow, and the rails in Fever keep one rainbow instead of cycling.
- Medium, Ultra and Auto are unchanged. So are her body physics and how she is drawn.
- Code: beta/light-lanes.js (new). Test: beta/tests/light-lanes.mjs.
- Branch: beta-v6.13.33-light-lanes. To go back: V6.13.32.

## V6.13.32 · Steady Hand
- Fixed: a white flash in the black before the pool table opens. The table's page stays unseen until its own black is on screen.
- Pool, taking hold of the cue: a bigger area in every view (first person 112 px, look around 92, from above 80, close from above 74; it was 62), taller too, with a soft rail that shows where it is.
- A finger on the cue first shows what it wants: down is a pull, also in the arc of a thumb; sideways or up is aiming; a tap goes to the ball under it.
- While you pull, only that finger counts. The aim, the spin and the buttons hold still until you let go. Sliding back up still cancels.
- Code: src/pool/grip.js (new), src/pool/game.js, src/pool/index.src.html, beta/pool-host.js. Test: beta/tests/pool-grip.mjs.
- Branch: beta-v6.13.32-steady-hand. To go back: V6.13.31.

## V6.13.31 · Too Shy
- Karaoke: a third choice next to who starts, "Too shy". She sings the whole song by herself in her own voice, with the lyrics in the middle. Nothing says whose turn it is, and she keeps the microphone. Her dance and the lights still change with the song.
- The title says "Sung by", the credits name only her, and afterwards "Sing together" turns the same song into a duet.
- She remembers that she sang it for you. It doesn't count as a duet: no XP, and it ticks off no singing tasks.
- Branch: beta-v6.13.31-too-shy. To go back: V6.13.30.

## V6.13.30 · Easy Yawn
- Fixed: at the start of the yawn her shoulders dropped, squeezed together and her arms went behind her back. The shoulders keep their width now and the arms hang loosely until she lifts them. The yawn itself is the same. Every yawn, on every character.
- Code: beta/yawn.js (new).
- Branch: beta-v6.13.30-easy-yawn. To go back: V6.13.28.

## V6.13.28 · Our Songs
- Karaoke is part of everything now. She knows the duets you two have sung, how often, your favourite, the one you sing too often, what she is still learning, and whether you stopped in the middle of a song.
- Bubbles: when she invites you to sing, there is a bubble for each song. A tap goes straight to that duet. Typing "yes" or the song's name works too. She only suggests songs she can sing.
- When she has learned a song she tells you, in her hello or in a quiet moment, and asks if you want to sing it.
- Today's tasks: nine about singing and one about talking of it. Some name a song and open it directly. Only while she knows a song; the first time, one joins the list the same day. "Play three different games" counts karaoke.
- A whole duet brings XP and lifts her mood, half after three a day. It waits until you are back with her.
- Her line at the end of a song fits: your first duet ever, your favourite, or a song you sing too often. Nothing talks over a duet.
- Code: beta/karaoke-mind.js (new). Tests: beta/tests/karaoke-mind.mjs.
- Branch: beta-v6.13.28-our-songs. To go back: V6.13.27.

## V6.13.27 · Closing Credits
- Karaoke, the end of a song: the last words come a little earlier, so the music has room. A verse of only a few words at the end is left out. The music gets quieter, the screen stays dark, and credits come up like in the cinema: the song, who it is by, performed by you and her, and which duet this was.
- Her dance comes to rest by itself: she dances on to a calm moment, slows down and settles into the way she stands. It no longer brakes hard.
- She speaks once, on the last screen.
- A tap during the credits goes straight to the last screen.
- She knows which songs she can sing, which ones she is practising, and the duets you two have sung. Ask her.
- Branch: beta-v6.13.27-closing-credits. To go back: V6.13.26.

## V6.13.26 · Steady Hand
- Fixed: her arm trembled while she stood with the microphone at the song covers.
- Branch: beta-v6.13.26-steady-hand. To go back: V6.13.25.

## V6.13.25 · Behind Her
- Fixed: the song's name at the start of karaoke lay on top of see-through hair, was small and not sharp. It now stands behind her on every character, big and sharp, in the same bold slanted letters for every song.
- Branch: beta-v6.13.25-behind-her. To go back: V6.13.24.

## V6.13.24 · Opening Act
- Karaoke starts with the music alone: she dances with the microphone in her hand, the camera a little further away, and the song's name stands big behind her with "Duet with" and her name on top. Then the camera comes close and it counts 3, 2, 1 to the first word.
- After the last word the music plays on for a few seconds while she dances.
- When nobody sings for a while in the middle of a song, she just dances with the microphone in her hand.
- Songs that start or stop right with the singer get a few bars of their own music added, in time.
- Choosing a song in Karaoke: she already has the microphone in her hand.
- Branch: beta-v6.13.24-opening-act. To go back: V6.13.23.

## V6.13.23 · Own Words
- Lyrics are written the way they are sung, never translated. Every part of a song gets its own language, so a French song with an English or Arabic guest switches with the singer. Arabic and Hebrew run from the right, Japanese and Chinese have no spaces.
- Songs she already knows get new lyrics on their own, one at a time, while the app is open. You can sing them meanwhile. Songs whose lyrics you corrected yourself stay as they are.
- The microphone fits every character's hand: her fingers, thumb and palm are measured, and close around the handle until they touch it. Before, fingers went up to 15 mm through it, most of all on lifelike characters.
- Covers: a song she can sing has a plain "Ready" ribbon across the top left corner, in the song's own colour. The glowing edge, the microphone and the ring are gone.
- The end of a song: no bow, no confetti, no camera move. She stops dancing and stays there, microphone in her hand.
- Branch: beta-v6.13.23-own-words. To go back: V6.13.22.

## V6.13.22 · Take a Bow
- Karaoke, the end of a song: the last note rings out while she comes to a stop, the microphone goes down, the camera opens up and she takes a bow with confetti. As she rises it comes close again, she looks at you and says her line. Tap to skip it.
- She no longer dances without music: before the song, while paused and afterwards she stands relaxed, the microphone at her side.
- Fixed: after "Sing it again" or "Swap parts" the microphone was missing from her hand.
- Song covers, in Karaoke and on the Dance Floor: a song she can sing has a lit edge in its own colour and a small glowing microphone that glides across the cover as you scroll, so you see it on the covers at the sides too. A song she is learning shows a ring that fills up.
- Branch: beta-v6.13.22-take-a-bow. To go back: V6.13.21.

## V6.13.21 · Fly Home
- Games menu, closing: the cards fade and the objects glide in a gentle curve into the games badge, getting smaller on the way. The badge takes them in with one soft pulse. Under a second, and the app can be used meanwhile. Starting a game is unchanged.
- With Reduce Motion, and on wide screens where the badge is outside the menu, it closes as before.
- Branch: beta-v6.13.21-fly-home. To go back: V6.13.20.


## V6.13.20 · Many Hands
- Fixed: on GitHub's free private machines learning a song always broke off after the hook, because one machine alone ran out of memory. Now the song is split up and every piece of about 12 seconds has a machine of its own, all at the same time. The whole song comes at once, much sooner; the separate hook is gone.
- If a machine still gives up, only the missing piece is done again, by itself.
- Karaoke shelf: songs she doesn't know say so, with "Teach her this song". Songs where only the hook had arrived can be taught completely.
- Branch: beta-v6.13.20-many-hands. To go back: V6.13.19.

## V6.13.19 · Duet
- Karaoke, on the same songs as the Dance Floor: open it from the games menu, or tap Sing in the Dance Floor on a song she has learned. In the menu it has its own shelf with only your songs, and shows how many duets you two have sung. She sings a verse in her own voice, then it is yours: the music runs on and she holds the microphone out to you. What comes back (the chorus) and the last verse you sing together.
- The words fill as they are sung, her lines on the left in the song's colour, yours on the right in white, together in the middle. Three dots in the song's beat count you in. A bar on top shows the whole duet.
- She holds a real 3D microphone, on any character: her dance runs on underneath, only her right arm and hand are led to it (karaoke-mic.js).
- Before you start: who begins, her voice quietly on your parts, and the lyrics. Wrong words can be corrected and every verse given to her, to you or to both; it is kept with the song.
- Pause goes back to the start of the line. Leaving the app pauses. Afterwards: again, swap parts, or another song. No score yet, and the microphone stays off.
- Learning a song now shows how far she really is, in percent and minutes, and says that you can close the app. The hook can be heard as soon as it is there.
- A more careful listener writes down the lyrics (Whisper large v3 turbo). Songs learned before keep the words they have.
- Files longer than 12 minutes are refused with a clear message before they are opened (they could use up the phone's memory).
- Code: beta/karaoke.js, karaoke-score.js, karaoke-mic.js. Tests: beta/tests/karaoke.mjs.
- Branch: beta-v6.13.19-duet. To go back: V6.13.18.

## V6.13.18 · Mic Stand
- Games menu: Karaoke's card with the 3D microphone is now always there. Until the game is connected it says Soon, and its button only makes the microphone answer. It turns into the real game by itself once `window.__hubKaraoke` exists.
- Every start or refresh of the app shows all games on one screen, whatever you played before. Once you play, and until the next refresh, your two latest games share the big place. (V6.13.17 went by the day.)
- Branch: beta-v6.13.18-mic-stand. To go back: V6.13.17.

## V6.13.17 · Last Two
- Games menu: before you play anything that day, all games are on one screen. The big one is a game you never tried, or else your last one.
- Once you played, your two latest games share the big place, the latest in front. Swipe it sideways for the other one. The rest are the small cards. The next day it starts over.
- A game counts after 10 seconds in it, however it was started, so a wrong tap doesn't move your cards. On the first day the menu already knows what you played today. The order never changes while the menu is open.
- Karaoke has its place and its own 3D microphone, but stays hidden until the game is there. It plugs in with `window.__hubKaraoke = { open(), card() }`, described at the top of beta/game-hub.js. V6.13.16 (the karaoke branch) is not part of this version.
- Branch: beta-v6.13.17-last-two. To go back: V6.13.15.

## V6.13.15 · Sing Along
- Dance Floor, song picker: a Sing button next to Dance, on your own songs. She learns the song once in the background (the button shows how far she is), then a tap lets her sing it in her own voice over its music, with her mouth on the words. Tap again, swipe away or press Dance to stop.
- The hook comes first, after about ten minutes, and can be heard with its music right away. The whole song (up to half an hour) replaces it by itself; the app may be closed meanwhile.
- How: the singer is taken out of the music and the same melody is sung in her voice, so timing and tune stay the song's own. Two tracks are kept, music and voice, each with its own volume, ready for the dance itself later.
- Works with any voice service that has a key. Each voice learns a song for itself. Songs without a singer say so. The three built-in songs have no singer, so no button there.
- One-time setup: a private GitHub repository "companion-songs" and a key for it. Songs never go into this public repository, and the copies are deleted when the song is on the phone.
- Code: beta/singing.js, tools/sing, .github/workflows/learn-song.yml.
- Branch: beta-v6.13.15-sing-along. To go back: V6.13.14.

## V6.13.14 · Clean Table
- Pool Night: the pose test from V6.13.12 and V6.13.13 is removed completely. Everything is as in V6.13.11.
- Branch: beta-v6.13.14-clean-table.

## V6.13.11 · True Depth
- Song picker, the real cause of the flat covers: Safari could apply the shelf's depth late, so the covers swept in flat and then snapped into 3D. V6.13.10 did not fix that. Every cover and reflection now carries its own depth, so it cannot be drawn without it.
- The cover that spins in after a dance works the same way now.
- Layout, speed and movement are unchanged.
- Branch: beta-v6.13.11-true-depth. To go back: V6.13.10.

## V6.13.10 · Never Flat
- Song picker: the covers no longer show flat for a moment when the phone is slow. Before, they were already on screen while their lettering was still loading, before they had their place in 3D.
- Now she comes first. The covers stay out of the picture until they are painted and she moves smoothly (at most 1.5 seconds after the lettering is there), then they sweep in from the right, in 3D from the first moment. A cover that isn't painted yet is never shown.
- Branch: beta-v6.13.10-never-flat. To go back: V6.13.9.

## V6.13.9 · Open Kiss
- After a dance, the two big kisses no longer need romance or a level, only your grade. Normal A or S and Hard B: close kiss. Hard A or S: grab kiss. Other B or better: blow kiss, as before.
- Unchanged: at most one big kiss every 10 minutes (a blow kiss in between), only with characters marked as adult, never in family mode. Kisses in conversation keep their own rules.
- Branch: beta-v6.13.9-open-kiss. To go back: V6.13.8.

## V6.13.8 · Double Classic
- Classic jiggle, chest and butt, swings about twice as far, for the same tiny cost. How she looks standing still is unchanged.
- Games menu: the disco ball (and every other object) that flies up when you start a game no longer drops back into the picture.
- Pool Night, Easy: one line after the hit, for the ball you hit (yellow when it drops). The white ball's way afterwards is no longer drawn.

## V6.13.7 · Long Lines
- Pool Night, aiming help by difficulty. Easy: the line shows the whole way of the ball you hit, off the cushions and into the pocket (gold when it goes in), and where the cue ball runs (red when it would go down). Medium: a longer line, straight on to the first cushion or ball, no bounces. Hard: the short line, as before. The break has the short line on every level.
- The lines come from the game's own physics (`foresee` in src/pool/physics.js, tested in beta/tests/pool-lines.mjs).
- Branch: beta-v6.13.7-long-lines. To go back: V6.13.6.

## V6.13.6 · Black Shelf
- Games menu: in the black scene it now works like the white one. First all games as cards with your scores, in smoked black glass; tap one and it comes up close, swipe between them, X or a pull down brings you back to the cards.
- The white menu (white and grey scenes, bright backgrounds) is unchanged. Which one you get still follows the app's own look, also for your own pictures.
- Branch: beta-v6.13.6-black-shelf. To go back: V6.13.5.

## V6.13.5 · Clear Table
- Pool Night: in the close top view, where the table fills the screen, the score bar slides up and fades so it no longer covers the pockets. It comes back in every other view.
- Dance Floor: the covers are 90% of their V6.13.3 size (70% was too small).
- Branch: beta-v6.13.5-clear-table. To go back: V6.13.4.

## V6.13.4 · Small Sleeves
- Dance Floor: the covers in the song picker are 30% smaller, so more of her and more of the shelf is in view.
- After a dance: the light rays and the ring behind the cover are gone. Now the vinyl rises out of the sleeve, spins and slips back before the results.
- Branch: beta-v6.13.4-small-sleeves. To go back: V6.13.3.

## V6.13.3 · Curtain Call
- Song picker: the covers sweep in from the right, fast then slowing, swinging open as they pass the middle. Choosing a song sends the others off to the sides.
- Song picker: she stands at the app's whole-body zoom, whatever zoom you had; your own zoom comes back when you leave.
- The score line under the covers is much smaller.
- After a dance: the song's cover spins in, lights beat behind it in the song's tempo, then it bursts into the results. A tap skips it.
- Branch: beta-v6.13.3-curtain-call. To go back: V6.13.2.

## V6.13.2 · Record Shelf
- Dance Floor, song picker: the Cover Flow stays, everything around it is new. Every cover carries its name in lettering that fits the song, your best score and grade stand underneath for the chosen level, one Dance button.
- The light follows the song: she stays in her own darkened room under her own spotlight; the stage lamps, her rim light and a thin wash behind her take the colours of the song in the middle.
- Removing your own song: pull its cover up (or use the bin). The reflection stays on the floor, a ring fills and turns red. The cover spins into a point and bursts, the others close the gap.
- Adding a song: the empty sleeve turns over, listens, and the new cover opens out of the record.
- Results: her photo across the top in the song's light, big grade, score, all hits as one bar, your best on every level. Tap the photo for the styled one.
- Code: beta/dance-floor.js (replaces song-remove.js); cover fonts in beta/fonts (open licences alongside).
- Branch: beta-v6.13.2-record-shelf. To go back: V6.13.1.

## V6.13.1 · Smooth Open
- Games menu: opens smoothly. The cards of the white version no longer flash up for a moment before the menu starts, neither in black nor in white.

## V6.13.0 · Live Face
- New switch in Settings, Voice & display: **Live face animation**. Off by default. When on, each character's face is found once as she loads and gets the speech shapes she lacks: P/B/M, F/V, Th, D/T, K, Sh, S, N, R, and also vowels, a smile and a sad mouth when she has none. Works on uploaded characters, whatever their rig.
- Her own shapes are always kept. Switching it off brings back exactly the old mouth. Nothing extra runs while she talks.
- The first time a character is fitted, a face finder is downloaded (about 10 MB). It runs on the phone; no picture leaves it. The result is remembered per character.
- A mouth that is only painted on can't open; Settings says so.
- Code: src/liveface (build with `npm run build:face`), shapes made by tools/live-face from Google's GNM (Apache 2.0).
- Branch: beta-v6.13.0-live-face. To go back: V6.12.7.

## V6.12.7 · Just Dance
- Pool Night: her winning dance, her losing one and the rage are now only the recording. Her talking hands, turning steps and head turns used to play on top of it, which bent her arms through her body. The arm correction from V6.12.1 is gone. Her face still talks and her eyes still look at you.

## V6.12.6 · Light Touch
- The games menu is much lighter. As it opens it takes one small blurred picture of her and pauses her 3D, instead of drawing her and blurring the whole screen live. The glass cards no longer blur anything live either; the frosted strips and soft edges come back by themselves only on phones that run it smoothly.
- The objects are prepared before the first animation, with less graphics memory. When nothing moves the menu draws 30 pictures a second, and it lowers its own sharpness if a phone still struggles. If the phone runs out of graphics memory it tries again once instead of over and over.
- The Storage card in Settings is gone again. The fix for full phones stays.
- Branch: beta-v6.12.6-light-touch. To go back: V6.12.5.

## V6.12.5 · Kept
- Fix: daily tasks changed every time the heart was opened and nothing stayed ticked, on phones whose small storage is full. Tasks, scores, pool matches and bubbles now save through the app's own storage, which moves what doesn't fit to the database (beta/keep.js).
- Fix: the games menu and the tasks read the brain, dance grades and her notes from the original app's copy. Now from the beta's: Mind Cards tasks appear, scene, place and diary tasks tick, dance grades are right.
- New in Settings: Storage. How much this app uses, what takes it (models, music, pictures, voice, moves, chats), tap a kind for the single items, and how full the quick storage is. Only looks, never deletes (beta/storage-view.js).
- Tests: beta/tests/storage-view.mjs, daily.mjs, game-hub.mjs. Branch: beta-v6.12.5-kept. To go back: V6.12.4.

## V6.12.4 · Your Kiss
- Blown kiss: Sam's own animation (made with Text to Animation) replaces the old one everywhere she blows a kiss.
  Her hands are fitted once to each character's own face, with natural fingers. The "mwah", hearts and pucker follow the new moment, and she really waits at her lips when her voice is late.
- Pool Night: characters without finger bones (Eve) no longer freeze the game on their turn.
- Jiggle settings: saved per character, and a change made right after opening the app can't overwrite the others.

## V6.12.3 · Full Heart
- The heart in the games menu opens today's tasks: four a day with each character, from a list of 120 (pool, dance, Mind Cards, talking, things to do in her world). The app ticks them off by itself and the heart fills with red. Tap a task to start it. New ones at midnight, nothing from the last days again.
- Tasks bring 3, 5 or 8 XP, all four together 10 more, and up to 20 for days in a row. Points and a small note arrive once you are back with her.
- Talking tasks: her reply already carries a hidden rating of your message, now it also notes when a message did a task (no extra AI request); a word check catches what she misses. The first one is also her challenge on the relationship page. Romance tasks only for adult characters with it on, never for Shibu.
- The games menu always has the look of the app's own menus (Settings, Scene): black is dark, white is light. The switch in the corner is gone.
- Level, song and deck are picked in the games only. In their place: last match and longest run in pool, your best songs with grade and level, last game and best score in Mind Cards.
- Files: beta/daily.js, beta/game-hub.js. Tests: beta/tests/daily.mjs, game-hub.mjs. Branch: beta-v6.12.3-full-heart. To go back: V6.12.2.

## V6.12.2 · Glass Games
- The games menu is new. White glass cards over her blurred room in light, one game at a time in dark. It follows the light of your scene; the button at the top right switches it and is remembered.
- An 8-ball, a mirror ball, cards and a heart in live 3D (src/hub/objects.js, made in code). Drag to spin, tap to open, swipe between games, pull down to close.
- Your real scores on every card: pool matches, your best grade and song, Mind Cards rounds won (saved for good from now on), today's challenge. What changed since you last looked rolls to its new value.
- Pool level, song and card deck are picked right in the menu and carried into the game.
- While the menu is open she is drawn at a third of the frame rate behind the glass, and the menu gives its graphics memory back when a game starts.
- Test: beta/tests/game-hub.mjs. Branch: beta-v6.12.2-glass-games. To go back: V6.12.1.

## V6.12.1 · Clean Finish
The celebration, the losing one and the rage at the end of a match play exactly as they were recorded again: nothing smooths them on top anymore, which made them glitch. Each of them is fitted to her own body once while the title is up, so her arms stay outside of her.

## V6.12.0 · Smart Jiggle
- New third option in Goon Ultra Vision, Butt & thighs: **Smart Jiggle** (src/flesh.js). Her hips, butt and thighs are filled with about 700 small pieces of soft tissue, firm near the bone and soft near the skin, that keep their volume. It squashes, bulges and ripples, each side on its own, instead of sliding up and down. Works without butt bones, uses the same Softness and Bounce sliders, about 1 ms a frame on a desktop processor.
- Method: stable Neo-Hookean tissue solved with XPBD (Macklin & Müller 2021). Original and Body Mass are unchanged, and nothing switches by itself: pick it in the studio.
- 18+ characters only, never for Shibu, as before.
- Test: tests/flesh.mjs. Branch: beta-v6.12.0-smart-jiggle. To go back: V6.11.2.

## V6.11.2 · Soft Touch
Balls that go down while the table is still open wait in the middle of the score bar and fly to their owner once it is decided. Tap a ball to aim at it. Aiming is much finer and smoother, and the stick on the right takes less room. Her hand comes to the table open and loose, lies down palm first and the fingers settle one after another. Her arms no longer go through her body when she celebrates, loses, rages or stands. The picture fades to black again on the way to the table, without the sound.

## V6.11.1 · Clean Wardrobe
- Fix: the physics card in V6.11.0 squeezed the clothes list to nothing. The wardrobe is back as it was, every piece in one scrolling list. Physics is its last section: a switch like the others and, when it's on, one line with a round Bounce button and a Studio button.
- Goon Ultra Vision: Butt & thighs has its own five cameras (Behind, Close-up, Angle, Low, Side), all centred on her butt in the space above the card, with the same gliding moves. Each half remembers its camera.
- Branch: beta-v6.11.1-clean-wardrobe. To go back: V6.11.0, or V6.10.19 for before Body Mass.

## V6.11.0 · Body Mass
- New engine (src/bodymass.js): hips, butt and thighs move as one connected soft mass. 48 points placed by measuring each character's own shape, so no butt bones and no rigging. Cheeks softest, outer hips and front of the thighs firmer; neighbours pull on each other, each cheek and thigh keeps its volume, the sides push against each other, a squat firms it up. Skin and clothes follow in the vertex shader. About 0.05-0.2 ms a frame for the physics on a desktop processor.
- Wardrobe: Jiggle physics is one card now: on/off, what's active, a big button to Goon Ultra Vision, and Bounce her.
- Goon Ultra Vision has two halves, Chest (Classic, Smart, Both, unchanged) and Butt & thighs (Original or Body Mass, with its own Softness and Bounce).
- Jiggle physics, its card and the studio only exist for characters marked 18+. Never for Shibu, also not when her file is imported under another name: her chest holds still, hair and clothes move as before.
- Behind and Side views aim lower, so the card no longer covers her hips.
- Test: tests/bodymass.mjs. Branch: beta-v6.11.0-body-physics. To go back: V6.10.19.

## V6.10.19 · Steady Hands
All her shooting is rebuilt into one real stance: the bridge hand lies on the cloth or on the rail with the stick in the groove beside the thumb, the other hand closes around the stick, and the forearm hangs down like a player. No more twitching arms, trembling steps or stick through her body. She only takes shots she can reach. When she wins she says thank you first, then talks about the match.

## V6.10.18 · Table Company
- Pool Night: she no longer asks the same thing over and over. She remembers everything she said at the table (also from last time), never repeats an idea, and has at most one open question. If you don't answer, she lets it go.
- She never says anything about how long you take.
- She carries on what you two were talking about before the game, with new thoughts about it, and follows wherever you take it. In between: things from earlier chats, your inside jokes, what she knows about you, and over 40 other things to think about. Offline she has 35 lines of her own.
- Each time you don't answer she leaves more room; say something and she's right back.
- Twice as many reactions to shots, and none comes back before all were used.
- Before, in 10 minutes without an answer: 38 remarks, 4 different ones. Test: beta/tests/pool-mind.mjs. Branch: beta-v6.10.18-table-company.

## V6.10.17 · Real Moves
One whole sequence made with the NVIDIA motion engine from the app: she steps up to the ball, sets her feet, bends down into the medium hit, and comes back up from it, all as one natural movement. Her feet stay planted and her free hand keeps clear of the table.

## V6.10.16 · Breathe
She breathes while she concentrates on the shot, and holds her breath for the hit. After every match she says something about how it went while she celebrates or sulks, and the question about another round waits until she is done. Fixed: her foot could flick up for a split second while she was aiming.

## V6.10.15 · Stand Tall
She holds her stick upright like a spear, standing and walking, and tips it straight down into the shot. No more flip. New medium hit animation in her turns, with two practice strokes and a follow-through. The stick stays clear of her body and the table far better than before.

## V6.10.14 · Medium Hit
- Pose editor: a new "Medium hit" tag, a pool stance to start from. It shows the stick lying in her two hands while you move them, and keeps it when you save.

## V6.10.13 · Real Talk
- Pool Night: her mouth moves with every kind of face the app knows: mouth shapes, the nearest shape she has, or her jaw bone.
- Talking at the table uses the app's own State 1: calm standing and one moving hand. The other hand keeps the cue.
- Short ways use the recorded walk with smaller steps. The old shuffle is gone, and she only walks when it's worth it. She already stands in place when the game starts.
- After a match she stays where she is, celebrates there, and the camera cuts between a few angles. After an angry moment the picture cuts too: no more gliding into place.

## V6.10.12 · Never Forget
- Fix: she could get stuck on the same opening line at every launch. A line prepared in advance is thrown away once she has said it, but when the phone's small storage was full that never got saved, so it came back every time. New chats and memories were lost the same silent way.
- What doesn't fit now goes to the beta's database (beta/storage-room.js) and is read back before the app starts.
- Tested with storage forced full: before, 5 launches gave the same line 5 times. Tests in beta/tests/storage-room.mjs. Branch: beta-v6.10.12-never-forget.

## V6.10.11 · Smooth Moves
- Pool Night cameras: every move is one calm arc that sets off gently and glides to a stop. It never rolls, and the view from above keeps the side you're standing on.
- Tap a camera again for its second picture: closer behind the ball, or the whole screen as the table. Pinching does the same.
- Free camera: swipe to go round, pinch to zoom towards your fingers, two fingers to move along. It keeps gliding a little and has soft limits. Tap the button again to go back to the start. Drag at the cue ball to aim.
- First person: after your shot the camera stays, rises slowly and shows the whole table. You watch her turn from there or from any camera you pick, and the one you pick stays. No more jumping to other cameras.
- Her head follows the game. When she talks or listens to you she turns to you, up to 45 degrees to the side and less up and down.
- The background is black. If you have your own picture in the app, you can choose it in the settings. Grey and white are gone.
- "Preparing the table" uses the app's own lettering.
- She has her own soft light, like in the app, and her colours are no longer changed by the table's lighting. No extra memory.

## V6.10.10 · Easy Does It
- Pool Night: every walk plays at the speed it was recorded and covers the distance it was recorded with. Nothing is sped up; you wait until she gets there.
- Standing, she uses the calm default idle, faces the table and no longer swivels after the ball. When she has to turn, she turns slowly, with steps.
- Her cue lies level in her hanging hand. For a shot it comes up and over onto the table, and back the same way.
- Your own message bubble is back. Hers stay gone.
- Writing to her doesn't cut her off: she finishes her line, then comes to your message.

## V6.10.9 · Out Loud
- Pool Night: her voice and your music now work on every phone. The backup mode for phones short on memory had neither; it now keeps the whole app (voice, brain, music) and only takes her out of the app's scene.
- Voice, music and ball sounds share one sound output, woken by every tap and looked after while you play.
- A phone that clears the app away in the background no longer ends up in the backup mode.
- No more speech bubbles at the table: she only speaks aloud. She talks from the start of the match, and more often.

## V6.10.8 · Table Talk
- Pool Night: she talks at the table in her own voice, through the app's own brain and memory. She comments on the game, mutters, teases, or carries on the conversation you had before. Afterwards she remembers the game.
- Small talk button in the bottom corner: opens a slim bar for typing or speaking.
- Your music keeps playing into the game. Music switch in the settings, only when there is a song.
- New ball, cue and pocket recordings without any noise behind them; no whoosh.
- Title screen: Start and Exit only. Settings: Start again and Exit. Smaller buttons. Games are not saved.
- The cue no longer tips up steeply when the cue ball is against a cushion.
- The app stays open under the game and gives its graphics memory back; a phone that can't hold both falls back to the separate page.
- A "yes" at the table never starts another game (Smart Bubbles).

## V6.10.7 · Smart Bubbles
- One place (beta/smart-bubbles.js) now decides which suggestion bubbles appear and when; five separate pieces did before.
- Launch: she talks first. Ideas only come after about a minute and a half of quiet, at most twice until you say something. Answers to an opening question wait 7 seconds.
- Answers fit her question: this or that, yes/no, how are you, and "You tell me first" for hard ones. No question, no bubbles.
- Invitations to Mind Cards, Dance Floor or Pool Night bring a bubble that starts the game; typing or saying a plain yes works too. "Maybe later" rests that game for 3 hours. She now knows all three games, and sometimes suggests one herself when it's quiet.
- Kinds you tap come up more often; ideas aren't repeated soon.
- Tests: beta/tests/smart-bubbles.mjs. Branch: beta-v6.10.7-smart-bubbles.

## V6.10.6 · Her Moves
- She walks round the pool table on recorded steps: she starts, walks and stops with real footwork, and a planted foot stays where it is. She measures her own stride when she loads, so it fits every character.
- Ahead or on a run she may use the confident walk. Short moves are a stroll with the cue as her staff.
- The cue slam: when a miss really hurts, or she loses, she may storm two steps off and slam the cue on the floor. Never twice in a match, with at least one calm match in between, and even then not always.
- No more whoosh: the noise under rolling balls and the hissing room tail are gone. Only the balls, and a few soft echoes.
- The moves live in beta/pool/moves.json, made by tools/convert-pool-moves.mjs.

## V6.10.5 · Pool in the Room
- The way into Pool Night is now a real camera move: the app's own 3D camera travels sideways past her, slowly and then faster, and the light behind her stays in its place in the room. Before, the finished picture was pushed off the screen.
- Fix: every hit sounded chopped off. The recordings ended while still ringing. Each one now dies away by itself, the ball rings, and the room answers with echoes and a tail of about a second.
- Sounds come from where they happen on the table: left, right, near or far. Rolling balls murmur on the cloth, and a potted ball rolls away under the table.
- The shot heard in the dark rings out fully before the table opens.

## V6.10.4 · Smart Circles
- The mood pill, Game on and the wardrobe now rest as three matching 44 px circles (beta/smart-circles.js). At launch the two pills open with their words, stay long enough to read, then roll up into their icons; starting to talk rolls them up early.
- Mood: tap for its line, tap again for everything; left alone it goes back step by step. New words open the line by themselves.
- Game on: one tap always opens the games. Coming back from them it is open for a moment, then rolls up.
- Only one is open at a time, and the lower two slide down while the full mood panel is open. The icons never move.
- The mood pill no longer measures itself on every frame of its own animation.
- Branch: beta-v6.10.4-smart-circles.

## V6.10.3 · Pool Night Noir
- New opening: the camera slides straight off to the left, slowly and then faster, into black. A shot is heard in the dark, "Preparing the table", then the titles: **Pool Night, with** whoever is on stage, in old New York theatre lettering, the camera drifting round the table in black and white. Pick a ball for the difficulty (1 Easy, 3 Medium, 8 Hard); colour floods in when you start.
- No 3D room any more: the table stands on the background you have in the app, your own pictures included.
- New controls: a slim score bar, three view icons with the tab bar's moving bubble, a settings button under them, and a new power meter in three styles (Cue, Ticks, Bow).
- Settings: Quality (Low, High, Ultra), Power, Buttons (upright or flat), Backdrop, Cloth, Sound, New match, Replay intro. High is the normal one and much sharper than before; Ultra uses every pixel the screen has.
- Recorded ball, cue, cushion and pocket sounds, louder the harder the hit (from Pooltool, see THIRD_PARTY.md).
- The app page is built from src/pool/index.src.html (`npm run build:pool`).

## V6.10.2 · Picture to Pose
- Text to Animation, the pose editor and From picture (V6.9.0 to V6.9.3) released together with Pool Night. No other changes.
- Branch: beta-v6.10.2-picture-to-pose.

## V6.10.1 · Pool Fix
- Fix: on phones, opening Pool Night could restart the app. The table ran on top of the whole app, so two 3D scenes and two copies of her were in memory at once. On phones the game now opens as its own page and the app frees its 3D first; Leave starts the app again, and XP you won is added then.
- The table itself is much lighter on phones: her pictures are unpacked one at a time and scaled down, all cues share one set of pictures, and the shadow and room pictures are smaller.
- If the browser still stops the game, it opens again in a lighter version by itself.
- On phones her lines show as speech bubbles only for now, without her voice.

## V6.10.0 · Pool Night
- New game in Game on: **Pool Night**, 8-ball in 3D against whoever is on stage (beta/pool/, source in src/pool/, build with `npm run build:pool`).
- She plays for real: walks round the table, bends over the shot, picks her shots by trying them in the same ball physics you play with. Easy, Medium, Hard.
- First person, top and room views; pull the power bar down and let go to shoot; the white ball in the corner sets spin.
- She wears what she's wearing in the app. Frames won are kept per character, and an unfinished frame is waiting when you come back.
- Beating her gives XP: 6 on Easy, 10 on Medium, 15 on Hard.
- The app's own 3D rests while the table is open, so the phone only draws one scene.

## V6.9.3 · Picture to Pose
- New: **From picture** in the pose editor. Pick a photo and she takes that pose; then fix what is off with the dots. The photo stays in the corner to compare; tap it to enlarge, and tap a person in it to use that one instead.
- Runs on the phone (beta/picture-pose.js) with Google's MediaPipe Pose; the photo is never uploaded. About 15 MB, loaded only when you use it.
- Checked against known poses: arms, legs and torso are usually within about 5-25 degrees. Hidden parts are guessed, and the editor says which. Feet that carry her are laid flat on the floor.
- Branch: beta-v6.9.3-picture-to-pose.

## V6.9.2 · Liquid Game Icon
- The Game on button has a new icon: a rendered 3D liquid-chrome blob (pink, violet, a touch of teal) that slowly turns and morphs in a seamless 6-second loop, with a soft glow breathing behind it. It replaces the spinning colour ring and the small card drawing.
- The pinging dot is gone.
- Under Reduce Motion the blob holds still and the glow stops. The animation is pre-rendered frames (96 px, about 430 KB), so it costs the phone almost nothing.

## V6.9.1 · Pose to Pose
- New: the Text to Animation card has a **Text | Poses** switch. Under Poses you set a first and a last position, and the same GitHub machines make the movement between them. Text is optional there. The result is kept as a button like every other motion.
- New pose editor (beta/pose-editor.js): drag dots on a visible skeleton; elbows and knees follow. Move or Turn, Lock feet, Mirror, Undo, and a free camera (drag the background, pinch to zoom, two fingers to slide). Start from Standing, T-pose, the first position, or any moment of an existing motion.
- Every motion starts and ends exactly in the two positions. Each position is given to the AI for 5 frames: with a single frame she waited and then snapped into it.
- She now always fits in the space above the card.
- Branch: beta-v6.9.1-pose-to-pose.

## V6.9.0 · Text to Animation
- New (beta/text-motion.js): type what she should do and she does it, on any character. Tap Type, then the clapperboard. Add a line in the second field and she says it while she moves.
- The motion is made by NVIDIA's Kimodo with ubaada's small text encoder on GitHub's free machines (.github/workflows/text-to-motion.yml): about 3 minutes for 4-6 seconds of motion. Finished clips go to the `motions` branch; the app picks them up and plays them by itself.
- Without a key it opens a ready-made GitHub issue to confirm. With a GitHub key (Actions only, this repository only) it's one tap. Only the repository owner's issues are accepted.
- The last 24 motions are kept on the phone. Four starters come with the app: Big wave, Happy dance, Jump and cheer, Bow.
- Standing still at the start or end of a motion is cut off automatically.
- Branch: beta-v6.9.0-text-to-animation.

## V6.8.9 · Profile Pictures
- Fix: the big profile picture kept falling back to the small Cast thumbnail. It's rendered from her 3D model (a new pose each day) and was saved only in the phone's browser storage, which is often full: the save failed silently and the next launch had nothing. Now every picture is also kept in the beta's own database and loaded back at startup (hero-keep.js), so the last full-quality picture always shows. A new one replaces it only once it's made; an older one never replaces a newer one.
- The day's picture is also made quietly in the background about 8 seconds after she's on screen (when nothing else is going on), so opening her profile doesn't wait for it.
- Tested with browser storage forced full: a full-quality picture survives a restart.

## V6.8.8.9 · Opener Memory
- Fix: she forgot her own opening lines. Some things she said never made it into the conversation: a question to start the chat, her hello when you pick her, lines after a dance, little reactions. So when you answered ("Miami Vice"), she had no idea what you were answering. Now every line she says outside a game becomes part of the conversation; lines that were already saved (her replies, welcomes) are recognised and never added twice. Voice samples in Settings are left out.
- Tested with a recording stand-in for the AI service: before, her question "What's your favorite movie?" never reached her brain; now it comes right before your answer, exactly once.
- Main app too: when the conversation starts with her line, it's no longer dropped before it's sent to the AI service; a quiet "(opens the conversation)" goes in front instead.

## V6.8.8 · Goon Ultra Vision
- The Physics studio is renamed **Goon Ultra Vision** (card title and its button).

## V6.8.7 · New Icons
- The Physics studio and Jiggle physics buttons use clearer icons from Lucide (same thin-line style): a standing figure for Full, a top for Chest, a 3D turn for Angle, a quarter turn for Side, a U-turn for Behind, a vibrating phone for Shake and a clapperboard for the studio.

## V6.8.6 · Physics Studio
- New: **Physics studio**. A new button next to Shake in Jiggle physics opens a small card at the bottom of the screen; the wardrobe steps aside so you see her, not the menu.
- Camera views: **Full, Chest, Angle, Side, Behind**. Tap one and the camera glides there on an arc around her (never through her): from the front to behind it swings wide, at least 1.4 m away. It follows her gently if she moves, and dragging to look around still works.
- The card has the engine picker (Classic | Smart | Both), the Shake button and the sliders for the chosen engine: Classic, Softness and Bounce, each with its current setting shown.
- **Done** flies the camera back to the front and hands it back to the app.

## V6.8.5 · Tap Fix
- Fix: on phones whose browser storage is full, the engine picker and the sliders didn't respond: every change was saved, the save silently failed, and the setting snapped back. Settings now take effect in memory first, for the engine's own settings too, and saving is best effort. Tested with storage forced full: before, taps on Smart and Both did nothing and the Firm/Soft knob jumped back; now every tap and drag sticks.
- The jiggle settings are also kept in the beta's database (which has room), so they come back after a restart even when storage is full.

## V6.8.4 · Engine Picker
- The two switches are now one **Classic | Smart | Both** picker at the top of Jiggle physics, with a sliding highlight. The engines never fight over a bone: Classic is the springs she came with, Smart is the weighted physics, and Both lets Smart move the base while Classic swings the tips.
- Each engine keeps its own sliders, per character: Classic has its Firm/Soft knob; Smart has its own Firm/Soft and Exaggerate. Tune one, flip to the other, compare. Only the chosen engine's sliders show.
- The Shake button now sits next to the picker. Every slider and the picker shakes her when you let go, so you see the change right away.

## V6.8.3 · Two Switches
- Jiggle physics now has two separate switches: **Classic physics** (the springs she came with) and **Smart physics** (the new weighted physics). Turn either one on or off on its own: classic only, smart only, both together, or neither.
- Testing mode: nothing is hidden or locked. The Jiggle physics panel opens for every character, and Exaggerate is always shown, even when Smart physics is off.
- Fix: the smart physics now reads the engine's own Firm/Soft setting (the beta keeps it under its own name), so both sliders always agree.
- Removed the Chest / Glutes buttons for now.

## V6.8.2 · Jiggle Control
- New: **Chest** and **Glutes** switches under Jiggle physics. Turn either one off to watch the other on its own, with plain or smart physics. Saved per character; a switch only shows if she has those bones.
- Changed: Exaggerate is rescaled so the whole slider stays clean. The far right (now "Max") is about where the old slider started to look wrong at 10-20%: bouncy, never wild. Steps: Real, Lively, Bouncy, Bold, Max.
- New: soft walls. However hard she moves, the chest and glutes ease to a stop instead of swinging too far (at most about 3/4 of their size), never turn more than 20-34 degrees, and barely press into her body, so no clipping.
- Shake now works for the plain springs too, so you can compare both.
- Fix: the slider knobs no longer get cut off at the right edge of the panel.

## V6.8.1 · Jiggle Fix
- Fix: on imported GLB characters (Lucia and others), turning on Smart physics froze the chest instead of moving it. Their bones don't refresh their position on their own; the physics now pushes each new pose through by hand. Measured on a test GLB under a 4 cm hop: breast tip 6 cm at Real (plain springs: 1 cm), 19 cm at Extreme.
- Fix: butt bones named glute_bust_* were treated as breasts (pointing forward). They now count as glutes.
- Fix: the Smart physics switch could get stuck after changing character (it still pointed at the previous model). It now follows whoever is on stage, and hides itself for characters without chest or glute bones.

## V6.8.0 · Smart Jiggle
- New (src/softjiggle.js, beta/smart-jiggle.js): a **Smart physics** switch under Jiggle physics in the wardrobe. The chest and glutes now move like soft tissue with weight instead of a flap hinged at the bottom: each bone carries a weighted point that lags behind her body and is pulled back by springs.
- Tuned from breast-motion research: it moves up and down, side to side and in and out (running traces a figure-of-eight, about half of it vertical; Scurr, White & Hedger, Univ. Portsmouth); it is soft going up and firm going down (spring above rest ~9x softer than below; Cai et al. 2017, J. Biomech); it settles with a damping ratio of ~0.2 (Chen et al. 2013, Ergonomics).
- Firm on top, soft below: it swings around a point high on the chest wall, so the top stays put and the bottom moves most. No re-rigging needed. Squashes and stretches with about the same volume, and sags with gravity when she leans or lies down.
- **Exaggerate** slider (Real, Lively, Bold, Wild, Extreme): slower, looser, up to about 4-5x the bounce, so you can see it work. A **Shake** button makes her hop, sway and twist for 1.6 s. The Firm/Soft knob still works on top.
- Saved per character; off by default. Models without chest or glute bones don't show the switch. Runs on phones: one point per bone, small fixed steps.

## V6.7.26 · Face Safe
- Fix: V6.7.25 Cloth Cover treated the eyeballs as a layer over the eyelid skin and drew the lids behind them, so the eyes looked like they were popping out. Cloth Cover now never touches anything above the base of the neck (face, eyes, lids, lips, ears, hair) and face/head materials are no longer counted as skin to move. Body skin under clothes is handled as before.

## V6.7.25 · Cloth Cover
- New (beta/cloth-cover.js): skin no longer pokes through tight clothes. When a character loads, every skin spot that has solid clothing right over it (1.5 cm inside to 3.5 cm outside) is found once (about 50 ms). Those spots are drawn about 2 cm farther back in depth only, so the cloth over them always wins; their shape and place on screen do not change.
- Only skin is moved back, never clothes. Lace, cut-outs and see-through parts are read from the texture and do not count as covers, so skin shows through them as before. Taking a piece off in the wardrobe shows the skin under it normally again.
- Works by material names (skin, body, torso, legs, arms...). A model whose skin and clothes share one unnamed material is left unchanged. Add ?nocover to the URL to switch it off.

## V6.7.24 · Foot Lock
- Stand 2 feet now look like her idle feet. V6.7.23 only nudged the foot's up/down angle slowly; the side roll still came from the Ubisoft actor's flat-footed recording. Each foot now takes the full orientation it has in her own idle (pitch and roll, per character: heels, flats or bare feet), and only the direction it points follows the recording so it still turns with the leg. Tested on Shibu: idle 30° pitch / -1° roll, stand 2 now the same on every clip (was 25-34°).

## V6.7.23 · Heel Keep
- Stand 2 (Ubisoft full-body stance) no longer tips her feet back onto the heel tips. The recordings carry the actor's flat foot; each foot now keeps the angle it has in her own idle (pointed for heels, flat for flats or bare feet), measured per character. Only the steady difference is corrected, so steps and heel lifts in the recordings still play as recorded. Models without toe bones are left unchanged.

## V6.7.22 · Skin Rim Light
- Fix: realistic (PBR) models now catch the coloured rim lights on their skin, not only on their hair. The soft-skin shading replaced the rim-light shader patch instead of adding to it; it now keeps it. MToon / VRM characters are unchanged.
- Test (headless): Lucia (PBR) shows magenta and amber rims on her skin; the app boots with no errors.

## V6.7.21 · Eye Animation Engine
- Its own release of the eye engine from V6.7.20 (Eye Talk), under its own name and tag. Same behaviour: her eyes, brows, blinks and gaze follow the mood and the stressed words of each line.

## V6.7.20 · Eye Talk
- New: she talks with her eyes too (beta/eye-talk.js). Each line gets a vibe from her mood and what she says: warm, playful, curious, thinking, excited, tender, sad, shy, serious or surprised.
- The vibe sets her brows and lids for the line, how she looks (steady eye contact, a glance up to think, eyes down when sad, a shy peek away, a sideways look when teasing) and how the line lands (an eye smile, brows held up after a question while she waits for your answer, a slow soft blink).
- Stressed words (CAPS, "so/really ...", the word before "!") get a quick brow flash, timed to the beat in her voice. Blinks fall into the pauses between phrases.
- Uses the brow, lid and cheek shapes each model has (VRoid brow/eye shapes are now recognised too). Models with only whole-face presets get a lighter version through those.

## V6.7.19 · Level Once
- A level-up celebrates once. Levels reached through XP (dances, chats) are now saved as celebrated right away, so reopening the app no longer replays the celebration.
- After a dance kiss, the level-up waits for her thank-you, then dances without a second blow kiss and ends on "Best dance partner ever." The difficulty kisses stay as they are.

## V6.7.18 · Flat Feet

- Fixed: while she talks (the conversation stance), her feet looked arched, as if bending. The stance recordings curl the toes 15-30 degrees (her own idle: 0-3), which bent the front of the foot down.
- Her toes now keep the pose they have in her own idle while she is in the stance and while it fades back out. Nothing else in the stance motion changes; her feet stay on the floor as before.
- Test (in the app, through three spoken lines): toe bend in every stance clip went from 15-30 degrees to 1-2 degrees (same as her idle); foot height above the floor unchanged (3.4-4.4 cm, the ankle bone).

## V6.7.17 · Tidy Top

- Fixed: right after opening the app, her mood pill (top right) showed its words cut off until you opened and closed it twice. It measured itself once, before the fonts and the name pill had settled. It now measures again whenever the header, the name pill or its own words change size, and once the fonts are in.
- "Game on" pill: its two lines ("Game on" / "N to choose") are now set exactly like the mood pill's (same padding, gap, line heights), so the words sit centred instead of riding high.
- Even spacing down the right side: mood pill, Game on and the wardrobe button now have the same 10 px gap (the wardrobe button was 18 px below Game on), and the wardrobe button lines up under the Game on ring.

## V6.7.16 · Wardrobe Tags

- The wardrobe works the same way for every model, no per-model code. A model can now say what each piece is, inside its own file (glTF node extras `"wardrobe": {"name", "area", "adult", "off"}`): pieces with the same name share one switch, "adult" pieces only show for characters marked 18+, "off" pieces start switched off. Models without tags are scanned by name as before.
- New: models with two or more body sets in the same place (same body part, same size and position) list them as Body 1, Body 2… under a new "Body" area (18+ only); the extra sets start off so they don't flicker through each other.
- Test (headless, app importer and wardrobe): prepared Chun-Li model lists Body A / Body B, Dress, Tights, Shoes, Earrings, Bracelets, Hair ribbons; the same model without tags finds Body 1 / Body 2 by shape; Shibu (no tags, one body) unchanged.

## V6.7.15 · Grounded (grounded idle removed)

- Back to V6.7.13: the grounded idle (V6.7.14) is removed completely, including its Settings switch. It made her jump far away and back for a frame.

## V6.7.14 · Grounded Idle (beta)

- In her standing idle (state 1) her feet now stay planted and her body moves over them instead: as she shifts her weight she sways a few cm, like a person standing there, instead of her feet sliding on the floor. A foot that lifts is let go and pinned again where it lands; drift beyond 6 cm fades back to centre (never more than 15 cm); the offset eases out when she starts talking, dances or plays a moment.
- Switch: Settings > "Grounded feet (beta)" (on by default).
- Talking stance, dances and games are unchanged.
- Test (in the app, her settled idle for 20 s): off: each planted foot slid about 7 cm sideways (8 cm total); on: 1.5 to 1.7 cm total, staying within 0.2 to 0.4 cm, body sway 4 cm sideways and 3 cm forward-back, no jump when she starts talking (0.4 cm).

## V6.7.13 · Grounded

- Fixed: when she started talking, she rose off the floor and floated with a gap under her feet. Her conversation stance (stance6 / stance62 clips) is built from motion-capture takes, and their hip height comes from the actor, whose hips sit higher than her own legs reach: her whole body was lifted (about 8.5 cm on Shibu, more on some characters).
- In the conversation stance her lower foot is now kept at the height it has in her own idle (measured while she is on her idle), also while the stance fades back to the idle. The sideways foot correction is unchanged; dances and other scripted moves are not touched.
- Test (in the app, foot height every 0.25 s through three spoken lines): before, about 12 cm in every talking clip against 3.5 to 4 cm on her idle (ankle bone, so the soles are on the floor); now 3.6 to 4.5 cm while talking, the same as on her idle.

## V6.7.12 · Clean Captions

- Fixed: right before her caption disappeared, the same text flashed again in a different place near the bottom. When the caption was hidden, its page layout was dropped at the same moment its fade-out started, so for the ~0.45 s fade the last page jumped to the old default layout and re-wrapped while still visible.
- The page layout now stays until the fade-out has finished; the text fades out exactly where it was. Word and page animations are unchanged.
- Test (in the app, measured every frame while the caption hides): before, the text jumped 50 px and changed layout at full opacity; now it stays in place (same position from opacity 1 to 0) and the layout only changes once it is invisible.

## V6.7.11 · Together

- One train of thought. When you answer her own line with something short ("yeah", "sure", "tell me"), her reply now knows you are answering that line and continues it. If the line was about her own life (her story, her day, the people in her world), she gets that background again, so "Want to hear my latest story?" → "yeah" gets the story (before, a short answer only pointed back at your own earlier message, and her life details were left out).
- Games are part of the conversation (beta/together.js). After Dance Floor or Mind Cards, her next replies know what you just did together: the song, how it went, a first time or a new personal best, who won at Mind Cards, how many times today, and what you were talking about before you left, including when you ran off in the middle of talking. She lets it color her reply like a person would and answers what you say; no scoreboard recitals.
- For the rest of the day she keeps one short line about what you did together. After 5 dances in a day she may be tired of dancing; if you keep running off to games mid-conversation she may notice it, once.
- Her last line in a game ("Again?") and her lines as you come back are now in the conversation, so answering them makes sense.
- Everything else about how she talks is unchanged.
- Test: "yeah" after her story offer now brings the story details and the "continue exactly that" note; "yeah" to an unrelated line does not pull in her life. In the app: a dance round started mid-conversation, then left: her game line was in the history and her next reply knew the song, the result, the first time and the interrupted topic.

## V6.7.10 · Back Shots (in-song talk removed)

- Back to V6.7.8: her comments during the song (V6.7.9) are removed completely, including the music dip. Inside the song she only dances again.

## V6.7.9 · Dance Talk

- During a Dance Floor song she now talks from time to time while she keeps dancing. Voice only, no text on screen (beta/dance-talk.js).
- What she reacts to, most important first: fever starting; streaks of 10, 25, 50 and 100 in a row; your comeback after struggling (8 in a row); struggling (4 misses in a row, or half of the last 12 missed): warm and uplifting, never about the misses, at most twice a song; a run of 12 perfects (once a song); halfway, if it is going well; and, if it has been quiet a while and you are steady, a small "I love dancing with you" kind of line.
- Not spammy: at most 4 lines a song, at least 12 s apart, never in the first 8 notes or the last 10% of the song, never over another line. A moment that falls in the quiet gap can still be said a little later, while it is still true. Lines never repeat until each pool is used up.
- The music dips a little while she talks, then comes back.
- Test: simulated songs (a strong player heard up to 4 building lines, a struggling one was lifted and then heard her notice the comeback, an average one heard 2, one missing almost everything heard 2 warm lines); in the real game she spoke two lines in a round with every note missed and kept dancing the same move through each line.

## V6.7.8 · Back Shots (scratches removed)

- Back to V6.7.4: the DJ scratch intro and the record-stop outro (V6.7.5 to V6.7.7) are removed completely. Dance Floor starts and ends exactly as in V6.7.4, with the back camera shots.
- Kept from V6.7.5: the Game hub fix (cards always show the character, never the paw or an empty card).

## V6.7.7 · Every Song

- Fixed: the scratch-in and the wind-down did nothing with your own uploaded songs on iPhone (built-in songs worked). V6.7.6 changed the audio player's speed many times a second and jumped back in the song; iPhones ignore that.
- Uploaded songs now play into a short delay line (a "tape loop" of at most 4 s) whose length is moved on the audio clock, like a hand on the record: you hear the song itself go forwards and backwards, faster each time, then it is let go and plays from its first beat. At the end the delay grows so the song slows to a stop and drops in pitch. The DJ fader sits after the record, like on a real mixer.
- Nothing is changed on the audio player while it plays, nothing is decoded: works the same on every phone, about 1.4 MB at most for the delay line.
- Test: the real output was recorded during the scratch-in (the song's melody arcs up and down, 12 strokes) and the wind-down (pitch slides to a stop); in the game, an uploaded song played through the scratch-in, the notes, the wind-down and the score screen without errors.

## V6.7.6 · Song Scratch

- The song itself is scratched now, so every song sounds different (V6.7.5 played a separate scratch sound on top of the song; removed).
- Intro: before the drop, the record is held on the song's first beat and scratched by hand: pushed forward (the song speeds up and slows back down), pulled back, pushed again, a little faster each time. Then it is let go and the song plays from that spot at full volume, no fade-in. About 1.5 s.
- Outro: after the last note, the song winds down like a turntable switched off: it slows, drops in pitch and muffles to a stop; the lanes slow with it; then the score screen.
- Uploaded songs: the audio element that already plays the song is driven directly (speed, cue, fader). Nothing is decoded or copied: no extra memory.
- Built-in songs: the first 1.6 s (intro) and the last 2.2 s (outro) are rendered offline into a short clip (about 0.5 MB, released right after); the intro clip is scratched both ways (a baby scratch), the outro clip slowed to a stop.
- The countdown, the notes and their timing are unchanged.
- Test: a full round with a built-in song (scratch-in, countdown, notes, wind-down, score screen, no errors); the uploaded-song scratch and wind-down on a real audio element (8 cue jumps, clean start from the cue, stopped and handed over to the round end).

## V6.7.5 · Scratch

- Dance Floor opens like a DJ dropping a record: a turntable scratch ("wik-ka") on each count of the 3-2-1, a little faster and higher each time (three strokes on 1), and a long forward release on "Let's dance!" as the song comes in.
- The end of a round sounds like the record losing power: the sound drops in pitch, wobbles ("woof, woof") and slows to a halt.
- Built with Web Audio in the app's own audio context (beta/dance-scratch.js): no sound files, about 0.5 s of shared noise in memory, every sound under 1.5 s and cleaned up as soon as it ends. Nothing runs while the notes are playing.
- Fixed: a Game hub card could show a fallback picture (the paw for Mind Cards) instead of the character, and stay empty after that. Each card now tries her preferred poses, then any calm animation she already has, and a failed render is retried the next time the hub opens.
- Test: in a real round the scratches fired on 3, 2, 1 and "Let's dance!", one bar apart; the sounds rendered offline without clipping or errors. With the Mind Cards poses removed on purpose, the card still showed her, on the first and second open.

## V6.7.4 · Back Shots

- Dance Floor has five new camera angles from behind her, woven between the existing ones (every existing shot, its timing and its look are unchanged):
  - Back: a slow full-body shot from straight behind, drifting a little from one shoulder to the other (verse).
  - Back right / back left: closer three-quarter shots from behind, over one shoulder (chorus, and in fever).
  - Back orbit: starts behind her and slowly circles round to her side (break).
  - Crane back: high behind her, looking down over her onto the stage lights as it descends (outro).
- The camera still follows her as she turns. Switches into and out of back shots are always cuts, never a glide (a glide moves in a straight line and would pass through her). From behind the camera never goes below her hips.
- Test: a round played headless; shots from straight behind and over each shoulder showed up and kept her in frame. The end-of-round photo uses its own front angles and is not affected.

## V6.7.3 · Game On

- The games badge reads "Game on" with "N to choose" under it (2, or 3 while today's challenge is open) instead of "Play · 2 games". The hub's title is "Game on" too.
- The characters move with the scroll again at full strength (as in V6.7.1): each one drifts against her card while you scroll, so the cards feel alive. V6.7.2 had halved it.

## V6.7.2 · Smooth Hub

- Calmer entrance: the character now rises only a short way into her card (18 px instead of half her height) and settles with a long, soft ease-out, no bounce. The cards rise 24 px instead of 60, and the scroll parallax is half as strong.
- Choosing a game: no more cartoon hop. She leans in a little (a few pixels up, 3.5% closer), her shadow deepens, the light behind her in the card swells, the card lifts slightly and the others dim, then the hub closes.
- Scrolling: cards and characters fade out softly under the header instead of being cut off by a hard line at the top (and a short fade at the bottom).
- Back to V6.7.1 at any time: branch beta-v6.7.1-game-hub.

## V6.7.1 · Game Hub

- New games badge in the top corner, built like the relationship badge: same glass, same shape, mirrored on the right. Inside: two fanned cards with a star, a slowly turning ring in the game colours, a small wiggle now and then, and a teal dot while today's challenge is still open.
- Tapping it opens the Game hub instead of the small menu: it grows out of the badge as a circle, the scene behind blurs and dims, the header and filter tabs drop in, the cards rise one by one.
- Every card shows the current character breaking out of it: head and hands above the card, cut off at the card's bottom edge, with a soft shadow. The poses come from her own animation library (a dance move for Dance Floor, a pointing gesture for Mind Cards, a blown kiss for today's challenge) and are rendered from her own model, so it works for every character. Same colours for everyone: coral for Dance Floor, violet for Mind Cards, teal for the daily challenge.
- Cards: what kind of game it is, how it works in one line, and a fact (dance modes, card decks, the challenge reward). The daily challenge card shows the real challenge of the day and its +6 bond; Start closes the hub and opens the message field.
- Play: the card grows, she hops, a ring pulses from the button, then the hub closes back into the badge and the game starts exactly as before.
- Filter tabs (All, Rhythm, Brain, Daily), a little parallax while scrolling, tilt and light under the pointer on a computer, Escape closes. With reduced motion turned on, nothing moves.

## V6.7.0 · Scripted Moves

- Scripted animations (push-up, dances, idle moments like the yawn) now play exactly as recorded. While one runs, the animation engine adds nothing: no talking gestures, no posture or foot corrections, no state-2 clips.
- Fixed: a push-up starting while she was talking or in state 2 got replaced by talking clips and corrections on top of it (the body "flipping over").
- Whatever was showing before fades out from its current weight, so the scripted animation blends in and out smoothly; gestures for a line that started meanwhile begin after it ends.
- Test: a push-up started mid-sentence in state 2 ran untouched (max difference from the recording 0.04°); halfway through it was the only animation playing.

## V6.6.0 · In Sync

- The kiss sound lands on the kiss. A new frame-accurate trigger (beta/kiss-sync.js) follows the kiss animation itself: her voice is released when her hand reaches her lips; if the audio is still downloading she holds the pucker until it starts, so kiss and "mwah" release together.
- Kiss in a reply (also the end of the dance mini game): the reply no longer waits 75% of the kiss before even asking for the voice (the "mwah" was always late).
- Level up: the celebration waits for a calm moment (her current sentence, a reply, a mini game, a kiss or kick moment) instead of cutting her off; then her level lines while she dances, and "Mwah" exactly on the kiss that ends the dance.
- A reply that arrives during a level-up celebration waits for it to finish instead of cutting it off.
- Test (voice service answering in 1.2 s): "mwah" starts at 40.5% of the kiss both in a reply and after the level-up dance; a level up during a sentence waited for the sentence.

## V6.5.0 · World Scenes

- AI backgrounds are painted in the art style of the character's own world: anime, video game, pixel-art game, cartoon, comic book or realistic (before: always photorealistic).
- No extra AI request. The style comes from the character's own description ("anime", "Genshin", "Marvel"…), else from the scene request that already runs (it names the source world once per character, then it is remembered), else from her 3D model (toon-shaded = anime, realistic materials = realistic).
- Same picture layout for every style: flat floor low in the frame, main feature centred, nothing in front of her.
- Removed: the on-screen animation state label and its "Show animation state (testing)" setting.

## V6.4.0 · Living Voice

- New expression layer (beta/expression.js) between the AI and the voice, the same for every AI provider. The AI writes what she feels and how she says it ([very excited], [whispers], [laughs], [sighs], [pause]…); each line becomes: words, feeling, strength, delivery, sounds at their exact place, stressed word, pace, and the beat before the line.
- Every voice performs it in its own way: ElevenLabs on Eleven v4 Turbo with real audio tags (falls back to v3, then Multilingual v2 with expressive settings, and remembers), Fish Audio with inline cues, OpenAI with delivery instructions, Gemini 3.8 with a style note and vocal events (3.1: audio tags), Deepgram with speaking rate, the phone voice with rate, pitch and volume. Your voice choice is kept.
- Tags are never spoken or shown: every unknown tag is dropped before the voice and the captions.
- She talks more like a person: occasional hesitations, self-corrections, trailing off, quick reactions, in her own personality; no jokes or laughs when the moment is serious; never the same sound twice in a row, a laugh not in every reply.
- Her mood carries into the next reply and changes gradually; it fades after a few minutes.
- Natural rhythm: a short beat between lines, longer after a question, a "…" or a change of feeling.
- Faster: her first line's voice is fetched at once and a slow on-device lookup no longer sits in front of every line (test, 0.9 s voice service: first voice about 0.9 s sooner, line to line 2.0 s → 1.6 s including the new beats).
- The face's laugh reaction now also follows a laugh the voice performs.
- For the animation side: the avatar carries the current line's expression (avatar.expr), and setEmotion gets its strength.

## V6.3.1 · Clean Motion

- State 2 never uses the two clips recorded in the stiff "Neutral 0" style (calm05, calm13): about a third of each was the actor frozen with arms dead straight (the "soldier" pose).
- All other clips: frozen stretches ahead are avoided when she starts or continues talking.
- Fewer cut-offs: she joins a clip at a calm point of its motion, and after a line she leaves talking at the calmest moment within 1.2 s instead of a fixed 0.45 s.

## V6.3.0

- One built-in animation engine (the V6.2 two-state engine). The engine menu, gesture preview, sample and pool-tour buttons are gone. Every earlier engine is kept, playable, in the V6.2 milestone: milestones/v6.2.0 (branch milestone-v6.2-animation-engine-20261217).
- Removed: Expression Studio and the emoji expression wheel.
- New (testing): an on-screen label shows the animation state: State 1 idle / talking (which hand) / idle moment, Transition in (why), State 2 talking / idle (countdown back), Transition out. Settings → "Show animation state (testing)".
- Transition clicks fixed: blends that got interrupted halfway no longer jump (three.js restarts the old animation at full weight); every blend now eases in and out; the foot-planting correction fades instead of dropping (hip jump 4–6 cm → under 1 cm); the state-1 posture correction eases out when she steps into state 2; a new line during the step back blends back slowly. Worst frame-to-frame jump at a transition: 33° → about 5°.

## V6.2.0 · Two States

- New engine "Stance engine · V6.2" (V6.1 and V6.0 stay selectable).
- State 1 (no conversation, or a calm one): her own idle. While she talks, upper-body gestures on top: one hand for calm lines (mostly the right; the other arm stays relaxed on her idle), both hands for intense ones.
- State 1: her chest stays upright over the idle's hip sway (side lean about 10° → 2.5°); about 1 line in 20 keeps a little more sway.
- State 2 only during a conversation: after about 7 s of her talking, or right away on an intense line. Ubisoft full-body clips untouched.
- State 2 between lines: her own idle re-posed into the Ubisoft stance (legs and hips only; breathing, arms, head as recorded).
- Back to state 1 after 3 calm lines in a row, or after 10 s without talk.
- Into state 2: legs from a real recorded step, upper body talking in her current mood. Back: legs from a real recorded step, upper body her idle.
- The yawn only after a minute without conversation; an idle moment (yawn, nails) is never cut when she starts talking: her gestures start when it ends.

## V6.1.0 · Stance Engine

- Idle phase: the upper-body gestures no longer add the recording's torso sway on top of her idle's own sway (no more double swing).
- Into the stance: a real recorded step from the Ubisoft motion-capture sessions (stance widens 17 → 27 cm), joined at its closest frame.
- After talking: five real still moments from the Ubisoft motion-capture sessions (the actor pausing) as standing idles in the stance; arm motion about a fifth of talking.
- Back to idle: legs from a real recorded step (stance narrows 25 → 15 cm) with a calm upper body, then her idle. No pop at the handover.
- Feet: retarget skating in the stance reduced by about two thirds.
- V6.0 stays selectable ("Stance engine · V6.0").

## V6.0.0 · Stance Engine (test)

- New engine, selectable in Settings → Animation engine ("Stance engine · V6.0"); all older engines stay.
- Starts on her normal idle with upper-body gestures. After about 7 s of her talking she switches to full-body Ubisoft recordings (legs included, untouched), entered at the recording frame whose legs best match hers.
- Between lines: 5 listening loops generated by the Ubisoft model (near-silent audio), same wide stance, looped at their best-matching frames.
- After 14 s of quiet she leaves a loop at its frame closest to her idle stance and settles back through her own recorded weight shift.
- Known issue: the Ubisoft recordings never step (fixed stance 15–30 cm vs her 6 cm idle), so her feet slide during the 1.2 s switch in and out.

## V5.9.2 · Pool Tour

- Settings → Animation engine → "Play all clips in the pool": plays every speech-to-gesture clip (31: calm 19, happy, thinking, sad, angry 3 each), 10 s each.
- On screen: clip number, mood, its number within the mood, seconds left, and the clip's name. ◀ ▶ skip, ■ stops.

## V5.9.1 · Full Motion

- Upper body (spine, chest, shoulders, neck, head) plays the recordings at full size again; only hips and legs stay on her idle.
- Gestures always play at full strength (no more energy-based turn-down).
- Arm cap only acts during flagged penguin moments, not on every gesture.
- All five moods (calm, happy, thinking, sad, angry) load at start, so the first line of a mood uses that mood.
- V5.8.3 stays selectable in Settings → Animation engine ("Speech-to-gesture · V5.8.3").

## V5.9.0 · Seamless Voice

- No pause between reply lines: while she says one line, the next line's voice is fetched in the background.
- Same number of voice requests as before; works with ElevenLabs, Deepgram, Google, OpenAI and Fish.
- If a background fetch fails, the line is fetched again when it is due.
- Test (simulated 1.2 s voice service): gap between lines 1.6 s → about 0.01 s.

## V5.8.3 · Bigger Calm Pool — 2026-12-17
- Normal, low-tension talk now draws from 19 minutes of motion (was 3), generated from 8 different style examples (5 relaxed, 3 neutral) and 8 different speech recordings, so no single actor's habit repeats.
- Penguin filter: stretches where the arms spread out to the sides or the forearms point straight out are flagged when the bank is built; the director skips them and spreads its picks across the takes.
- Arm cap: on top of an idle that already holds the arms away from the body, the gesture layer may lift an arm sideways only a little further. The cap is a pure swing back toward the body (the arm's twist is untouched) and eases in and out, so it never snaps. Measured on Lucia: forearm spread down from 0.92 to 0.77 at most; largest frame-to-frame arm change 10.8° (smoother than before).
- Every mood's bank now carries the penguin flags. Calm bank: 4.6 MB (loaded only when needed); all banks 8.2 MB.

## V5.8.2 · Layered Gestures — 2026-12-17
- Gestures are now a layer on top of her idle instead of replacing her whole body (the technique of the original engine). Her idle and weight-shift stance keep running; legs, feet and hips never leave them, so she no longer steps out of her stance to talk and back in afterwards.
- The recorded gesture is added as an offset from its own resting pose: arms, hands and fingers fully; shoulders, chest, spine, neck and head partly, on top of her current posture.
- Each joint fades in and out on its own small delay (shoulders first, then elbows, wrists, fingers), and the motion keeps running while it fades, so starts and endings flow instead of switching.
- A new line while she is still gesturing hands over between the two gestures smoothly. Idle moments (nails, yawn) give way when she starts talking.

## V5.8.1 · Smart Director — 2026-12-17
- A director now reads every line before she moves:
  - Size: greetings and short replies ("Hey!", "Okay.", "Sure") get no arm gesture, only face and head. Each other line gets an energy level from her mood, speaking pace, "!", emphasis words ("really", "never") and how hard she stresses words.
  - Strength: milder lines play the same motion smaller; lively lines play it full.
  - Timing: the gesture strokes are matched to the stressed syllables in her voice, so hands land on the words she emphasises.
- Seamless blending (motion matching, the technique the original engine uses): each gesture starts at the stretch whose pose is closest to where her body already is.
- Clean endings: when she stops talking, the gesture finishes on its next calm moment (within about a second) before she settles into her idle. No more cut-offs.
- Code: beta/gesture-bank.js (director, scoring, exit).

## V5.8.0 · Speech-to-Gesture Engine — 2026-12-17
- New chapter: her body while she talks comes from full-body gestures generated by Ubisoft's ZeroEGGS (an AI trained on real people talking): arms, hands, fingers, head and weight, in five moods: calm, happy, thinking, sad, angry.
- The mood follows her emotion and words ("let me think" → thinking, "!" or a happy mood → happy). For each line she picks a lively stretch that fits how long she talks, blends in from her idle, continues seamlessly on long lines, and settles back when she stops. Very short replies ("Okay.") stay on the idle.
- Fitted to every character in the app itself: each bone is matched to that character's own skeleton by direction and twist (no twisted wrists or ankles), shoulders relaxed, posture straightened, head level. Tested on Shibu (VRM) and Lucia (GLB).
- Face, lip sync, blinking and eye contact are unchanged (our own systems).
- Size: 15 minutes of motion in 4.1 MB, loaded by mood (calm and happy first, about 1.9 MB). Stored within half a degree of the original.
- Settings → Animation engine → "Speech-to-gesture · V5.8" (new default), with a "Play a gesture sample" button. The V5.7.2 test pose engine is removed.
- License: ZeroEGGS is CC BY-NC-ND 4.0 (non-commercial). Fine for testing; a paid app needs Ubisoft's permission.
- Code: beta/gesture-bank.js, beta/gestures/*.json, tools/build-gesture-bank.mjs.

## V5.7.2 · Test Animation Engine — 2026-12-17 (removed in V5.8.0)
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
