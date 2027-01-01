# Point-of-view scenarios (`/pov/`)

First-person, playable versions of the walk-through scenarios. First one: chest pain (`/pov/chest-pain/`), AO only, trial.

## How it works

- Each place is one still picture, rendered in Blender from exactly where the player stands. The browser (three.js)
  draws the moving things over it: people who breathe, blink, look at you and talk, the monitor, MDT and TV screens,
  the road, and your hands. This keeps it realistic but light enough for a phone.
- `shared/engine.js` - camera, touch, people, lighting, screens, tap dots. No clinical content.
- `shared/game.js`, `shared/game.css` - the panel, question types, score, monitor display, sound effects (made in the browser),
  recorded voices.
- `shared/people/*.glb` - Graham, his wife, partner, nurse, hands. `shared/vendor/` - three.js bundle.
- `chest-pain/story.js` - the story. `chest-pain/scenes/` - pictures, light data and invisible shapes per place.
- **The decision questions, answers and reasons are read live from `/modules/chest-pain/content.js`.** Change them there
  and this page follows. If a question or panel title is reworded there, check `story.js` still finds it
  (`P.decision(panel title, words from the question)`): a miss stops the story.
- `?from=arrive|contact|treat|reassess|transport|handover` starts part-way, for checking.

## Making pictures again

Scripts are in `.claude/tools/pov/` (Blender as the Python package `bpy`, with the MPFB add-on for people). `s_*.py`
builds one place each, `expglb.py` exports a person, `conv.py` copies results here. They were run from a scratch folder,
so the paths at the top need changing, and the free models have to be downloaded again (`ph.py` fetches the Poly Haven models, textures and skies named on the three lines of `models.txt`).
`play.js` plays the whole scenario in a browser (`node play.js drive right 390 844`).

## Credits

Faces: `facemap.py` (called by `human.py`) enlarges the face and paints in pores, lines, stubble and tired eyes. The
engine adds sweat and pallor (`want.sweat`, `want.pale`, 0 to 1), moving eyes, winces and soft-edged hair.

## Voices

Each recorded line is an MP3 in `<scenario>/voice/`, matched to the words on screen by `voices.js`. If the words in
`story.js` change, that line shows as text only until it is recorded again. "You" lines are never voiced. The mouth
follows the sound; the mute button silences voices and sounds. ElevenLabs `eleven_v4`, one take each. Recording costs
credits: ask the owner first, and never repeat a take without asking. Flow `Y5PV2iwn0UFXW6hMlyir`.

| Person | Voice | Voice id |
|---|---|---|
| Graham | Tanksinker | `YrAYvOVjAFiqVwBgB4qI` |
| Graham's wife | Anne | `ZkDZ5VCyH0GGbxO7o4aO` |
| Partner | Hannah Jayne | `M7ya1YbaeFaPXljg9BpK` |
| EOC Clinician (phone filter added in the page) | Paul | `WLKp2jV6nrS8aMkPPDRO` |
| ED nurse | Peter | `NMbn4FNN0acONjKLsueJ` |

People: MakeHuman / MPFB assets (CC0). Furniture, textures, skies: Poly Haven (CC0). three.js (MIT licence).

iPhone sound: `wake()` in `game.js` plays `voice/silence.mp3` on a loop so the voices are heard with the ring switch off.
Every scenario's `voice/` folder needs that file. The start screen has a Test the sound button.
