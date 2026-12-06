# Classroom case nights

`/classroom/<topic>/` decks built from the module and walk-through content. Engine and steps for the next topic:
`classroom/case-night/README.md`. The AR course decks are in `ar-course.md`.

History and owner decisions, moved here from CLAUDE.md on 15 Nov 2026. Add to the matching section as work is done,
and say plainly whether a thing is on main or still on a branch.

## Chest pain case night

Chest pain case night (`/classroom/chest-pain/`, 10 Nov 2026, owner's idea, instructor-led): one slide show for a
whole job: Lee's intro video and key points, Graham's eight break points (questions one per click, notes = expected
answers) and decision tiles (room votes, click shows the answer), MDT screenshots at each status (owner, 11 Nov
2026: pictures instead of the live MDT; `tools/mdt-shots.js` retakes them), PCR trainer QR and model card, debrief;
skills stations are next week's session (owner). Built live from the module and walk-through content files
(`data/build.js`), so no copied clinical text; slide order and cues DSY-written. Linked from Run a session
(`slides:` in `hub/topics.js`, tag 20261110d). About 110 min. Live 10 Nov 2026 (PR #199). 11 Nov 2026 (owner):
Graham's hospital is Cleve Hospital, 20 min (MDT farm is 9 km west of Arno Bay; was an unnamed 35-min regional
hospital that didn't fit the 2144 call / 2210 handover), pain onset about 45 min (was 40); changed in the
walk-through, MDT job, PCR job and customiser converter (sceneMinutes 18, transport default 20); MDT screenshots use
call sign CL181 (Cleve at night; was CL81). Live 11 Nov 2026 (PR #200); Supabase `chest-pain-ao` row updated in
place (md5 checked). 11 Nov 2026 (owner): Graham's backup is a paramedic crew 55 min (same time as the old ICP; no
ICP mentioned), MedSTAR "may be available once more information is known" (MDT remark keeps MEDSTAR TBC);
walk-through, MDT job (remark and custom defaults), customiser converter (backup_name default "paramedic crew",
backup_mins 55); MDT screenshots retaken. Live 11 Nov 2026 (PR #201); Supabase row updated in place (md5 checked).
Other walk-throughs: ACPO mentions ICPs only as CPAP scope (kept); asthma, stroke and pain mention MedSTAR
(unchanged).

## ACPO case night, and the shared engine

ACPO case night (`/classroom/acpo/`, 11 Nov 2026, owner asked; same order, Kevin's walk-through and the ACPO module;
MDT screenshots page 0247 to Tumby Bay Hospital 0352 (owner chose Tumby Bay), call sign PT181 (Port Neill at night);
PCR `kevin`; about 110 min). Engine moved to `/classroom/case-night/` (shared assets, `tools/mdt-shots.js <deck>`,
README with steps for the next topic). Live 11 Nov 2026 (PR #202).

## Asthma case night

Asthma case night (`/classroom/asthma/`, 11 Nov 2026, owner asked): Karen's walk-through and the asthma module;
owner moved Karen's MDT homestead from 14 km north of Lock to 20 km north of Cummins and named Cummins Hospital, 30
min (walk-through, MDT job and customiser link, PCR job, converter); MedSTAR line now "may be available once more
information is known" (was 90 min); MDT screenshots 0215 to Cummins Hospital 0325, call sign CU181 (Cummins); PCR
`karen`; about 115 min. Supabase `asthma-ao` row updated (it reads Cummins; checked 15 Nov 2026). On main. Next:
other topics' nights when the owner asks.

## Refusal against advice case night

`/classroom/refusal/` (26 Nov 2026): copy of the ACPO deck; part 2 is built from the refusal module (with its intro video), part 3 is Sam's seven break points. MDT screenshots: page 0948, Enroute 0949, remarks
0950/0952, scene 0955, then hold MOBILE 2 s and Clear at 1052 (`clearFromScene` in `tools/mdt-shots.js`), TB81. PCR `sam`, next week `/stations/refusal/`, feedback `t=refusal`. Live (PR #377, merged 26 Nov 2026).

## Larger slide text (28 Nov 2026)

Owner asked for larger dot points in the case-night decks. Shared engine (`case-night/assets/`): smaller margins,
title (64px) and footer label, dot points start at 60px (were 52), tables 48 to 50, break points 54, decisions 58.
Busy dot-point slides (estimated to fit only below 44px) and tables (below 38px) are split into "(1 of 2)" and
"(2 of 2)" in `common.js`, breaking at a heading point where there is one; points ending in ":" show as headings.
MDT screenshot slides: points 48px (were 38), screenshot a little narrower. Asthma severity table (CTL-071) shown as
two slides (severity, signs and one age group each). Before: median dot-point size 52, 65 of 203 slides under 44px;
after: median 60, 8 under 44px (smallest 38). Text unchanged. Live (PR #388, merged 28 Nov 2026).

## Larger slide text: drive mindset, manual tasks, medical conditions (28 Nov 2026)

Owner asked for the same change on the three decks that run their own copy of the player (`<deck>/assets/`):
the same style block, heading points, text floor 24, tables and image slides start at 48 (medical conditions'
tables with a fixed small size now start at 48 and shrink only as needed), and the split rules in `common.js`
(bullets, tables, plus "compare" slides, which split both panels; when one panel has nothing left for the second
half, that half becomes a dot-point slide headed by the other panel's heading; long cards and numbered steps split
as in the case-night decks). Before: 263 slides, 104 under 44px, smallest 22; after: 290 slides, 34 under 44px,
smallest 34; median 48 -> 56. Text unchanged. Live (PR #389, merged 28 Nov 2026).

## Snake bite case night

`/classroom/envenomation/` (28 Nov 2026): copy of the ACPO deck; part 2 is built from every panel of the envenomation
module (its two YouTube videos, the six bite and sting types, the pressure bandage steps, immobilisation) plus one AR
slide; part 3 is Greg's eight break points (AO version: `build.js` drops `scope: "ar"` items). MDT screenshots: page
1432, Enroute 1433, remarks 1448, scene 1457, Mobile 1530, Port Lincoln Hospital 1605, call sign CU81 (Cummins, day).
PCR `greg`, next week `/stations/envenomation/`, feedback `t=envenomation`. About 110 min. Live (PR #391, merged 28 Nov 2026).

## Tile text grows to fill the tile (28 Nov 2026)

Owner: tile slides (crew roles and others) left most of each tile empty. `fit()` in all four players (`case-night`,
`drive-mindset`, `manual-tasks`, `medical-conditions`) now grows the text on a tile slide until a tile is full, then
steps back to 92% of that size (cap 110px). Checked on all 55 tile slides in the eight decks: none overflow; typical
size 60 to 96px (was 44 to 60). Live (PR #392, merged 28 Nov 2026).

## Tile slides stuck at the smallest text (28 Nov 2026)

Owner's phone and PC still showed tiny tile text after PR #392. Cause: a step not shown yet sits 14px lower
(`.step` transform), so on a slide that fills the body the size check in `fit()` saw an overflow and shrank the text
to the 24px floor; tests run with `?reveal=1` (every step shown) missed it. `fit()` in all four players now measures
with every step in its final place. Measured on all 690 slides in the eight decks: the 54 tile slides went from 24px
to a median of 72px; 7 compare, 8 decision and 7 numbered slides also grew a little; nothing else changed and nothing
overflows. Live (PR #393, merged 28 Nov 2026).

Asthma deck and the AR version (28 Nov 2026): `classroom/asthma/data/build.js` now drops `scope: "ar"` items, as
the snake bite deck does. Checked: the deck's slide data is identical to before. Live (PR #394, merged 28 Nov 2026).

Chest pain deck and the AR version (28 Nov 2026): `classroom/chest-pain/data/build.js` drops `scope: "ar"` items.
Checked: slide data identical apart from the variation 3 wording in the notes. Live (PR #396, merged 28 Nov 2026).

## Seizures case night

`/classroom/seizures/` (28 Nov 2026): copy of the asthma deck; video and key points from the module, Josh's eight break
points (AO version), MDT screenshots page 2140, Enroute 2141, remarks 2150, scene 2153, Mobile 2210, Cleve Hospital 2230
(CL181), PCR `josh`, next week `/stations/seizures/`, feedback `t=seizures`. Live (PR #398, merged 28 Nov 2026).

## Amputation and haemorrhage case night

`/classroom/amputation/` (28 Nov 2026): copy of the seizures deck; video and key points from the module, Tom's eight
break points with decision slides, MDT screenshots (KI81, Kimba Hospital), one AR slide, PCR `tom`, next week
`/stations/amputation/`, feedback `t=amputation`. Live (PR #400, merged 28 Nov 2026).

## Narcotic overdose case night

`/classroom/overdose/` (28 Nov 2026): copy of the amputation deck; video and key points from the module, Dorothy's eight
break points with decision slides, MDT screenshots (CW81, Cowell Hospital), one AR slide (CPP-025-AR), PCR `dorothy`,
next week `/stations/overdose/`, feedback `t=overdose`. Live (PR #402, merged 28 Nov 2026).

## Cardiac arrest case night

`/classroom/cardiac-arrest/` (29 Nov 2026): copy of the overdose deck; video and key points from the module, Ross's job
from Dispatch to the consult, a "Choose the ending" slide, then all three endings, MDT shots (SB81), PCR `ross`, stations
next week `/stations/cardiac-arrest/`, feedback `t=cardiac-arrest`. Live (PR #410, merged 29 Nov 2026).

## Not starting CPR case night

`/classroom/not-starting-cpr/` (1 Dec 2026): copy of the cardiac arrest deck; video and key points from the module, Keith's
job with a "Choose the ending" slide and all three endings, then telling Joan and SAPOL; MDT shots (WU181, hold MOBILE to
clear), PCR `keith`, stations next week, feedback `t=not-starting-cpr`. Live (PR #411, merged 1 Dec 2026).

## Children's cardiac arrest case night

`/classroom/cardiac-arrest-paeds/` (1 Dec 2026): copy of the adult cardiac arrest deck; video and key points from the
module, Archie's job with a "Choose the ending" slide and all three endings, MDT shots (CU81, Cummins Hospital), PCR
`archie`, stations next week, feedback `t=cardiac-arrest-paeds`. DECK_NAME is in double quotes (it has an apostrophe). Live (PR #412, merged 1 Dec 2026).

## Twelve more case nights, one shared builder (1 Dec 2026)

Owner noticed decks still to do. Built for anaphylaxis, stroke, hypoglycaemia, sepsis, pain, headache, nausea, falls,
burns, MVA baseline, spinal and dementia: `/classroom/<topic id>/`. They use the shared builder
`/classroom/case-night/auto-build.js`: each deck's `data/build.js` only sets `window.DECK_CFG` (title, patient, MDT
captions and times, PCR job and points, stations list); the manifest loads the module (`DECK_ML`), the walk-through
(`DECK_WT`), the settings and the builder. It reads both module layouts (shorthand keys and the older panels), keeps the
AO version only, and gives the usual five parts. MDT shots via `mdt-shots.js <topic id>` (onScene and transport minutes
are DSY estimates); burns and spinal have no MDT job, so no MDT slides. Pain has no stations, so no stations slide. The
AR slide is generic (switch to AR, follow the AR protocol). Use the shared builder for future decks too.
Live (PR #413, merged 1 Dec 2026); 12 lessons added in Supabase.

Pregnancy and birth deck `/classroom/pregnancy-birth/` (2 Dec 2026), on the shared builder, with MDT shots (EL181).
Live (PR #414, merged 2 Dec 2026).

Newborn care deck `/classroom/newborn-care/` (2 Dec 2026), on the shared builder, with MDT shots (PT181, Cleve Hospital).
Live (PR #415, merged 6 Dec 2026).

PPH deck `/classroom/pph/` (6 Dec 2026), on the shared builder, with MDT shots (SB81, Streaky Bay Hospital). Live (PR #424, merged 6 Dec 2026).
