# Paramedic single responder (regional) theme

Started 15 Dec 2026 (owner). Build steps: `.claude/references/paramedic-solo-recipe.md`.

## Built

- Anaphylaxis walk-through `/modules/anaphylaxis-p/` (15 Dec 2026, owner asked for it directly): Nadia, 43, peanut,
  farm 30 km south-west of Cleve, hypotension and life-threatening bronchospasm that does not respond; the full
  CPG-004-P pathway (7 IM adrenaline doses, continuous salbutamol and 3 ipratropium per CPG-113-P, saline to 20 mL/kg,
  the consult, prednisolone; fexofenadine NOT given), CL81 AO crew (Kerry and Matt) at 1336, Cleve Hospital 1408,
  ICP awareness box (CPG-031-ICP). On a branch, not merged. No module or intro video yet (voice still to be chosen).
  Story, obs, AO crew and both EOC Clinician replies are DSY-written: owner to review. Owner (15 Dec 2026): no more
  saline at the 20 mL/kg consult; assume a stable GCS and a palpable radial pulse (the EOC reply says so).
- Template: `selfDirected: true` (with `levelLabel`) in a walk-through's content.js removes the Facilitator / Student
  switch and puts the expected reasoning and teaching points behind a "Compare your thinking" toggle at each break
  point. `check.js` treats `/modules/<name>-p/` walk-throughs as paramedic ones: only a `related.js` line is required.
- Source notes: CPG-004-P v4.2 (25 Nov 2021) shows no review date and points to an Appendix 1 table missing from the
  PDF (CTL-045 used). Its principle mentions IV adrenaline, which is ICP only in the app. Paramedic saline for
  anaphylaxis is IV only in the app (IV/IO is the ICP line).

## The theme (owner, 15 Dec 2026)

- A single paramedic responder in a regional setting, with a volunteer AO or AR crew as backup for transport.
- Modules are based on the SAAS paramedic guidelines (CPG-xxx-P) in the SAAS Clinical app.
- For self-directed learning at first: student pages only, no facilitator version.
- No MDT jobs and no case cards (PCR model cards) for these.
- Intensive care paramedic (ICP) scope: include awareness of the ICP guideline (CPG-xxx-ICP) where it helps. Any ICP
  treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer; never shown as paramedic
  stand-alone scope.
- Session advice (15 Dec 2026): same website and repository, built in a new Claude session.
- Intro videos (owner, 15 Dec 2026): yes, but in a DIFFERENT ElevenLabs voice from Lee, so these stand apart from the
  AO modules. Voice chosen (owner, 15 Dec 2026): Mark (conversational) = "Mark - Natural Conversations", voice_id
  UgBBYS2sOqTuMpoF3BR0 (in the owner's ElevenLabs workspace; young American, casual). Recorded in `voice.json`
  under `paramedic_solo`. Test one short line first (new voice, model not yet tried).
  Tone: centred on the key interventions and treatments in the guideline (what the paramedic does and gives, and
  when to consult), rather than background.

## Questions still open for the owner

1. Where it lives: inside `/microlearning/paramedic/` with the four paramedic modules already there (TBI, crush, faint
   or fit, asthma or COPD), or its own section and tile (for example "Single responder").
2. Which guidelines first (a suggested order is below).
3. Intro videos: answered (yes, Mark - Natural Conversations; see above).
4. Lessons in Supabase after each one goes live, as for AO topics?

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

1. Universal Care and Life Support, with Prolonged Care: the single responder's frame (what to do before the crew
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
`microlearning.md`). They were not written for a single responder; owner to say whether they join the theme.
