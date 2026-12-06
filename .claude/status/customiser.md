# Scenario customiser

`/scenarios/`: templates in Supabase `public.scenarios`. Read `scenarios/README.md`. Per-scenario template limits
are also noted with each walk-through in `walkthroughs.md`.

History and owner decisions, moved here from CLAUDE.md on 15 Nov 2026. Add to the matching section as work is done,
and say plainly whether a thing is on main or still on a branch.

## Scenario customiser

Scenario customiser (`/scenarios/`, 17 Oct 2026): the chest pain walk-through is stored as a template in Supabase
`public.scenarios`, with 15 local-detail fields. Live. The owner dropped the leftover "temp import" policy.
Envenomation (`envenomation-ao`, 14 fields; daylight only, summer, spring or autumn) live 18 Oct 2026. Anaphylaxis
(`anaphylaxis-ao`, 13 fields; daylight only, spring, summer or autumn; no wording changes from the original) live 18
Oct 2026. The other 8 (asthma, stroke, hypoglycaemia, sepsis, pain, ACPO, headache, nausea) added 18 Oct 2026, rows
published (checked 15 Nov 2026); every MDT job and hub topic now links to its customiser (shared mapping at the end
of `mdt/jobs.js`). Limits kept clinical content true: stroke hospital is one of the three Eyre Peninsula STS with 21
to 59 min travel; pain age 18 to 64 (ketamine wafer); headache age over 50 (red flag); night-only times for asthma
and ACPO; patients keep their sex.

## Refusal against advice

`refusal-ao` (26 Nov 2026): 13 fields (patient stays a man, partner stays "partner"/she; page time 07:00 to 11:00 because
the son's cricket final is at 1300; hospital, backup town and minutes). Row inserted with `published` false, md5 of
template and fields checked. MDT link and PCR trainer (`tools/pcr/custom.js`, new `times` value 'fixed' keeps 1300 put).
Published (PR #377 merged 26 Nov 2026; `published` true, checked 28 Nov 2026).

Dementia row title corrected to "Dementia - AO: Jo-Anne, 84" (owner, 26 Nov 2026; was still Joan). `refusal-ao` template
updated in place for the MDT hold-to-clear line (md5 checked).

## Seizures

`seizures-ao` (28 Nov 2026): 12 fields (Josh stays a man, his friend stays "friend"/she; page 18:00 to 23:30); the
template carries the AR version too. Converter `scenarios/tools/convert-seizures.js` (0 differences at defaults).
Row inserted with `published` false, md5 of template and fields checked. Published after the merge (PR #398, 28 Nov 2026).

## Amputation and haemorrhage

`amputation-ao` (28 Nov 2026): 12 fields (Tom stays a man, his wife stays "wife"/she; page 07:00 to 19:30); the template
carries the AR version too. Converter `scenarios/tools/convert-amputation.js` (0 differences at defaults). Row inserted
with `published` false, md5 of template and fields checked. Published after the merge (PR #400, 28 Nov 2026).

## Narcotic overdose

`overdose-ao` (28 Nov 2026): 12 fields (Dorothy stays a woman, her husband stays "husband"/he; page 08:00 to 16:00, the
0300 tablets stay fixed); the template carries the AR version too. Converter `scenarios/tools/convert-overdose.js`
(0 differences at defaults). Row inserted with `published` false, md5 of template and fields checked. Published after the merge (PR #402, 28 Nov 2026).

`stroke-ao` updated 28 Nov 2026 with the AR version of Frank's walk-through (new AR text customises the hospital,
paramedic time, town and age; 0 differences at defaults; md5 checked).

`dementia-ao` and `refusal-ao` updated 28 Nov 2026 with the AR versions of Jo-Anne's and Sam's walk-throughs (new dementia
swaps for the AR text; 0 differences at defaults; md5 checked; both rows already published).

`anaphylaxis-ao`, `falls-ao`, `burns-ao` and `mva-ao` updated 28 Nov 2026 with the AR versions of David's, Mavis's,
Daniel's and Jason's walk-throughs (falls: new swaps for the AR consult time and hospital; 0 differences at defaults; md5
checked; all four rows already published). Spinal still has no template.

`sepsis-ao`, `acpo-ao`, `headache-ao` and `nausea-ao` updated 29 Nov 2026 with the short AR versions (new swaps for
the AR times and places; 0 differences at defaults; Kevin's headline changed from "2am" to "0215" so the acpo template matches; md5 checked; rows already
published). `convert-nausea.js` fixed: the walk-through now says "Cummins Hospital", not "Cummins District Hospital".

## Cardiac arrest (adult)

`cardiac-arrest-ao` (29 Nov 2026): 13 fields (Ross stays a man, Carol his wife; town, station, call sign, hospital,
transport, where the paramedics come from and how far (at least 40 minutes), page 12:00 to 17:30; the drive stays 8 minutes
so every time follows the page). Dave keeps his name. All three endings and the AR version are in the template. Converter
`scenarios/tools/convert-cardiac-arrest.js` (0 differences); row inserted, md5s checked, published after the merge. Live (PR #410, merged 29 Nov 2026).

## Not starting CPR

`not-starting-cpr-ao` (1 Dec 2026): 9 fields (Keith stays a man, Joan his wife; town, station, call sign, page 05:30 to
09:30; the drive stays 5 minutes so every time follows the page; "2215 last night" fixed). All three endings and the AR
version are in the template. Converter `scenarios/tools/convert-not-starting-cpr.js` (0 differences); row inserted
md5s checked, published after the merge. Live (PR #411, merged 1 Dec 2026).

## Cardiac arrest (children)

`cardiac-arrest-paeds-ao` (1 Dec 2026): 11 fields (Archie stays a 2 year old boy, age fixed; mother, lifeguard, town with a
pool, station, call sign, hospital about 3 minutes away, paramedic base, page 10:00 to 18:30; the drive stays 5 minutes).
All three endings and the AR version are in the template. Converter `scenarios/tools/convert-cardiac-arrest-paeds.js`
(0 differences); row inserted, md5s checked, published after the merge. Live (PR #412, merged 1 Dec 2026).

## Pregnancy and birth

`pregnancy-birth-ao` (2 Dec 2026): 10 fields (Emma stays at 39 weeks with her second baby; age, partner, town, station,
call sign, booked hospital about 2 hours away, page 00:30 to 05:30; the drive stays 15 minutes). All three endings and the
AR version are in the template. Converter `scenarios/tools/convert-pregnancy-birth.js` (0 differences); row inserted
md5s checked, published after the merge. Live (PR #414, merged 2 Dec 2026).

## Newborn care

`newborn-care-ao` (2 Dec 2026): 11 fields (Lucy stays at 39 weeks with her third baby, the baby a boy; age, partner,
town the farm is south of, station, call sign, closest ED about 35 minutes, booked hospital about an hour and a quarter,
page 18:00 to 23:30). All three endings and the AR version are in the template. Converter
`scenarios/tools/convert-newborn-care.js` (0 differences); row inserted, md5s checked, published after the merge. Live (PR #415, merged 6 Dec 2026).

## Postpartum haemorrhage

`pph-ao` (6 Dec 2026): 10 fields (Megan stays at 38 weeks with her fourth baby, the baby a girl; age, partner, town,
call sign, closest hospital (about 5 minutes), booked hospital, page time 12:00 to 17:00, crew names). Converter
`scenarios/tools/convert-pph.js` (0 differences); row inserted, md5s checked, published after the merge. Live (PR #424, merged 6 Dec 2026).
