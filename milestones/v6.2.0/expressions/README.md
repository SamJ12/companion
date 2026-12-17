# Facial expression versions

[V0](https://github.com/samj12/companion/blob/086e16479331fdf13df0c33ca54dd7caf2c4cf59/beta/performance.js) is the original beta expression system. It includes timed cues, model-specific controls and speech blending.

[Review submissions](https://github.com/samj12/companion/issues?q=is%3Aissue%20Expressions%20in%3Atitle). Studio prepares a public issue with a model label, proposed version and saved overrides in percent. Missing controls inherit V0. An explicit zero turns off that control.

Archive accepted submissions as JSON under a model folder, for example lucia-v17-silk/V1.json. Keep earlier versions intact. Publishing an issue does not change the app defaults.

[V1](V1.js) is the active beta default for every character, based on [submission 1](https://github.com/SamJ12/companion/issues/1). Laugh, Angry, Sad and Love inherit V0 except where V1 supplies values. The renderer uses the controls each model supports. Personal edits take priority. Reset and Save remove personal edits for the selected expression. Future submissions use V1 as their base.
