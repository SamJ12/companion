# Third-party notices

Live face animation: speech shapes in `beta/face-ai/speech-pack.json` are derived from GNM Head v3.0 (https://github.com/google/GNM), Copyright 2026 Google LLC, Apache License 2.0; reduced and combined into speech sounds by `tools/live-face`. The face finder in `beta/face-ai/` is MediaPipe Face Mesh (https://www.npmjs.com/package/@mediapipe/face_mesh), Apache License 2.0 (`beta/face-ai/LICENSE`); its wasm loader was changed so it no longer builds code from text.

Eve character model (not stored in this repository; you add the file on your phone): "eve stellar blade 4" by ilyakardailskiy, https://sketchfab.com/3d-models/eve-stellar-blade-4-9950d084a2e84b52974dfdfa0e1544d9, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: skeleton, skin weights, T-pose, facial blend shapes, eye bones, ponytail physics, cornea and mouth materials, converted to VRM.

Settings icons: Lucide (https://lucide.dev), ISC License.

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER

## Fredoka (font)
fonts/fredoka-*.woff2, SIL Open Font License 1.1. See fonts/fredoka-LICENSE.txt.

## Instrument Serif (font)
fonts/instrument-serif-latin-400-italic.woff2, SIL Open Font License 1.1. See fonts/instrument-serif-LICENSE.txt.

## Fraunces (font)
fonts/fraunces-latin-600-italic.woff2, SIL Open Font License 1.1. See fonts/fraunces-LICENSE.txt.

## Familjen Grotesk (font)
fonts/familjen-grotesk-latin-600-normal.woff2, SIL Open Font License 1.1. See fonts/familjen-grotesk-LICENSE.txt.


## ZeroEGGS (Ubisoft La Forge) — beta speech-to-gesture bank
- Source: https://github.com/ubisoft/ubisoft-laforge-ZeroEGGS (model and dataset).
- License: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International.
- Used for: `beta/gestures/*.json`, gesture motion generated with the published model and converted for the app (`tools/build-gesture-bank.mjs`).
- Non-commercial use only. A paid or store release needs permission from Ubisoft.

The V6 stance engine also uses short segments of the ZeroEGGS dataset's motion-capture recordings (listening stretches and stance steps), under the same CC BY-NC-ND 4.0 terms.


## Kimodo (NVIDIA) — beta Text to Animation
- Source: https://github.com/nv-tlabs/kimodo (code, Apache-2.0) and https://huggingface.co/nvidia/Kimodo-SOMA-RP-v1.2 (model, NVIDIA Open Model License).
- Text encoder: https://github.com/ubaada/kimodo-qwen-adapter (Apache-2.0), on Qwen3-Embedding-0.6B (Apache-2.0).
- Used for: motions made on request by `.github/workflows/text-to-motion.yml`, and `beta/motions/*.json`. No model files are included here.

## MediaPipe Pose (Google) — beta Picture to Pose
- Source: https://www.npmjs.com/package/@mediapipe/pose (0.5.1675469404), files in `beta/pose-ai/`.
- License: Apache-2.0, see `beta/pose-ai/LICENSE`.

---

Pool Night sounds (src/pool/clips.js): ball, cue and pocket recordings from Classic 8 Ball Pool by Chen Shmilovich, https://github.com/henshmi/Classic-8-Ball-Pool. Changes: background noise removed, trimmed, levelled and converted to WAV. The cushion sound is our own.

MIT License

Copyright (c) 2019 Chen Shmilovich

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Pool Night lettering: Limelight, Copyright (c) 2010 by Sorkin Type Co with Reserved Font Name Limelight, and Playfair Display, Copyright the Playfair Display Project Authors, both licensed under the SIL Open Font License 1.1 (https://openfontlicense.org).

Singing (tools/sing) runs these on GitHub's machines; nothing of them is included here: Demucs (Meta, MIT), Seed-VC (Plachta, GPL-3.0), BigVGAN (NVIDIA, MIT), Whisper (OpenAI, Apache-2.0 weights).

## Meta Momentum Human Rig (MHR)
beta/shoulder/core.json and shape.json hold the shoulder part of MHR (https://github.com/facebookresearch/MHR), Copyright (c) Meta Platforms, Inc. and affiliates, Apache License 2.0 (beta/shoulder/LICENSE.txt). Changed: cut to one shoulder, corrections reduced to 20 shapes. The same data, less reduced, is in tools/shoulder-lab/shoulder.json.

## Anny
beta/body/shapes.json holds adult body shapes of Anny (https://github.com/naver/anny), Copyright (c) 2025 NAVER Corp., Apache License 2.0 (beta/body/LICENSE-anny.txt). They come from MakeHuman / MPFB2 data (CC0 1.0). Changed: only the adult female shapes, mixed, smoothed where clothes sit, and stored as whole numbers.
