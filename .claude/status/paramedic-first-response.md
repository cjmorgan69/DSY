# Paramedic First Response (regional) theme

Named "Paramedic First Response" by the owner (15 Dec 2026; first called "paramedic single responder").

Started 15 Dec 2026 (owner). Build steps: `.claude/references/paramedic-first-response-recipe.md`. First topic: Stroke (owner's pick,
15 Dec 2026), on a branch, not merged (see "Built" below).

## The theme (owner, 15 Dec 2026)

- A paramedic first on scene in a regional setting, with a volunteer AO or AR crew for transport.
- Owner's regional rules (15 Dec 2026, second message), for every topic:
  - The paramedic may well travel with the transporting crew.
  - There is NO clinical support to request. Where a guideline says "request clinical support", say so and add that
    in Paramedic First Response there is none: the paramedic is the clinical support.
  - The EOC Clinician can be used for advice on any job.
  - Focus on how the paramedic adds value to the full extent of their guideline: they are the highest clinical level
    available.
  - The SAAS guidelines are written for generic (metro) paramedic practice: bring them into the regional context.
  - These paramedics have less workload and exposure, so each topic is a refresher of the key interventions and
    treatments (doses included, from the guideline or the SAAS app table, with the source named).
  - Owner, 15 Dec 2026 (third message): guidelines may overlap to give the right treatment (for example stroke and
    hypoglycaemia): show the paramedic using each guideline the patient needs. And the local hospital may benefit from
    the paramedic's help with ongoing care and the retrieval arrangements after handover. Stroke: both added to the
    module boxes and the walk-through's handover and reflection (text only; the intro video does not say them).
- Modules are based on the SAAS paramedic guidelines (CPG-xxx-P) in the SAAS Clinical app.
- For self-directed learning at first: student pages only, no facilitator version.
- No MDT jobs and no case cards (PCR model cards) for these.
- Intensive care paramedic (ICP) scope: include awareness of the ICP guideline (CPG-xxx-ICP) where it helps. Any ICP
  treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer; never shown as paramedic
  stand-alone scope.
- Session advice (15 Dec 2026): same website and repository, built in a new Claude session.
- Intro videos (owner, 15 Dec 2026): yes, but in a DIFFERENT ElevenLabs voice from Lee, so these stand apart from the
  AO modules. The voice is **Mark - Natural Conversations, voice ID `UgBBYS2sOqTuMpoF3BR0`** (owner, 15 Dec 2026),
  on `eleven_v4`; recorded under `paramedic_first_response` in `microlearning/tools/video/voice.json` (Lee stays the default for
  everything else). The videos use the same green as the AO content (owner, 15 Dec 2026; a first maroon version was changed back). Tone: centred on the key interventions and treatments in the guideline (what the paramedic does and gives, and
  when to consult), rather than background.

## Questions still open for the owner

1. Where it lives: answered (owner, 15 Dec 2026). A "Paramedic First Response" heading at the top of the open
   `/microlearning/paramedic/` page (`MODULE_SECTIONS.paramedic` in `modules.js`, `sections` in `landing.js`), the
   older paramedic modules under "More paramedic modules". Linked from a "Paramedics and nurses" tile on the main page
   (to `/microlearning/`) and an "Other clinicians" row at the bottom of Learn on your own (Paramedic and RN pages).
   RN modules are to follow on `/microlearning/rn/` the same way.
2. Which guidelines first (a suggested order is below). Stroke first (owner, 15 Dec 2026).
3. Intro videos: answered (yes, Mark; see above).
4. Lessons in Supabase after each one goes live, as for AO topics?
5. Sign-in: answered (owner, 15 Dec 2026): kept outside the DSY sign-in for now. The three modules and three
   walk-throughs are on the OPEN list in `check.js`, like the older paramedic and RN modules. Their related cards still
   link to the AO pages, which ask for a sign-in.

## Sources

- Paramedic guideline PDFs: `https://clinical.saambulance.sa.gov.au/assets/pdf/home/<Title> - P.pdf` (any "/" in the
  title dropped; see CLAUDE.md). Postpartum Haemorrhage - P and Severe Head Injury - P have no PDF ("Missing doc").
- ICP guidelines: the same pattern with ` - ICP.pdf` (63 ICP titles in the app data, 15 Dec 2026).
- Most P PDFs have no doses: take them from the SAAS app dose table in `main.*.js` (scope per level: p, icp,
  "Y" or "Consult"), and say where each dose comes from.
