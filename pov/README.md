# Point-of-view scenarios (`/pov/`)

First-person, playable versions of the walk-through scenarios. Chest pain (`/pov/chest-pain/`) and
pregnancy and birth (`/pov/pregnancy-birth/`, Emma, ending A). AO only, trial.

## How it works

- Each place is one still picture, rendered in Blender from exactly where the player stands. The browser (three.js)
  draws the moving things over it: people who breathe, blink, look at you and talk, the monitor, MDT and TV screens,
  the road, and your hands. This keeps it realistic but light enough for a phone.
- `shared/engine.js` - camera, touch, people, lighting, screens, tap dots. No clinical content.
- `shared/game.js`, `shared/game.css` - the panel, question types, score, monitor display, sound effects (made in the browser),
  recorded voices.
- `shared/people/*.glb` - Graham, his wife, partner, nurse, hands, Emma (the wrapped baby is part of her file, shown with
  `emma.show("baby", true)`), Ben, midwife. `shared/vendor/` - three.js bundle.
- `chest-pain/story.js` - the story. `chest-pain/scenes/` - pictures, light data and invisible shapes per place.
- **The decision questions, answers and reasons are read live from `/modules/chest-pain/content.js`.** Change them there
  and this page follows. If a question or panel title is reworded there, check `story.js` still finds it
  (`P.decision(panel title, words from the question)`): a miss stops the story.
- The birth page works the same way from `/modules/pregnancy-birth-ao/content.js`. Its cab scene borrows the chest pain
  pictures (`dir:` on a scene). Parts: `?from=arrive|contact|consult|birth|after|transport|handover`.
- Chest pain: `?from=arrive|contact|treat|reassess|transport|handover` starts part-way, for checking.

## Making pictures again

Scripts are in `.claude/tools/pov/` (Blender as the Python package `bpy`, with the MPFB add-on for people). `s_*.py`
builds one place each, `expglb.py` exports a person, `conv.py` copies results here. They were run from a scratch folder,
so the paths at the top need changing, and the free models have to be downloaded again (`ph.py` fetches the Poly Haven models, textures and skies named on the three lines of `models.txt`).
The birth scenes are `s_birth.py`, `s_farm.py`, `s_mamb.py`, `s_mat.py`; `baby.py` makes the newborn and `cast.json` holds
the hair and skin choices. Export a person again after any change to `poselib.py`, or the live pose will not match the picture.
After rendering only some viewpoints (`pts=`), run the script once with `NOPANO=1` so the meta file has every viewpoint again.
`play.js` plays the whole scenario in a browser (`node play.js drive right 390 844`).

`ambroom.py` is the back of the ambulance, shared by every scenario. Lead instructor (1 Jan 2027): the patient is on the
stretcher along the right-hand side, facing the rear; the attendant (the player) sits on the left facing forwards, level with
the patient's thighs. Keep this layout in every new scenario.

Background sound: only the `road` sound may have engine or road rumble. `node sounds.js pregnancy-birth` measures each place.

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
| Emma | Rachel | `U9VgC8Xinl7nnNsyDd3J` |
| Ben | Hudson | `LCmIdFJY0Renyds96ivI` |
| Midwife | Jane | `s9nfsCILbj7TA7Jx98cv` |

The birth recordings are in flow `1FvAhluv7djSbeeq2hSF` (29 lines). The newborn's cry is made in the browser (`P.cry` in `game.js`).

People: MakeHuman / MPFB assets (CC0; some hair in the packs says AGPL in its own file, so check before using one). Furniture, textures, skies: Poly Haven (CC0). three.js (MIT licence).

iPhone sound: `wake()` in `game.js` plays `voice/silence.mp3` on a loop so the voices are heard with the ring switch off.
Every scenario's `voice/` folder needs that file. The start screen has a Test the sound button.
