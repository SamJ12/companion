# Forma — Companion model converter

Current version: **v1.5** (shown in the page header). Every update bumps it.

## Versions
- v1.5: archives list what is inside (types and biggest files); archives inside archives are opened; clear message for Blender / XNALara / other files a browser cannot read
- v1.4: 500 MB+ files on phones: VRM/GLB read in one pass (shape kept, each texture shrunk then let go), zip read in place (stored or packed), 7z/rar unpacked in a background worker straight from disk; tested 647 MB -> 26 MB with ~400 MB memory
- v1.3: reacts the instant a file is picked (even while the converter is still downloading), time-left estimate, errors shown on screen
- v1.2: iPhone file picker shows every file (no type filter, real tap target), page never served from an old cache, version tag in header
- v1.1: live progress (bar, %, timer, step log), zip / 7z / rar messages, Safari fixes, Save to Files
- v1.0: converter: wardrobe tags in the file, size target, VRM kept intact, checked with the app's own code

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
- A huge FBX (not in an archive with separate textures) still has to be read whole; VRM/GLB and zipped models don't.