- The app lists 50 paramedic guidelines (15 Dec 2026): Acute Behavioural Disturbance; Acute Cardiogenic Pulmonary
  Oedema; Amputations; Anaphylaxis and Allergy; Asthma (Adult); Asthma (Paediatric); Burns; Button Battery Ingestion;
  Cardiac Arrest (Adult); Cardiac Arrest (Paediatric); Chest Pain/Acute Coronary Syndromes; Chest Trauma; COPD; Croup;
  Crush Syndrome; Declaration of Life Extinct; Envenomation; Falls; Fluid Resuscitation in Medical Emergencies;
  Headache; Hypoglycaemia; Joint Dislocations; Major Trauma: Limestone Coast; Major Trauma: Metropolitan and
  Metropolitan Fringe; Metropolitan ED Destination Triage; Narcotic Overdose; Nausea and Vomiting; Newborn Care and
  Resuscitation; Non-Initiation of CPR; Normal Labour and Delivery; Obstetric Emergencies and Complicated Pregnancies;
  Pain Management; Palliative Care; Post-ROSC Management; Postpartum Haemorrhage; Prolonged Care; Refusal Against
  Advice; Seizures; Sepsis (Adult); Sepsis (Paediatric); Severe Haemorrhage; Severe Head Injury; Severe Hypothermia;
  Spinal Injury; Stroke; Transfer of Patients Exceeding Paramedic ATP; Transfer of Patients with Blood or Blood Product
  Infusion in Progress; Traumatic or Hypoxic Brain Injury; Treat and Refer; Universal Care and Life Support.

## Suggested build order (DSY suggestion, owner to choose)

Topics where working alone in the regions with a volunteer crew for transport changes the job most:

1. Universal Care and Life Support, with Prolonged Care: the first-response paramedic's frame (what to do before the crew
   arrives, handing tasks to AOs and ARs, long transports).
2. Transfer of Patients Exceeding Paramedic ATP: when the patient needs more than the paramedic, and travelling with
   an AO crew.
3. Chest Pain/Acute Coronary Syndromes (with ICP awareness).
4. Sepsis (Adult), with Fluid Resuscitation in Medical Emergencies.
5. Severe Haemorrhage and Chest Trauma.
6. Cardiac Arrest (Adult) and Post-ROSC Management.
7. Stroke.
8. Pain Management.
9. Treat and Refer, and Refusal Against Advice.

## Already built at paramedic level (before this theme)

`/microlearning/tbi/`, `/microlearning/crush/`, `/microlearning/faint-or-fit/`, `/microlearning/asthma-copd/` (see
`microlearning.md`). They were not written for Paramedic First Response; owner to say whether they join the theme.

## Built

### Stroke (15 Dec 2026, PR #431, on a branch, not merged)

- Module `/microlearning/stroke-p/` "Stroke: Paramedic First Response", rewritten the same day for the owner's
  regional rules: CPG-018-P Stroke - P v6.0 (25 June 2026, exported 31.08.2026; no review date shown), CPG-009-P
  Hypoglycaemia - P v5.1 (22 March 2022) with the adult doses from the SAAS app table (glucose gel 40% up to 15 g PO
  if GCS allows, glucagon 1 mg IM, glucose 10% IV/IO up to 25 g titrated to GCS and BGL), CPG-048-ICP v6.1 for the ICP
  box, CTL-066 ROSIER+ACT. Boxes: what changed in v6.0, where the paramedic adds value, universal care, low BGL
  options, unstable (closest ED; "request clinical support" shown with the note that there is none), the two ROSIER
  positive pathways, Code Stroke steps (the one tile row), criteria not met, "In the regions: Paramedic First
  Response", ICP awareness. Destination checker (8 scenarios, tested at 9 h, 24 h, 60 min and BGL 3.5), ROSIER/ACT,
  hypoglycaemia dose, facility and definition tables, 12-question quiz, practical (DSY). Intro video (2:03) in Mark's
  voice, AO green, re-narrated for the rewrite. On the paramedic list in `modules.js`.
- ICP differences found (CPG-048-ICP): no "request clinical support" line for unstable patients, and no over-60-minutes
  options for ACT positive patients going to the RAH. Same pathway otherwise; no stroke medicines at any level.
- Walk-through `/modules/stroke-p/` "Stroke - Paramedic First Response" (Heather, 67, Cleve, CL81 AO crew): student
  only (`studentOnly: true`: no Facilitator / Student switch; `check.js` asks only for a related.js line). ROSIER +4,
  ACT positive, every stroke unit over an hour away, EOC Clinician sends her to Whyalla STS (DSY-written reply), a
  low-BGL decision tile (CPG-009-P options), crew brief, the paramedic travels in the back, Code Stroke call with one
  cannula, deterioration near Cowell and diversion to the closest ED with no clinical support to call. Eight break
  points.
