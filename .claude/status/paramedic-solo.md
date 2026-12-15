# Paramedic single responder (regional) theme

> **Superseded (owner, 15 Dec 2026): this theme is now Paramedic First Response.** Read
> `.claude/status/paramedic-first-response.md` and `.claude/references/paramedic-first-response-recipe.md` and follow
> their rules: the paramedic may well travel with the transporting AO/AR crew, there is NO clinical support to request
> (the EOC Clinician for advice on any job), guidelines may overlap, the local hospital may want help with ongoing care
> and retrieval, ICP treatment only on consult, pages open (no sign-in), and do not write "on your own", "single
> responder", "highest clinical level" or "where you add value". The severe asthma and anaphylaxis pages below were
> brought into the theme on 15 Dec 2026 (PR #431). This file is kept for its build history.


Started 15 Dec 2026 (owner). Build steps: `.claude/references/paramedic-solo-recipe.md`. Built so far: severe asthma
(module and walk-through, live, PR #432; intro video, PR #433; see below) the anaphylaxis walk-through (live, PR #435; next section) and multi-trauma, motorcycle v tree
(module and walk-through, live, PR #434; below).

## Anaphylaxis walk-through

- `/modules/anaphylaxis-p/` (15 Dec 2026, owner asked for it directly): Leah, 43 (renamed from Nadia: the severe asthma
  walk-through has a Nadia), peanut, farm 30 km south-west of
  Cleve, hypotension and life-threatening bronchospasm that does not respond; the full CPG-004-P pathway (7 IM
  adrenaline doses, continuous salbutamol and 3 ipratropium per CPG-113-P, saline to 20 mL/kg, the consult,
  prednisolone; fexofenadine NOT given), CL81 AO crew (Kerry and Matt) at 1336, Cleve Hospital 1408, ICP awareness box
  (CPG-031-ICP). Live (PR #435, merged 15 Dec 2026). No module or intro video yet.
  Story, obs, AO crew and both EOC Clinician replies are DSY-written: owner to review. Owner (15 Dec 2026): no more
  saline at the 20 mL/kg consult; assume a stable GCS and a palpable radial pulse (the EOC reply says so).
- Uses the shared `studentOnly: true` switch (from the severe asthma work) with `expectedTitle`.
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
  AO modules. The voice is Mark ("Mark - Natural Conversations", `UgBBYS2sOqTuMpoF3BR0`, owner, 15 Dec 2026), conversational
  style: `paramedic_solo` in `voice.json`.
  Tone: centred on the key interventions and treatments in the guideline (what the paramedic does and gives, and
  when to consult), rather than background.

## Questions still open for the owner

1. Where it lives: inside `/microlearning/paramedic/` with the four paramedic modules already there (TBI, crush, faint
   or fit, asthma or COPD), or its own section and tile (for example "Single responder").
2. Which guidelines first (a suggested order is below).
3. Intro videos: answered (yes, Mark - Natural Conversations; see above).
4. Lessons in Supabase: answered for severe asthma (owner, 15 Dec 2026: yes, both pages added as lessons).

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

## Built

### Severe asthma, on your own (15 Dec 2026)

The owner asked for "a session on a patient with more severe to life threatening asthma". Live (PR #432, merged 15 Dec 2026; checked on the live site).

- Module `/microlearning/severe-asthma/` (paramedic list in `modules.js`; open question 1 answered provisionally:
  it sits with the four paramedic modules until the owner says otherwise). Grade it fast (CTL-049), severe and
  life-threatening steps, IPPV tile row, Working alone (DSY), ICP awareness box, checker (grade, anaphylaxis alert,
  treat as life-threatening if not improving, 20 mL/kg saline worked out from the weight, working-alone lines), doses,
  13-question quiz, optional practical, Resus Room asthma episodes (both in the RSS feed, Aug 2017).
- Walk-through `/modules/severe-asthma-p/`: Nadia, 31, 65 kg, farm off the Lincoln Highway 25 min south of Cowell,
  Saturday 2312 in July; you alone in a response vehicle, AO crew CW181 (Pat and Shaun) 15 min behind, nearest ICP
  over an hour away. Severe at the door, life-threatening at 2348 (IM adrenaline x3, saline 500 mL, continuous
  salbutamol, ipratropium x3), IPPV en route at 0010, handover at Cowell hospital 0030. EOC Clinician lines are DSY:
  priority to Cowell, notify them, they talk to MedSTAR; magnesium raised as ICP scope (consult only), not given.
- Template: `studentOnly: true` on a scenario page = no Facilitator / Student switch, student view only, and a
  "Compare your thinking" button at each break point that shows `expected` and `teaching` (`expectedTitle` names
  the box). `check.js` asks a studentOnly walk-through for a related.js line only (no topic, PCR job or /ao/ card).
- Both pages are gated at student level (not on the OPEN list): the owner to say if they should be open like the
  older paramedic modules.
- Intro video (15 Dec 2026): narrated by Mark ("Mark - Natural Conversations", `UgBBYS2sOqTuMpoF3BR0`, the owner's voice
  for this theme; see `paramedic_solo` in `voice.json`), two takes, 1:30. Live (PR #433, merged 15 Dec 2026).
- Lessons (15 Dec 2026): "Severe asthma, on your own (Paramedic microlearning)" and "Severe asthma - paramedic single
  responder walk-through" in `public.lessons`.
- Sources: CPG-113-P v3.0 (16 June 2022, exported 31.08.2026; no review date shown), CTL-049, CPG-113-ICP (no
  version in the export), CPG-181-P Prolonged Care v1.0 (15 Jan 2026), SAAS app dose table. Documents differ:
  saline (PDF "250 mL aliquots", IV; app "10 mL/kg aliquots, max 250 mL", IV/IO), IM adrenaline (PDF 500 microg;
  app 10 microg/kg, max 500 microg). The app's adult ipratropium rows link the paediatric CPG-114-P as the P guideline.
  Life-threatening section of CPG-113-P has no prednisolone; the checker says so rather than adding it.
- Owner to review: everything marked DSY (story, obs, crew, EOC and EOC Clinician lines, Working alone, practical,
  quiz wording, checker scenarios).


### Multi-trauma, motorcycle v tree (15 Dec 2026, owner's request)

The owner asked for "a session on a patient with multi trauma following a motorcycle accident, roadside, vs tree".
Built in a parallel session to severe asthma. Live (PR #434, merged 15 Dec 2026).

- Module `/microlearning/motorcycle-trauma/` "Multi-trauma: alone at the roadside" (gated at student level, not on
  the OPEN list). Added to `MODULE_LISTS.paramedic` as the default for open question 1 (owner may move it).
  Damage control resuscitation, a fluid target and TXA checker (adults 16+: TBI target when bleeding and a head
  injury are both suspected, haemorrhage target = appropriate response to verbal commands or radial pulse,
  neurogenic shock MAP 80 / SBP 100 for isolated cord injury; TXA criteria tested at HR 120 / SBP 90 / 180 min),
  chest (CPPRO-027 2MCL), spine and the helmet, pain, a "Working alone" box, an ICP awareness table, MTT and dose
  tables, 11-question quiz, Resus Room "Trauma Primary Survey" and "Traumatic Pneumothorax" (both in the RSS feed).
- Walk-through `/modules/motorcycle-trauma-p/` (Matt, 29, Tumby Bay-Ungarra Road, Sunday in May 1625, paramedic
  single responder from Tumby Bay, TB81 AO crew Jenny and Mick, 9 break points, tension pneumothorax en route,
  Tumby Bay Hospital with MedSTAR retrieving, no paramedic backup, staying to help after handover). Student version only (`studentOnly: true`, `studentOnlyNote`). Unlike severe asthma it has no
  `expected` / `teaching` behind a Compare button: the answers are in the decision `why` lines, flash cards and a
  debrief panel. Both sessions added `studentOnly`; main's version was kept at the merge.
- related.js: new key `CPG-133-P` (module + walk-through); module also listed under `CPG-144-P`.
- Sources: CPG-133-P v1.1, CPG-157-P v1.0, CPG-144-P v1.0, CPG-024-P v5.1, CPG-021-P v6.3, CPG-137-P v1.1,
  CPG-181-P v1.0, CTL-042, CTL-069, CPPRO-004 v1.1, -024 v1.1 (review Mar 2023 passed), -027 v3.0 and -037 v1.0
  (review Apr 2026 passed), -045 v1.0; ICP: Severe Haemorrhage v2.1, Chest Trauma, Pain (Adult), TBI v6.1,
  CPPRO-034 (review 2025 passed). TXA single dose, IN fentanyl 180 microg and IV fentanyl 25-50 microg from the
  SAAS app. No SAAS helmet removal procedure was found (DSY note on the page).
- Intro video: narrated by Mark (two takes, 1:50) and built (`intro.mp4`, poster, `video-src/`), 15 Dec 2026.
- Owner (15 Dec 2026): go to Tumby Bay Hospital; NO paramedic backup (no ICP, clinical support = MedSTAR via the EOC);
  the paramedic may be required to assist at the hospital after handover. Done the same day: ICP removed from the
  story, a ninth break point "After handover" (doctor leads, help within your scope, tell the EOC you are committed),
  and an "After handover" box in the module's Working alone section. Use these as the default for later topics.
- Owner (15 Dec 2026): the paramedic is the ONLY paramedic for the whole job, not just the first minutes; the
  transport crew is a volunteer AO/AR crew. Module and walk-through wording changed the same day. Intro video fixed the same day:
  sentence 5 re-recorded alone with Mark ("You're the only paramedic for the whole job", 53 credits), spliced into
  take 1, the on-screen card changed and the video re-rendered (intro.mp4?v=2).
- For the owner to review (DSY-written): the whole story and EOC Clinician replies, the Working alone box, the quiz,
  the helmet note, stopping the vehicle for the needle, and the after-handover break point (destination approved).
- Not done: lessons in Supabase (owner to ask), hub topic. Its video is not loudness-normalised (about -26 LUFS;
  severe asthma was raised to about -19 LUFS).
