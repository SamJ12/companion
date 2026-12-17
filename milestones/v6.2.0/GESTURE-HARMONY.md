# V5.5.0 Gesture Harmony (experimental)

Based on V5.4.7. Pinned beta base and main are unchanged. Four new paired movement phrases, a coordinated supporting arm, adaptive speech pace, and reach/wrist guards. Existing fingers, contact, face and audio retained. No new packages or network calls.

## Preview
Serve repository root over localhost: `python3 -m http.server 8000`, then open `http://localhost:8000/beta/`. Under Settings → Voice & display, select gesture speed and preview Present, Contrast, Gentle reassurance or Conversational beat. Compare slow, fast and adaptive, then test actual conversation and interruptions on each character. Use a separate browser profile or port to isolate beta settings.

Planner tests: `node --experimental-default-type=module beta/tests/choreography.mjs`. Visual validation of elbow, wrist, hand spacing and finger poses on actual avatars remains necessary.