- Both under `CPG-018-P` in `related.js`, with `relatedCodes: ["CPP-016-AO"]` so they link to the AO stroke pages.
- For the owner to review (DSY-written): the regional box's DSY points, the checker scenarios and travel times, the
  practical, the whole walk-through story including the EOC Clinician's reply and the Cowell diversion.
- Owner, 15 Dec 2026 (fourth message): drop "highest clinical level" and "here's where you add value" from the
  video's opening. Done by cutting sentence 2 out of the existing narration (no new credits): narration 0-2.71 s,
  1.4 s of silence to hold the title card, then 7.84 s on; overrides shifted and renumbered; video tag `intro.mp4?v=3`
  (1:59). The pages still use both phrases (only the video was asked about).

### Nausea, vomiting and dehydration (15 Dec 2026, PR #431, on a branch, not merged)

- Owner's brief: a patient with nausea, vomiting and hypotension (assume dehydration) on a warm to hot day.
- Guidelines: CPG-011-P Fluid Resuscitation in Medical Emergencies - P v3.2 (25 Nov 2021: old, no review date shown),
  CPG-016-P Nausea and Vomiting - P v6.1 (4 June 2025), CPG-143-P Sepsis (Adult) - P v2.0 (overlap box), ICP
  awareness from CPG-045-ICP v6.0 and CPG-178-ICP v1.0 (adds caution with physiological compensation and the
  permissive hypotension principle). App doses: DMO-025 ondansetron, DMO-008 droperidol (nausea row 16 to under 65,
  "consider smaller dose 65 and over"), DMO-029 saline. There is no heat illness guideline at paramedic level: the
  cooling steps are CPG-011-P's "dehydration secondary to hyperthermia".
