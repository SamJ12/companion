# Forma — Character Forge

A browser-local first-pass character preparation tool for the SamJ12 companion app.

## Run
Open `index.html` in a modern browser, or serve this folder with any static web server (for example `python -m http.server 8080`). Dependencies are loaded from jsDelivr at runtime.

## Current beta capabilities
- Import VRM, GLB, embedded-resource GLTF and FBX.
- Inspect mesh counts, approximate geometry size, skinned meshes and humanoid core-bone presence.
- Inspect VRM SpringBone availability.
- Heuristically group clothing meshes by mesh names and toggle groups.
- Export a GLB and a separate wardrobe/validation JSON manifest.
- All model processing happens locally in the browser.

## Important limitations
- This is a preparation/inspection MVP, not a fully automatic rig-repair system.
- Clothing must already be separate meshes. Fused clothing cannot be reliably segmented by name.
- SpringBone chains are inspected, not invented. Models without authored physics need rigging work in Blender or another DCC tool.
- GLTF files with external texture/buffer references need to be packaged as GLB first.
- VRM export/round-tripping and app-side manifest consumption are not implemented yet.
- The GLB exporter does not promise to preserve VRM-specific extensions; retain the original VRM when its SpringBone data is required.

## Suggested source-model workflow
1. Prefer VRM 1.0 or GLB with a clean humanoid skeleton.
2. Keep body and each clothing item as separate meshes, with clear names (e.g. `Outfit_Top`, `Outfit_Skirt`, `Shoes_Boots`).
3. Use one consistent skeleton for all skinned clothing.
4. Author hair, cloth and body secondary-motion chains explicitly.
5. Test the exported GLB and wardrobe JSON in the companion runtime before replacing a production character.

## License
The app code in this repository is provided under the repository's existing license, if any. Third-party model assets retain their own licenses.
