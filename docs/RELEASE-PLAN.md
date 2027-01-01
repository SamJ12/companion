# The first public version (from Sam, 1 January 2027)

A browser version first, no App Store yet. A fan-made platform: people bring their own characters. The app comes with one free model. Models aren't sold.

## To do, in this order
1. [x] **Developer mode** (V6.62.0, `beta/dev.js`). Only for Sam, with a switch Developer / User and a switch for each feature. In User mode they must feel as if they didn't exist and cost no speed.
   - Red screen button
   - Animation test in the red room: build, try and swap animations
   - Text to Animation, left of the message field
   - More will follow: Sam names them, they become a line in `FEATURES`
   - [x] The intro on the very first start and the new loading screen (V6.63.0, `beta/boot.js`)
2. [ ] **Move the app to Cloudflare**, where the server already is. A new address starts empty: everybody moves with the backup and the recovery key.
3. [ ] **Then make the GitHub repo private.** Not earlier: on the free plan that switches the GitHub page off. Check first what uses the repo: saving scenes (`heart-moves.js`), learning songs (`singing.js`, `learn-song.yml`), Text to Animation (`text-motion.js`, `text-to-motion.yml`).
4. [ ] **Free daily use with Sam's keys**, so it works at the first touch. Keys stay on the server, never in the app. A small limit per person and day, and a limit per day for all together, so it can't get expensive. Provider: Sam will name it.
5. [ ] **The bar in Settings** that empties during the day. Who starts with own keys doesn't need it.
6. [ ] **Out of daily use:** say so kindly, offer own keys from any provider. Premium comes later.
7. [ ] **The guide** and what she knows about the app: last, when the rest is final.
8. [ ] **Premium** (later): more for brain, voice and quality, with limits.

## Open questions
- The talking movements (Ubisoft ZeroEGGS) are for non-commercial use only. Before anything is sold: permission or a replacement.
- Characters from games and films in Browse: who uploads is responsible, but they lie on our server. Needed: rules, a report button that works, quick removal.
- 18+: an age check.
- An idea, not decided: movement made live for every sentence, on a rented machine. First a separate test page with a button to compare.
- **Phone only, or computers too?** (Sam, not now, remind him before the release.) The app is made for the phone. If computers bring trouble or much extra work, it stays limited to phones: whoever opens it on a computer then gets a friendly page with a code to scan. Check first how well it runs on a computer as it is.