- Module `/microlearning/dehydration-p/`: where the paramedic adds value, universal care and the cause (quick check),
  ondansetron adults (quick check), droperidol, ondansetron children, the fluid steps (the one tile row), the heat,
  sepsis overlap, "In the regions", ICP awareness. Fluids and antiemetic planner (8 scenarios; tested at exactly
  20 mL/kg, age 16/15, 65/64, under 1, 2 to 5 and 6 years, settling vs persisting); dose and volume tables; 12-question
  quiz; practical (DSY). Intro video (about 2 min) in Mark's voice, two takes (56.1 s and 59.2 s, 1,769 credits, noise
  floor about -88 dB), raised 7 dB with `alimiter=limit=0.7:level=false` (about -18.9 LUFS, peak -3.2 dBFS; the
  limiter's default level=true had pushed the peak to -0.1).
- Walk-through `/modules/dehydration-p/` (Val, 78, farm near Wudinna, 44 degrees, broken cooler, WU81 AO crew, Wudinna
  Hospital 20 min): cooling first, cause (sepsis considered: same first steps), 60 kg so 1200 mL, ondansetron IV,
  crew brief, EOC Clinician advice call (DSY reply), still vomiting (repeat ondansetron or droperidol with the over-65
  caution), handover at Wudinna Hospital with the paramedic staying to help with ongoing care and any retrieval.
  Seven break points.
- Both under `CPG-011-P` in `related.js`; `relatedCodes: ["CPG-016-P", "CPP-047-AO"]` (links to the AO nausea pages).
- For the owner to review (DSY-written): the hot-day points in the regional box, planner scenarios, practical, the
  whole walk-through story (Wudinna Hospital staffing, the EOC Clinician's reply, the handover help).

### Acute pulmonary oedema, CPAP on consult (15 Dec 2026, PR #431, on a branch, not merged)

- Owner's brief: an APO job with a possible use of CPAP under consult.
- Guidelines: CPG-001-P Acute Cardiogenic Pulmonary Oedema - P v4.2 (23 Apr 2020), CPG-028-ICP v5.5 (20 Oct 2020;
  CPAP criteria and ICP awareness: CPAP is ICP scope, so on EOC Clinician / SAAS Medical Officer consult only),
  CPPRO-014 CPAP v1.0 (8 Mar 2018; review date 1 Apr 2021 PASSED). App dose: DMO-014 GTN.
- Module `/microlearning/acpo-p/`: where the paramedic adds value, universal care (quick check), SL GTN (quick check),
  CPAP on consult, oxygen-driven CPAP set-up (the one tile row), not CPAP if, when to take it off, in the regions, ICP
  awareness. GTN and CPAP checker (8 scenarios; tested at SBP 100/99 and 120/119, GCS 12/11, RVI, PDE-5 windows, on
  CPAP at SBP 100, vomiting, other contraindication). "Adequate conscious state" is read as GCS 12 or more in the
  checker (DSY simplification, for the owner to confirm). Reference tables, 12-question quiz, practical (DSY).
  Intro video (1:47) in Mark's voice: two takes (57.5 s and 47.7 s, 1,591 credits, clean), raised 7 dB the same way
  (-18.5 LUFS, peak -3.1 dBFS).
- Walk-through `/modules/acpo-p/` (Barry, 74, Tumby Bay, 0250, TB181; wife Pam; sildenafil about 30 h before): two GTN,
  CPAP consult (DSY: SAAS MO approves, 8 then 12 L/min), crew arrives, EOC Clinician sends him to Port Lincoln (DSY),
  SBP 142 to 122 to 112 on the road (continue CPAP, hold GTN), handover at Port Lincoln ED with the paramedic staying
  with the CPAP and helping with the retrieval to Adelaide. Eight break points.
- Both under `CPG-001-P` in `related.js`.
- For the owner: do first-response vehicles carry an oxygen-driven CPAP device? Review the DSY parts (checker
  scenarios, practical, the whole walk-through story, the GCS 12 reading).

### Lessons, wording and the parallel sessions (15 Dec 2026)

- Six lessons added in Supabase `public.lessons` (owner, 15 Dec 2026), before the merge: the three modules and three
  walk-throughs, titled "<Topic> (Paramedic First Response)" and "<Topic> - Paramedic First Response walk-through".
  Their links work once PR #431 is merged.
- Wording (owner, 15 Dec 2026): "highest clinical level" and "where you add value" removed from every page of the
  three topics (box title now "Your role on this job"); see the recipe.
- Other sessions built paramedic pages on main under the old "single responder" name and brief (`paramedic-solo.md`):
  severe asthma module and walk-through, anaphylaxis walk-through (Leah), and PR #434 multi-trauma (since merged). They were
  gated and say "on your own"; severe asthma is listed under "More paramedic modules". Owner to say whether they join
  Paramedic First Response (rename, open, the travel-with-the-crew rule). Main's `studentOnly` code (Compare your
  thinking button) was kept in the merge; the three First Response walk-throughs set `studentOnlyNote`.

### Severe asthma and anaphylaxis brought in (15 Dec 2026, PR #431, on a branch, not merged)

- Owner: yes, bring the parallel "single responder" pages into Paramedic First Response. Done for the severe asthma
  module (`/microlearning/severe-asthma/`), Nadia's walk-through (`/modules/severe-asthma-p/`) and Leah's anaphylaxis
  walk-through (`/modules/anaphylaxis-p/`): renamed, opened (OPEN list), "request clinical support" turned into the
  EOC Clinician for advice (guideline wording kept where it is quoted, with the regional line), "working alone" turned
  into "before the crew", an "After handover" box (helping the hospital until MedSTAR) in both walk-throughs, related
  links and lessons retitled, and a lesson added for the anaphylaxis walk-through. Severe asthma is under the heading
  on the Paramedic page; the anaphylaxis walk-through is a link there (`links` on a section, no module yet).
- Severe asthma intro video (owner, 15 Dec 2026): the opening ("Severe asthma. Paramedic First Response.") and sentence 7
  ("There's no clinical support out here. Call the EOC Clinician now, not after the nebs fail.") re-recorded in one
  short take (134 credits) and spliced in; title card and the "Ask early" scene redrawn; `intro.mp4?v=2` (1:33).
- Multi-trauma: brought in later the same day (below).

### Multi-trauma brought in (15 Dec 2026, PR #431, on a branch, not merged)

- PR #434 merged into main and then into this branch. Module `/microlearning/motorcycle-trauma/` and Matt's walk-through
  `/modules/motorcycle-trauma-p/` renamed ("Multi-trauma: Paramedic First Response"), opened (OPEN list), "Working alone"
  became "The only paramedic", related links retitled.
- Kept as the other session built it on the owner's instruction there: the only paramedic for the whole job (TB81
  crew), clinical support = MedSTAR via the EOC, nearest ED Tumby Bay, help after handover until MedSTAR. This differs
  from "no clinical support to request" in the other topics: owner asked whether to align.
- Intro video (no new recording): "Alone at the roadside." cut, the narration raised 7 dB (now -19.5 LUFS), title and
  end card now "Paramedic First Response"; `intro.mp4?v=3` (1:52).
- Two lessons added in Supabase: "Multi-trauma (Paramedic First Response)" and "Multi-trauma - Paramedic First
  Response walk-through".
