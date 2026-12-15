# Paramedic single responder (regional) theme

Started 15 Dec 2026 (owner). Status: first topic built (multi-trauma, below), on a branch, not merged. Build steps: `.claude/references/paramedic-solo-recipe.md`.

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
  AO modules. Voice chosen (15 Dec 2026): Mark - Natural Conversations (UgBBYS2sOqTuMpoF3BR0), eleven_v4, [calmly];
  see `paramedic_solo` in `microlearning/tools/video/voice.json`.
  Tone: centred on the key interventions and treatments in the guideline (what the paramedic does and gives, and
  when to consult), rather than background.

## Questions still open for the owner

1. Where it lives: inside `/microlearning/paramedic/` with the four paramedic modules already there (TBI, crush, faint
   or fit, asthma or COPD), or its own section and tile (for example "Single responder").
2. Which guidelines first (a suggested order is below).
3. Intro videos: answered (yes, a different voice, owner choosing it; see above).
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

## Topic 1: Multi-trauma, motorcycle v tree (15 Dec 2026, owner's request)

The owner asked for "a session on a patient with multi trauma following a motorcycle accident, roadside, vs tree".
On a branch, not merged (PR #434).

- Module `/microlearning/motorcycle-trauma/` "Multi-trauma: alone at the roadside" (gated at student level, not on
  the OPEN list). Added to `MODULE_LISTS.paramedic` as the default for open question 1 (owner may move it).
  Damage control resuscitation, a fluid target and TXA checker (adults 16+: TBI target when bleeding and a head
  injury are both suspected, haemorrhage target = appropriate response to verbal commands or radial pulse,
  neurogenic shock MAP 80 / SBP 100 for isolated cord injury; TXA criteria tested at HR 120 / SBP 90 / 180 min),
  chest (CPPRO-027 2MCL), spine and the helmet, pain, a "Working alone" box, an ICP awareness table, MTT and dose
  tables, 11-question quiz, Resus Room "Trauma Primary Survey" and "Traumatic Pneumothorax" (both in the RSS feed).
- Walk-through `/modules/motorcycle-trauma-p/` (Matt, 29, Tumby Bay-Ungarra Road, Sunday in May 1625, paramedic
  single responder from Tumby Bay, TB81 AO crew Jenny and Mick, 9 break points, tension pneumothorax en route,
  Tumby Bay Hospital with MedSTAR retrieving, no paramedic backup, staying to help after handover). Student version only: new `studentOnly: true`
  option in `module.js` (no Facilitator / Student switch). `check.js` now lets `modules/<name>-p/` walk-throughs go
  without a hub topic, PCR job or /ao/ card (they still need a related.js line).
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
- Not done: lessons in Supabase (open question 4), hub topic.
