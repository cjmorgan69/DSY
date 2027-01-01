# Walk-through scenarios

The converted walk-throughs under `/modules/` (facilitator and student versions), with each patient, setting and the
owner's clinical choices.

History and owner decisions, moved here from CLAUDE.md on 15 Nov 2026. Add to the matching section as work is done,
and say plainly whether a thing is on main or still on a branch.

## Asthma (Karen)

Walk-through scenarios: asthma-ao rebuilt and linked with the asthma module (lesson added).

## Chest pain (Graham)

Chest pain (`/modules/chest-pain/`, Graham 62) rebuilt and linked with the chest pain module (live, lesson added).
Owner's chest pain guidance: GTN 300 microg tablet or 400 microg spray both acceptable (SAAS changing back to spray;
protocol still says 300 microg); patient who used own GTN: crew may give the first dose if BP and HR are in limits,
then consult the EOC Clinician for a plan; adequate oxygenation = SpO2 above 94% on air, else nasal cannula to bring
it above 94%; no CPR detail in scenarios.

## Envenomation (Greg)

Envenomation (`/modules/envenomation/`, Greg 52, brown snake) rebuilt and linked with the envenomation module (live,
lesson added); owner: longboard or carry chair both fine, chosen by helpers and distance, as long as movement is
minimal and timely. Owner (22 Nov 2026): the crew is paged from Cummins, not Port Lincoln (25 minutes to
scene and Port Lincoln Hospital 30 minutes unchanged); live (PR #317, merged 22 Nov 2026).

## Anaphylaxis (David)

Anaphylaxis (`/modules/anaphylaxis/`, David 54, bee sting) rebuilt from the paramedic CPG onto CPP-003-AO and linked
with the module (live, lesson added); owner: driver calls the EOC Clinician as soon as possible; if the patient
looks really sick use an expired EpiPen immediately, otherwise follow EOC directions; the Red Kit carries adrenaline
1000 microg in 1 mL.

## Stroke (Frank)

Stroke (`/modules/stroke-AO/`, Frank 78, Coffin Bay) rebuilt on CPP-016-AO v6.0 (9-hour window) with ROSIER+ACT
(CTL-066) and linked with the module (live, lesson added); owner: local Code Stroke notification is that the EOC
Clinician may contact Port Lincoln Hospital and/or the crew notifies by GRN radio.

## Hypoglycaemia (Ron)

Hypoglycaemia: `/modules/hypo/` is an MVA walk-through (convert separately, later) and `/modules/hypoglycaemia` is
an old short learning page, not a scenario. Owner chose a new non-trauma walk-through: `/modules/hypoglycaemia-ao/`
(Ron 67, near Cummins; not Port Lincoln, which has paramedics), all DSY-written on CPP-009-AO (live, lesson added).
AR version (`?scope=ar`, 26 Nov 2026, CPP-031-AR): no glucagon; EOC Clinician advises transport towards Port Lincoln
and RV with the paramedics at Edillilie (owner chose transport and RV); seven break points.

## Sepsis (Robert)

Sepsis (`/modules/sepsis/`, Robert 71, near Tumby Bay) rebuilt on CPP-062-AO and linked with the sepsis module
(live, lesson added); owner chose: the crew raises ceftriaxone (febrile, altered conscious state) and the EOC
Clinician declines; preparation is practised.

## Pain (Gary)

Pain (`/modules/pain-management/`, Gary 58, shed-roof fall near Cummins) rebuilt on CPP-013-AO v7.2 and linked with
the pain module (live, lesson added); owner chose: ibuprofen withheld and raised with the EOC Clinician (on
perindopril, any ambiguity = withhold), ketamine wafer as the main escalation, IN fentanyl as a variation.

## ACPO (Kevin)

ACPO (`/modules/APO/`, Kevin 72, 3am, small Eyre Peninsula township) rebuilt on CPP-001-AO v4.2 and linked with the
ACPO module (live, lesson added); GTN 400 microg spray x2 on EOC advice, spray technique per CPPRO-009, aspirin and
CPAP removed.

## Headache (Ian)

Headache (`/modules/headache -ao/`, URL has a space: /modules/headache%20-ao/; Ian 62, Coffin Bay caravan park,
renamed from Graham) rebuilt on CPP-061-AO v1.0 and linked with the headache module (live, lesson added); protocol's
ten red flags, request clinical support (Port Lincoln paramedics), ondansetron per CPP-047-AO, ibuprofen withheld
(perindopril).

## Nausea and vomiting (Helen)

Nausea and vomiting (`/modules/nausea-vomiting/`, Helen 62 near Cummins, renamed from Margaret) rebuilt on
CPP-047-AO v2.3 and linked with the nausea module (live, lesson added); AF as one precaution, second 4 mg on EOC
advice, BGL thresholds per CPP-009-AO (3.5).

## High-speed MVA (Jason)

Walk-through `/modules/mva-ao/` (Jason 34, rollover on the Tod Highway 9 km south of Cummins, 27 Oct 2026, all
DSY-written on CPP-063-AO, CTL-070, CTL-042, CPP-004/018/158-AO; owner approved the outline): walking after
self-extrication (CPP-018-AO), baseline set at a+6 all white (pain 4/10 kept white so the 3-yellow trigger is not
met at set 2), set 2 RR and pulse yellow, set 3 yellow to red + GCS 14 + HR 124 = escalate and MTT Level 1, BP falls
to 100 en route; Port Lincoln Hospital with the EOC Clinician arranging retrieval and MedSTAR (owner); paramedics
from Port Lincoln meet the crew at a+61. Linked both ways with the module, card on `/ao/`, hub topic has
walk/mdt/custom. MDT job `mva` (P1, own custom()), customiser template `mva-ao` (14 fields; page 17:00 to 18:00
winter evening, backup fixed at 40 min, patient stays male, age 18 to 60) published. On main (checked 15 Nov 2026).

## Falls (Mavis)

Falls walk-through `/modules/falls-ao/` (Mavis, 81, Cummins, pendant alarm 0630 winter, long lie on the bathroom
floor since 3 am, 27 Oct 2026, all DSY-written; owner approved the outline and chose transport): no injury, no
anticoagulant, perindopril dose increased last week; can't bridge, so the Raizer (tile row); sitting up she is
dizzy, BP 132 to 104, and says she felt the same before the fall = possible medical cause, transport to Cummins
Hospital; Braden 14 handed over. Stay-home path (FROP 4, urgent CRU) is variation 1. Sources CPP-045-AO,
CPPRO-001/002/003, CTL-003, CTL-010, CTL-070, Raizer II manual. Linked with the module (related.js), card on `/ao/`,
hub topic has walk/mdt/custom/stations. MDT job `falls` (P2, generic custom mapping), customiser template `falls-ao`
(10 fields; page 06:15 to 06:45, patient stays female, age 70 to 95, sceneMinutes 45), published. Live 27 Oct 2026,
lesson added.

## Spinal precautions (Neil)

Walk-through `/modules/spinal-ao/` (Neil Haddon 67, Tumby Bay, Saturday in April 1426, all DSY-written): stop him
moving at the kitchen table, GCS 14 (V4), red flags, towel roll not collar, paracetamol + methoxyflurane for the
move, no ibuprofen (taken at 1230), no ketamine (GCS, over 64), ondansetron before transport, EOC Clinician sends
him to Tumby Bay Hospital for assessment, with transfer on to Port Lincoln arranged by the hospital (owner, 3 Nov
2026); handover at Tumby Bay Hospital at 1512. Card on `/ao/`, related.js, hub topic `spinal` (module, walk,
stations; no MDT job or customiser yet).

## Dementia (Jo-Anne)

Walk-through `/modules/dementia-ao/` (Jo-Anne Smith 84, farmhouse near Cummins, 1840 in May, husband Ray; owner
chose home setting and pain + possible infection; all DSY-written): risk assessment, one voice, LOWLINE, acknowledge
and redirect, hearing aids, toilet, PAINAD 7 to 2, SAT +2 to 0, MSE, NEWS2 4 (new confusion), paracetamol 1 g
(CPP-013-AO), EOC Clinician: no medication, voluntary transport to Cummins Hospital with Ray. Variations: knife
(CTL-011), de-escalation fails (lorazepam/olanzapine on EOC advice, care and control), low BGL. Linked via
related.js, card on `/ao/`, hub topic `dementia`. Live 10 Nov 2026 (PR #194).

## Dementia extras: MDT job, customiser, PCR job, stations

Extras (10 Nov 2026, owner asked; all DSY-written, owner to review): MDT job `dementia` (P2, generic custom
mapping), customiser template `dementia-ao` (11 fields; page 17:00 to 20:30 (end of her day; morning paracetamol
over 4 h ago), age 80 to 89 so "An 8x-year-old" reads right, husband stays 86, sceneMinutes 56;
`scenarios/tools/convert-dementia.js`) published 10 Nov 2026; PCR job `joan` (PAINAD on the pain line, MSE in CNS);
stations `/stations/dementia/` (1 risk, STAMP, SAT; 2 LOWLINE role play with acknowledge-and-redirect lines; 3
PAINAD cards + paracetamol; 4 obs with consent, NEWS2, MSE; 5 when de-escalation fails, EOC call, CTL-125 statement;
no restraint practice). Extras live 10 Nov 2026 (PR #195).

## Dementia patient renamed

Dementia patient renamed 10 Nov 2026 (owner): Joan Pedler -> Jo-Anne Smith everywhere (Pedler is a common
Cummins-district name; avoid real local surnames); PCR job id `joanne`; customiser row updated in place (md5
checked). The narrated intro video of `/microlearning/dementia/` still says "Joan" (not re-recorded).

## Refusal against advice (Sam, 38)

New walk-through `/modules/refusal-ao/` (26 Nov 2026, owner asked for the whole Decisions "Refusal against advice"
topic): Sam, 38, type 1 diabetic, Tumby Bay township, Saturday in March, page 0948 (TB81), scene 0955, clear 1052, not
transported. Confused hypo (BGL 2.3) telling the crew to get out = invalid refusal (C fails); EOC Clinician plan;
partner Kirsty consents as Person Responsible (CTL-067); oral glucose 15 g from Kirsty, no restraint; recovers (6.4)
and refuses transport for his son's cricket final; VIRCA again = valid; EOC Clinician speaks to him; AMA form, advice,
copy left. Seven break points, six variations (boat ramp = validity cannot be determined; no EOC answer; brother's
pressure; won't take the paste; Jack is 15; changes his mind). Sources CPP-056-AO v1.0, CTL-126, CTL-067, CPP-009-AO
v4.1. Story, obs, EOC Clinician lines and the risk wording ("can come back while insulin is active", general
teaching) are DSY-written (owner to review). `relatedCodes: ["CPP-009-AO"]`. MDT job `refusal`, PCR job `sam` (with a
case card), stations, case-night deck. Customiser template `refusal-ao` (26 Nov 2026, `scenarios/tools/convert-refusal.js`, page time 07:00 to 11:00
because of the 1300 cricket final; loaded unpublished, md5 checked). Live (PR #377, merged 26 Nov 2026).

## Envenomation AR version (Greg, 28 Nov 2026)

`/modules/envenomation/?scope=ar` (CPP-030-AR v3.0, CPP-025-AR): the same job to 1522; at 1524 the EOC Clinician is
consulted before transport and advises transport and RV with clinical support en route (DSY chose this to match Ron's
AR version: owner to confirm); depart 1530, obs 1538, RV with the paramedic crew on the Flinders Highway at 1542 and
an ISBAR at the RV (own Handover panel, scope ar). AR decision at break point 6, AR objectives and a take-home line;
variation 3 names "the adult cardiac arrest protocol for your level". DSY-written (owner to review). Live (PR #391, merged 28 Nov 2026).

## Asthma AR version (Karen, 28 Nov 2026)

`/modules/asthma-ao/?scope=ar` (CPP-048-AR v3.2, CTL-083): the same job to 0248; first consult at 0235 is about
treatment and transport; at 0250 the EOC Clinician advises a repeat salbutamol MDI + spacer dose with O2 at 4 L/min via nasal cannula and
transport to Cummins Hospital with clinical support cancelled (owner, 28 Nov 2026: "go to hospital"; she is improving
and the hospital, 30 min, is closer than the paramedic, 50 min); depart 0255, then as the AO job (MDI dose 0300,
handover at Cummins Hospital ED 0325; AR treatment table adds the 0250 advice).
AR pre-brief table from CTL-083, AR decisions at break points 4, 6 and 7 (one new: who decides the transport), no IM
adrenaline anywhere, AR take-home lines and variation 2. ARs may use nasal cannula (owner, 28 Nov 2026). The customiser template
`asthma-ao` stays AO only (the converter `scenarios/tools/convert-asthma.js` was not re-run). Live (PR #394, merged 28 Nov 2026).

## Chest pain AR version (Graham, 28 Nov 2026)

`/modules/chest-pain/?scope=ar` (CPP-029-AR v2.1, CPP-025-AR): clinical support requested 2136; the crew consults the
EOC Clinician at 2137, before any GTN (the owner's AO first-dose rule is marked AO only); the EOC Clinician advises one
dose, the third counting his two sprays; GTN 2138 as in the AO story; at 2144 the update: no further GTN, transport to
Cleve Hospital with clinical support cancelled (hospital 20 min, paramedic 55; same choice the owner made for Karen,
owner to confirm). AR pre-brief table and consult box, AR criteria check, decisions, call script, ISBAR and variations
1 and 4. AO change: variation 3 now says "the adult cardiac arrest protocol for your level (CPP-002-AO for AOs)" (was
"Cardiac Arrest (Adult) - AO, CPP-002-AO"); the deck's notes show the same wording. Customiser template stays AO. Live (PR #396, merged 28 Nov 2026).

## Pain management AR version (Gary, 28 Nov 2026)

`/modules/pain-management/?scope=ar` (CPP-036-AR v3.0): clinical support requested 1858; paracetamol 1905 and Penthrox
1907 as the AO story; no ibuprofen or ketamine; at 1926 the EOC Clinician (treatment and transport) advises the second
Penthrox for the carry and transport and RV with the paramedic crew, who can give more pain relief (owner
confirmed, 28 Nov 2026); second Penthrox 1940, depart 1955, RV 2003 at the highway end of Boundary Road with an ISBAR at the
RV. AR break point 7 (what an AR has left), AR decisions, obs, take-home lines and variations 1 to 3. Live (PR #397, merged 28 Nov 2026).

## Seizures (Josh, 27, 28 Nov 2026)

`/modules/seizures-ao/`: new, AO and AR in one file. A 21st in a shearing shed about 15 km from Cleve, page 2140
(CL181), first seizure 2137, second from 2150 with no recovery, arrival 2153. AO: consult 2156, midazolam 10 mg IM in
two thighs 2158, stops 2202, trismus, 7 mm NPA 2206, Cleve Hospital (closest ED) 2230. AR: protect, positioning and
suction, consults 2156 and 2207, stops 2204 without medicines, transport to Cleve Hospital with clinical support
cancelled (owner confirmed 28 Nov 2026: hospital 20 min vs paramedic 55). Story,
times, EOC Clinician lines all DSY-written (owner to review). MDT job `seizures`, PCR `josh` and `joshAR`, card on
`/ao/`, customiser `seizures-ao` (row inserted unpublished, md5 checked; publish after merge). Live (PR #398, merged 28 Nov 2026).

## Amputation and haemorrhage (Tom, 46, 28 Nov 2026)

`/modules/amputation-ao/`: new, AO and AR in one file. A grain auger at a field bin about 18 km north of Kimba, page 1530
(KI81), Kimba Hospital 20 min, paramedic 75 min. Machinery made safe, direct pressure and elevation fail, SOF tourniquet
on the forearm 1551, two fingers bagged in iced water, methoxyflurane, EOC Clinician 1600. AO: advise the EOC Clinician
(Kimba Hospital, paramedics meet there). AR: consult regarding treatment and transport: Kimba Hospital, clinical support
cancelled (owner confirmed, 28 Nov 2026). Story, obs, times, EOC Clinician lines DSY-written; owner approved them and the surname Ashdale (28 Nov 2026). MDT job
`amputation`, PCR `tom` and `tomAR`, card on `/ao/`, customiser `amputation-ao` (published after the merge). Live (PR #400, merged 28 Nov 2026).

## Narcotic overdose (Dorothy, 74, 28 Nov 2026)

`/modules/overdose-ao/`: new, AO and short AR in one file. Owner chose an older woman on prescribed opioids. Cowell
township, page 1040 (CW81), Cowell Hospital 5 min, paramedic 70 min. New stronger fentanyl patch with the old one still
on, extra oxycodone overnight; RR 6, no gag, GCS 6. IPPV 1050; AO: consult 1053, naloxone 400 microg IM 1054, RR 10,
gags on the OPA, transport (paramedics meet at Cowell). AR: no naloxone, IPPV throughout, consult 1053: transport to
Cowell, clinical support cancelled (owner confirmed, 28 Nov 2026). The EOC Clinician's advice to take off the older
patch is DSY-written; owner chose to keep it, and approved the story, cards and the surname Ainsby (28 Nov 2026). MDT `overdose`, PCR `dorothy` and
`dorothyAR`, card on `/ao/` (replaces the old `/modules/narcotic_od/` card; the old page stays, unlinked), customiser
`overdose-ao` (published after the merge). Live (PR #402, merged 28 Nov 2026).

Stroke AR version (Frank, 28 Nov 2026): `/modules/stroke-AO/?scope=ar`. FAST replaces ROSIER, ACT and Code Stroke
(those panels scoped AO); request clinical support; EOC Clinician advises urgent transport towards Port Lincoln Hospital
and an RV with the paramedics on the road about 15 minutes out (owner chose transport and RV); ISBAR to the paramedics
at the RV. Seven break points. PCR `frankAR`. Customiser template `stroke-ao` updated with the AR version (md5 checked;
the row was already published). Live (PR #404, merged 28 Nov 2026).

Dementia AR version (Jo-Anne, 28 Nov 2026): `/modules/dementia-ao/?scope=ar`. No SAT, NEWS2 sepsis screen, oral sedation
or care and control (scoped AO); clinical support requested en route; consult at 1935: transport to Cummins Hospital,
clinical support cancelled (owner chose). AR ISBAR, variation 2 for ARs. PCR `joanneAR`. Customiser `dementia-ao` updated
(md5 checked). Refusal AR version (Sam, 28 Nov 2026): `/modules/refusal-ao/?scope=ar`. "Consent can't be gained" in place
of the invalid/valid pathways; the EOC Clinician decides; VIRCA headings on the call; AMA form as the EOC Clinician
advises (owner chose). PCR `samAR`. Customiser `refusal-ao` updated (md5 checked). Live (PR #406, merged 28 Nov 2026).

Smaller AR versions (28 Nov 2026, owner chose modules and walk-throughs): David (`/modules/anaphylaxis/?scope=ar`,
CPP-022-AR: EOC consult about transport, transport and RV about 15 min out), Mavis (`/modules/falls-ao/?scope=ar`,
CPP-045-AR: consult list, EOC Clinician at a+32: Cummins Hospital, clinical support cancelled), Daniel
(`/modules/burns/?scope=ar`, CPP-027-AR: no ibuprofen, transport and RV), Neil (`/modules/spinal-ao/?scope=ar`,
CPP-018-AR: no ibuprofen, ketamine or ondansetron; clinical support requested, then Tumby Bay Hospital with clinical
support cancelled; AR pain break point and vomiting variation), Jason (`/modules/mva-ao/?scope=ar`, CPP-064-AR and
CPP-025-AR: oxygen by mask, no AR chest trauma protocol, transport and RV as before). PCR `danielAR`, `neilAR`. Customiser
templates updated except spinal (none). Live (PR #407, merged 29 Nov 2026); AR lessons added in Supabase.

Short AR versions (29 Nov 2026): Helen (`/modules/nausea-vomiting/?scope=ar`: no antiemetic, clinical support
requested a+5, EOC Clinician a+17: Cummins Hospital, clinical support cancelled), Ian (`/modules/headache%20-ao/?scope=ar`:
FAST, paracetamol only, consult a+15: transport and RV, as in the AO story), Kevin (`/modules/APO/?scope=ar`: no GTN, the
PDE-5 question for the paramedics, consult a+9: transport and RV about 20 min out, handover at the RV), Robert
(`/modules/sepsis/?scope=ar`: no NEWS2 or ceftriaxone, consult a+10: towards Port Lincoln, RV on the Lincoln Highway,
DSY's destination). All owner's choices on 29 Nov 2026. Live (PR #409, merged 29 Nov 2026).

## Cardiac arrest, adult (Ross, 66, 29 Nov 2026)

`/modules/cardiac-arrest-ao/`: new, AO and AR in one file. Bystander CPR at the Streaky Bay bowls club (owner), SB81,
collapse 1408, page 1411, arrival 1419. The first half is common; then three endings, picked with `?ending=a|b|c` (the
module.js ending filter; links in the Overview keep mode and scope): A the Regional Team Leader, Dave, arrives (open-ended
after the ISBAR); B no support, consult, resuscitation ceased on the EOC Clinician's advice, the family; C ROSC at 1429, a
second Streaky Bay crew drives, Streaky Bay Hospital. Paramedics from Ceduna about 50 minutes (owner). AR: CPP-028-AR,
i-gel kept (owner); whether ARs ventilate without pausing once the i-gel is in is flagged for the lead instructor. MDT
`cardiac-arrest`, PCR `ross`/`rossAR` (ending C), stations, deck, customiser `cardiac-arrest-ao` (published). Live (PR #410, merged 29 Nov 2026).

## Not starting CPR (Keith, 79, Wudinna, 1 Dec 2026)

Sources: CPP-020-AO Non-Initiation of CPR v3.0 (8 Dec 2016, no review date shown; very old), CPP-040-AR v2.0 (4 Jan
2019: same list, plus "If CPR not initiated consult EOC clinician for advice"), CPG-068-P v2.1, CTL-059 Declaration of
Life Extinct (Statement for PCR), CTL-067 Consent. Owner (1 Dec 2026):
- One call, three endings (`?ending=a|b|c`): A obvious signs of death (rigor, lividity); B a valid ACD / the family
  states his wishes; C doubt, so CPR starts (the cardiac arrest protocol).
- Wudinna, morning (WU81); found in the morning by his wife, who sleeps in a separate room.
- AO crew consults the EOC Clinician; the AO does NOT declare life extinct (no CTL-059 statement by the AO). The PCR
  records what was found and the advice. AR consults as CPP-040-AR says.
- After: the crew requests SAPOL attendance; SAPOL take over the scene after speaking with the crew; SAPOL contact the
  GP to see whether a cause of death will be given, then organise the funeral director with the family.
- Built: `/modules/not-starting-cpr-ao/`, AO and AR in one file. Keith, 79, wife Joan (surname Marlowe in the MDT and
  PCR: owner to check), WU181, page 0659, arrival 0704. Common panels after the endings: telling Joan, SAPOL and the
  record. Ending C: CPR from 0705, no shock advised, consult 0715, ceased on advice 0720 (DSY). MDT `not-starting-cpr`,
  PCR `keith`/`keithAR` (ending A), stations, deck, customiser `not-starting-cpr-ao` (published). Live (PR #411, merged 1 Dec 2026).

## Children's cardiac arrest (Archie, 2, the Cummins pool, 1 Dec 2026)

Sources so far: CPP-043-AR Cardiac Arrest (Paediatric) - AR v1.0 (4 Jan 2019, read; basic care incl. OPA, 30:2, AED
with anterior/posterior pads, early EOC Clinician advice during CPR, generally continue to hospital, consult to cease).
CPP-043-AO exports blank: asked the owner for app screenshots (1 Dec 2026). Owner's choices: a toddler, 2, pulled from a
farm dam by a parent who starts CPR; farm near Cummins, summer afternoon, CU81, Cummins Hospital about 15 minutes; three
endings like Ross (A signs of life after good breaths, transport; B transport under CPR; C clinical support meets the
crew on the way).
Changed by the owner (1 Dec 2026): the job is at the Cummins swimming pool (a toddler, 2, drowning), only a short
distance from the hospital; the focus is the initial treatment and good CPR en route if that is the outcome. Proposed
endings (DSY, for the owner to confirm): A signs of life after good breaths, transport; B no signs of life, transport
under CPR; C signs of life, then re-arrest in the ambulance, CPR en route.
CPP-043-AO read from the owner's app screenshots (1 Dec 2026; no version shown): basic care incl. OPA; no signs of life:
CPR 30:2, request clinical support, AED (consider anterior/posterior pads), seek early EOC Clinician advice during CPR;
shock if safe; after: recommence CPR, when possible insert an SGA, follow the AED or EOC Clinician; return of signs of
life: stop CPR, basic care, consult, transport and notify; re-arrest: recommence. Principle: neonates 2 h to 28 days,
infants to 1 year, children 1 to 14; most arrests are respiratory first (effective ventilation essential); compressions
100 to 120, a third of chest depth; AEDs: adult pads reasonable under 8 if no paediatric mode, anterior/posterior on small
children; a pause for ventilation with basic airway AND once an SGA is in (unlike adults); leadership; early clinical
support and consult essential; generally continue to hospital; consult to cease. AR (CPP-043-AR v1.0): the same minus
the SGA and "transport and notify" ("if not already done, consult"). CPPRO-020 sizes: 2 (grey) 10 to 25 kg, 1 (pink)
2 to 5 kg (no 1.5 or 2.5 listed). Endings agreed (owner, "Ok yes"): A signs of life after good breaths, transport; B
transport under CPR; C signs of life, then re-arrest in the ambulance.
- Built: `/modules/cardiac-arrest-paeds-ao/`, AO and AR in one file. Archie, 2 (about 12 kg), mother Jess, lifeguard Mia,
  17 (surname Westbrook in the MDT and PCR: owner to check). Found 1510, page 1512 CU81, arrival 1517, pads moved
  front/back 1519, i-gel size 2 1520, early call 1521. A: signs of life 1523, Cummins Hospital 1529. B: transport under
  CPR with the lifeguard in the back (DSY). C: re-arrest 1528, pull over, then drive on (DSY). No i-gel for ARs in children
  (owner, 1 Dec 2026): the AR story uses the OPA and BVM. MDT `cardiac-arrest-paeds`, PCR `archie`/`archieAR` (ending A), stations, deck, customiser
  `cardiac-arrest-paeds-ao` (published). Live (PR #412, merged 1 Dec 2026).

## Pregnancy and birth (Emma, 29, near Elliston, 1 Dec 2026)

Sources: CPP-059-AO Pregnancy and Birth - AO v1.0 (22 Jan 2025), CPP-060-AR, CTL-128 Obstetric aide-memoire, CTL-065
Pregnancy RDR chart, CTL-061 APGAR, CPP-012-AO / CPP-035-AR Newborn Care (for after the birth). Owner (1 Dec 2026):
imminent birth at home, then three endings (A uncomplicated birth, placenta, transport; B shoulder dystocia; C breech);
near Elliston (EL crew), booked at Port Lincoln about 2 hours away; Emma, 29, 39 weeks, second baby (first labour 6
hours), partner Ben, no known complications.
- Built: `/modules/pregnancy-birth-ao/`, AO and AR in one file. Emma, 29, G2P1, 39+2 weeks, partner Ben (surname Whitfield
  in the MDT: owner to check), farmhouse 20 km from Elliston, EL181, page 0355, arrival 0410, consult 0414. A: head 0426,
  birth 0427, cord 0429, placenta 0446. B: shoulder dystocia declared at 60 s, McRoberts and suprapubic pressure on EOC
  direction (story), baby needs stimulation. C: frank breech, all-fours, parent effort only. APGARs, EBL, EOC replies DSY.
  "ARs likewise" for no manoeuvres unless directed is DSY. MDT `pregnancy`, PCR `emma`/`emmaAR` (ending A), stations,
  deck (shared builder), customiser `pregnancy-birth-ao` (published). Live (PR #414, merged 2 Dec 2026).
  Story fixes 1 Jan 2027 (owner approved; live): B and C babies respond within 10 seconds (CPP-012-AO:
  do not continue stimulation if apnoeic, white and floppy after 10 seconds); the EOC call stays open on speaker; cord cut
  0429, obs 0450 and an ending A ISBAR added. Customiser template to be updated in Supabase when it merges.
  Wording (owner, 1 Jan 2027): "birthing parent" is not used on this walk-through, the module or the stations (nor in the
  first-person version): "Emma"/"her" here, "the mother"/"her" on the other two. CPP-059-AO itself says "birthing parent".
  Same change on the old childbirth page, PPH module and walk-through, AR Day 6 stations, obstetric companion and medical
  conditions slides. "Birth parent" remains once in newborn care (`/modules/newborn-care-ao/`) and in the vehicle check notes.

## Newborn care and resuscitation (Lucy, 31, and her baby, south of Arno Bay, 2 Dec 2026)

Sources: CPP-012-AO Newborn Care and Resuscitation - AO v8.0 (22 Jan 2025), CPP-035-AR v3.0 (22 Jan 2025), CTL-128
(newborn side), CTL-061 APGAR, CTL-119 Neonatal Resus Flowchart. AR differences: no MRSOPA lock-valve or i-gel steps,
consult the EOC Clinician when breathing is still ineffective, NeoHelp/TransWarmer via consult, transport on EOC advice
to the closest ED; its BGL line reads "consult if the BGL is >= 2.5 mmol/L" (probably a typo for <=; flag to owner).
Owner (2 Dec 2026): the crew is there for the birth and the baby is born flat; 39 weeks (term); south of Arno Bay,
Port Neill crew (PT). DSY plan: three endings by the baby's response (A breathes after ventilation corrections;
B HR 60 to 100, IPPV with oxygen, then improves; C HR < 60, CPR 3:1 and urgent transport).
- Built: `/modules/newborn-care-ao/`, AO and AR in one file. Lucy, 31, third baby, 39 weeks, partner Mark (MDT surname
  Ashdown, DSY); PT181 page 2140, on scene 2155, boy born 2158 flat, meconium-stained waters. Common part: the first 30
  seconds (stop at 10 s), breaths that move the chest (MRSOPA; AR mask/head/mouth/suction + consult), oxygen at 60 s.
  Endings: A HR 130, breathes, routine care, Port Lincoln Hospital (booked); B HR 80, IPPV + O2, breathing at 2201,
  Cleve Hospital; C HR 50, CPR 3:1, HR 120 by 2203, urgent to Cleve Hospital (closest ED, about 35 min: DSY estimate).
  EOC Clinician lines with MedSTAR Kids are DSY. MDT `newborn`, PCR `newborn`/`newbornAR` (the baby's card, ending B),
  stations, deck (shared builder), customiser `newborn-care-ao` (published). Live (PR #415, merged 6 Dec 2026); eight lessons added.

## Postpartum haemorrhage (Megan, 34, Streaky Bay, 6 Dec 2026)

Sources: CPP-053-AO v5.2, CPPRO-023 v1.0, CPP-059-AO / CPP-060-AR for the birth, CTL-128. Owner (6 Dec 2026): the crew
is there for the birth, then the bleeding starts; Streaky Bay crew (SB81, day job); carbetocin AO on consult.
- Built: `/modules/pph-ao/`, AO and AR in one file. Megan, 34, fourth baby, 38 weeks, partner Rhys (MDT surname Ardley,
  DSY). Page 1510, on scene 1516, girl born 1524, placenta 1541, bleeding 1546 (~600 mL, HR 112), consult 1548.
  Endings (`?ending=`): A Tone (massage firms it), B Trauma (firm fundus, perineal tear, direct pressure), C severe
  (~1200 mL, no radial, GCS 14: carbetocin 100 microg IM on consult at 1554 (AO only), rapid transport, mobile 1556,
  Streaky Bay Hospital 1601; baby with Rhys). AR: no fundal massage (CPPRO-023 lists AO, P, ICP), no carbetocin;
  consult and clinical support (CPP-060-AR). Story, obs, losses, times and EOC Clinician lines are DSY.
  Owner: story and cards OK (7 Dec 2026). Ending C carbetocin: a placeholder from 7 Dec, then the owner confirmed
  (15 Dec 2026) "given under consult": restored in the story, PCR `megan` and the customiser template. The module
  and stations keep the carbetocin-on-consult teaching (owner, 15 Dec 2026). MDT `pph`, PCR `megan`/`meganAR` (ending C), stations, deck,
  customiser `pph-ao`. Live (PR #424, merged 6 Dec 2026).
