// Saved overrides from SamJ12/companion#1. Explicit zeros suppress V0 cues.
export const submission = {
  "model": "Lucia Caminos",
  "version": 1,
  "base": "V0",
  "unit": "percent",
  "overrides": {
    "laugh": {
      "aa": 26,
      "ou": 24,
      "ee": 13,
      "blink": 24,
      "cheek": 98
    },
    "angry": {
      "smile": 0,
      "frown": 0,
      "aa": 0,
      "oh": 0,
      "ou": 0,
      "ee": 0,
      "blink": 10,
      "inner": 100,
      "outer": 100,
      "down": 85,
      "cheek": 0,
      "angry": 25
    },
    "sad": {
      "frown": 16,
      "aa": 0,
      "oh": 0
    },
    "love": {
      "smile": 100,
      "frown": 8,
      "aa": 0,
      "oh": 0,
      "ou": 0,
      "ee": 0,
      "blink": 19,
      "outer": 1,
      "down": 0
    }
  }
};
export const defaults = Object.fromEntries(
  Object.entries(submission.overrides).map(([mood, settings]) => [
    mood, Object.fromEntries(Object.entries(settings).map(([k, percent]) => [k, percent / 100]))
  ])
);
