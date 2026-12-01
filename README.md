# Companion

A customizable 3D AI companion (Android + iOS). Talk to her; her face, lips and body react to what she says.

- `index.html` + `app.js`: the app (open on a phone).
- `src/avatar.js`: 3D engine, which drives any VRM model through one standard set of emotions, mouth shapes and bones.
- `src/brain.js`: bring-your-own AI (Claude, OpenAI-compatible, Gemini). Replies carry emotion tags.
- `src/voice.js`: voice + lip-sync (ElevenLabs, OpenAI, Deepgram, or the free device voice).
- `shibu.vrm`: built-in sample model (VRoid sample, CC0).

API keys are never stored in this repository. You enter them in the app's Settings; they stay on your device.

Build: `npm install && npm run build`
