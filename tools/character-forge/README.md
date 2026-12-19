# Forma — Companion model converter

Drop any downloaded character in the page, get a file the Companion app opens perfectly. Runs fully in the browser; nothing is uploaded.

Live: https://samj12.github.io/companion/

## What it does (only what the app can't do at load time)
- **Opens** VRM, GLB, glTF, FBX, PMX/PMD, or a zip / 7z / rar with one inside (the app's own importer).
- **Wardrobe**: runs the app's wardrobe scan, lets you rename, regroup, mark 18+, set "starts off", remove junk, or turn missed parts into pieces. Writes them into the file as `wardrobe` tags (node extras), the format `beta/wardrobe-tags.js` reads. Clothes fused into one mesh as separate materials are split into their own tagged parts.
- **Slims**: textures shrunk (JPEG when opaque, PNG when see-through), biggest first, until the file fits the size target (15 / 30 / 50 MB). Animations dropped (the app has its own). FBX meshes welded.
- **Keeps VRM intact**: VRM/GLB files are edited in place, so expressions, spring bones and VRM settings are untouched.
- **Checks**: the finished file is opened again with the app's loader, rig finder (`glbToVrm`) and wardrobe scan, and the report shows body, face, physics and wardrobe as the app will see them.

Rig finding, jiggle physics and wardrobe scanning are not rebuilt here: the app already does them on load.

## Build
`npm run build:forge` (bundles `tools/character-forge/src` with the app's `src/` modules into `forge.js`). Pushing to `main` deploys via `.github/workflows/character-forge-pages.yml`.

## Limits
- Very heavy meshes (400k+ triangles) aren't reduced, only reported.
- Files over ~200 MB are best done on a computer (phone browsers can run out of memory).
