# Strategy

The formula is ordered the way a production actually fails. Identity has to be settled before any shot is generated, so the opening step builds a reference sheet and names a small set of frozen anchors. Once those anchors exist, every later decision can be checked against them instead of against a vague memory of what the character looked like in an earlier clip.

The middle steps separate what must never change from what is allowed to vary. Repeating the identity and style blocks word for word removes paraphrase drift, which is a common source of slow visual mutation across generations. Pairing that textual discipline with a fixed seed, a reference image, and an adapter when the tool supports one gives the model three independent signals pointing at the same character, while restricting each new shot to changes in action and camera keeps the comparison clean.

Voice is treated as another identity anchor rather than as a finishing touch. A single described profile, a single synthesis model, and line-by-line lip-sync prevent the character from sounding like a different person between scenes, and keeping music below dialogue preserves intelligibility.

The closing quality-control step turns the whole formula into a loop instead of a one-way recipe. Upscaling, frame-rate normalization, loudness targets, and per-frame anchor checks define what "finished" means, and the short troubleshooting map connects each visible failure back to the specific earlier control that should be tightened, so fixes are targeted rather than random regeneration.
