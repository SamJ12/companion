# Companion beta — versions

Newest first. Every release gets a line here, and its branch.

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
