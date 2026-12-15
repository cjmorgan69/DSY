/* Anaphylaxis - Paramedic First Response walk-through (Leah, 43, peanut, hypotension and life-threatening
   bronchospasm that does not respond to the first treatment). Self-directed: student view only, no facilitator version,
   no MDT job and no PCR case card. Built 15 Dec 2026 as "paramedic single responder", brought into Paramedic First
   Response the same day (owner; .claude/status/paramedic-first-response.md).
   Sources: SAAS CPG-004-P Anaphylaxis and Allergy - P v4.2 (25 November 2021), CPG-113-P Asthma (Adult) - P v3.0
   (16 June 2022), CPG-011-P Fluid Resuscitation in Medical Emergencies - P v3.2 (25 November 2021), CTL-045 Anaphylaxis
   Diagnostic Criteria, CTL-049 Asthma Severity Classification, all exported 31.08.2026. Doses not in the PDFs (volumes,
   presentations, saline route, prednisolone) are from the SAAS app dose table (DMO-002 adrenaline, DMO-016 ipratropium,
   DMO-027 prednisolone, DMO-028 salbutamol, DMO-029 saline), read 15 Dec 2026. ICP awareness only: CPG-031-ICP
   Anaphylaxis and Allergy (Adult) - ICP v6.0 (18 March 2022 update) and CPG-113-ICP Asthma (Adult) - ICP.
   The patient, story, places, times, observations, AO crew and EOC Clinician replies are a training scenario written
   by DSY for the owner to review. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,                  // self-directed: no Facilitator / Student switch (module.js)
  expectedTitle: "What a paramedic would do",
  draft: false,
  title: "Anaphylaxis - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response, AO crew for transport",
  headline: "Leah, 43: peanut anaphylaxis with hypotension and bronchospasm that won't let go, 1306",
  lead: "You're the paramedic, first on scene. The first adrenaline doesn't fix it, and nor does the second. Work the whole of CPG-004-P: repeated IM adrenaline, bronchodilators to the life-threatening asthma pathway, saline to 20 mL/kg, the consult, prednisolone, and a volunteer AO crew to get her to hospital, with you in the back. Six break points: answer each one, then compare your thinking.",
  minutes: 45,
  relatedCodes: ["CPG-113-P"],

  protocol: {
    code: "CPG-004-P", name: "Anaphylaxis and Allergy - P", version: "v4.2 (25 November 2021)", exported: "31 August 2026",
    also: [{ code: "CPG-113-P", name: "Asthma (Adult) - P", version: "v3.0 (16 June 2022)" },
           { code: "CPG-011-P", name: "Fluid Resuscitation in Medical Emergencies - P", version: "v3.2 (25 November 2021)" },
           { code: "CTL-045", name: "Anaphylaxis Diagnostic Criteria", version: "exported 31 August 2026" },
           { code: "CTL-049", name: "Asthma Severity Classification", version: "exported 31 August 2026" },
           { code: "CPG-031-ICP", name: "Anaphylaxis and Allergy (Adult) - ICP (awareness only)", version: "v6.0 (18 March 2022 update)" }]
  },
  footerNotes: [
    "The patient, story, places, times, observations, AO crew and EOC Clinician replies are a training scenario written by DSY. Points marked \"general teaching\" are not guideline text. Check it with your lead instructor.",
    "Doses and volumes the guideline PDFs leave out are from the SAAS Clinical app dose table (DMO-002, DMO-016, DMO-027, DMO-028, DMO-029). Always check the app on the job.",
    "CPG-004-P shows no review date; its latest version is from November 2021. It refers to an Appendix 1 table that is not in the exported PDF: this page uses CTL-045 Anaphylaxis Diagnostic Criteria instead."
  ],

  panels: [
    { title: "Overview", blocks: [
      { text: "A 43 year old woman with asthma and a childhood peanut allergy has eaten leftover satay at home on a farm south-west of Cleve. Twenty minutes later she has hives, a loud wheeze and a blood pressure in the seventies. You're the paramedic, first on scene in the response vehicle. The Cleve AO crew is paged for transport and you'll travel with them; until they arrive, about a quarter of an hour, it's just you." },
      { box: { title: "Learning objectives", items: [
        "Recognise anaphylaxis with CTL-045, and grade the bronchospasm with CTL-049",
        "Give IM adrenaline 10 microg/kg (single maximum 500 microg) first, and repeat it every 5 minutes while she needs it",
        "Run bronchodilators to the life-threatening pathway of CPG-113-P, with high-flow oxygen",
        "Give IV saline in 250 mL aliquots up to 20 mL/kg, aiming for SBP of 100 or more, and stop for fluid overload",
        "Consult the EOC Clinician when 20 mL/kg has not reached the target",
        "Know when prednisolone and fexofenadine fit, and when they don't",
        "Work in the right order before the crew arrives, then hand tasks to the volunteer AO crew",
        "Know what an intensive care paramedic adds, and that it happens only on consult"
      ] } },
      { box: { title: "Your kit", items: [
        "Drug kit: adrenaline 1 mg in 1 mL ampoules (several), salbutamol 5 mg in 2.5 mL nebules, ipratropium 500 microg in 1 mL nebules, prednisolone 25 mg tablets",
        "Nebuliser mask, oxygen (a full cylinder and a spare), BVM with an inline nebuliser adaptor, suction, airway kit",
        "IV cannulas and giving set, 0.9% saline 500 mL bags (three: 20 mL/kg for 70 kg is 1400 mL)",
        "Monitor, syringes, IM needles, sharps container, notepad or glove for the times"
      ] } },
      { box: { title: "Timing and resources (DSY scenario)", items: [
        "Your response from Cleve: 16 minutes",
        "Cleve AO crew (CL81, two volunteers): on scene about 14 minutes after you",
        "Cleve Hospital: 25 minutes by road from the farm",
        "Clinical support: none in Paramedic First Response",
        "EOC Clinician: by phone, for advice"
      ] } }
    ] },

    { title: "Before you start: CPG-004-P", blocks: [
      { text: "About 5 minutes. Read the pathway once, then run the job." },
      { box: { title: "Is it anaphylaxis? (CTL-045)", items: [
        "Criteria 1: acute onset (minutes to hours) involving skin, mucosa or both, AND respiratory compromise (dyspnoea, bronchospasm, stridor, hypoxaemia) and/or hypotension or end-organ dysfunction (collapse, syncope, incontinence)",
        "Criteria 2: after a likely allergen, two or more of: skin reactions; respiratory features; hypotension or end-organ dysfunction; persistent gastrointestinal symptoms (abdominal cramps, vomiting)",
        "Criteria 3: reduced blood pressure after a known allergen. Adults: SBP below 100 mmHg"
      ] } },
      { steps: [
        { t: "Universal care and life support" },
        { t: "IM adrenaline 10 microg/kg", text: "Single maximum dose 500 microg. Repeat every 5 minutes as needed. Prioritise early IM adrenaline over all other treatments." },
        { t: "Request clinical support", text: "Adults: consider. Children: must request. In Paramedic First Response there is none: call the EOC Clinician for advice (regional context, lead instructor)." },
        { t: "Bronchospasm", text: "Bronchodilators and ventilation support as per CPG-113-P Asthma (Adult)." },
        { t: "Upper airway angioedema", text: "Nebulised adrenaline 5 mg in 5 mL (6 months and over, including adults)." },
        { t: "Hypotension", text: "IV saline 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg. Adults: aim for SBP of 100 mmHg or more. Stop if signs of fluid overload. Consult the EOC Clinician if the target isn't reached after 20 mL/kg." },
        { t: "Persistent wheeze", text: "Oral prednisolone 50 mg (adult), if tolerated." },
        { t: "Persistent itch", text: "Only after systemic signs have resolved: oral fexofenadine 180 mg (12 years and over)." },
        { t: "Prompt transport", text: "To an appropriate facility, with early notification." }
      ] },
      { box: { title: "From the principles (CPG-004-P)", tone: "warn", items: [
        "There are no absolute contraindications to adrenaline in anaphylaxis. IM is the preferred route",
        "Treatment works best early, before shock develops",
        "Up to 35% of the circulating volume can leak out of the vessels within minutes: hypotension that doesn't respond promptly to adrenaline needs aggressive fluid",
        "Bronchodilators, steroids and antihistamines are adjuncts. They don't relieve airway obstruction, hypotension or shock, so they are never the first or only treatment"
      ] } }
    ] },

    { title: "Dispatch", blocks: [
      { text: "Tuesday, 1306, a hot December day. You are at the Cleve station when the job comes through. The EOC pages the Cleve AO crew for transport at the same time." },
      { box: { title: "Job details", items: [
        "Priority 1, allergic reaction, difficulty breathing, feels faint",
        "43 year old female, farm 30 km south-west of Cleve",
        "Ate leftover takeaway about 1245. Hives, can't get her breath, nearly passed out when she stood up",
        "Has asthma. Has used her Ventolin with no help. No EpiPen",
        "Caller: husband, on scene"
      ] } },
      { breakpoint: { title: "On the way", type: "Planning",
        prompts: [
          "What are you expecting, and what does that mean for your first two minutes on scene?",
          "What do you want in your hands as you walk in, and what stays in the car for now?",
          "What can the husband do for you before you get there?",
          "When do you call the EOC Clinician, and what for?"
        ],
        expected: [
          "Likely anaphylaxis with bronchospasm, and maybe hypotension: the first thing she gets is IM adrenaline (CPG-004-P)",
          "In your hands: drug kit with adrenaline, oxygen and the nebuliser, monitor. The IV kit and saline next trip, or with the crew (general teaching)",
          "Through the EOC: keep her lying down, don't let her stand or walk, unlock the gate, someone to meet you (general teaching)",
          "Clinical support: for adults, consider (CPG-004-P); for severe or life-threatening asthma, request early (CPG-113-P). Out here there is none, so call the EOC Clinician for advice once the first dose is in"
        ],
        teaching: [
          "Before the crew arrives, decide the order now: adrenaline, oxygen and the neb, the call, then the IV",
          "The AO crew is coming for transport: plan what you will hand them"
        ],
        realJob: "Volunteers need time to get to the station. Your first 15 minutes are likely just you, so know your first five actions before you open the car door.",
        cards: [{ q: "In suspected anaphylaxis, what comes before every other treatment?", a: "Early IM adrenaline: CPG-004-P says prioritise it over all other treatments." }]
      } }
    ] },

    { title: "On scene, 1322", blocks: [
      { text: "The husband meets you at the gate. Leah is on the kitchen floor, propped against a cupboard. She tried to stand and nearly fainted. She is flushed and blotchy, her lips are puffy, and she gasps two or three words at a time. There is vomit in the sink." },
      { table: { title: "First look, 1322", table: { head: ["", "Finding"], rows: [
        ["Airway", "Talking in 2 to 3 words. Voice normal, no stridor. Lips mildly swollen, tongue normal"],
        ["Breathing", "RR 32, accessory muscle use, loud expiratory wheeze, quiet at both bases. SpO2 89% on air"],
        ["Circulation", "HR 134, weak radial pulse, BP 76/44, central capillary refill 4 seconds"],
        ["Disability", "GCS 14 (E4 V4 M6), dizzy, a bit muddled about the time. BGL 6.2"],
        ["Exposure", "Hives over the trunk and arms, itchy. Vomited twice, crampy abdominal pain"],
        ["History", "Peanut allergy as a child (hives only). Asthma, salbutamol only, no preventer and no steroids. No other medicines. About 70 kg"]
      ] } } },
      { breakpoint: { title: "What is this, and what first?", type: "Decision making",
        prompts: [
          "Which CTL-045 criteria does she meet?",
          "How severe is the bronchospasm by CTL-049?",
          "What is your first action, and what dose?",
          "How do you position her?"
        ],
        expected: [
          "Anaphylaxis: criteria 1 (skin and mucosa, with respiratory compromise and hypotension), criteria 2 and criteria 3 (SBP below 100) are all met (CTL-045)",
          "Life-threatening asthma: SpO2 below 90% on air (CTL-049). Speaking in words alone would make it severe",
          "IM adrenaline 10 microg/kg: 700 microg, so the single maximum of 500 microg. 0.5 mL of 1 mg in 1 mL, lateral thigh (CPG-004-P; app DMO-002). Note the time",
          "As flat as her breathing allows; never standing or walking (general teaching; the AO protocol CPP-003-AO says the same)"
        ],
        teaching: [
          "Her own Ventolin hasn't helped, and it won't fix this: adrenaline treats the hypotension and the bronchospasm together",
          "Low BP and bad breathing pull the posture opposite ways: find the lowest position she can breathe in"
        ],
        realJob: "You don't need every observation before the first dose. Skin signs, a wheeze and a soft radial pulse after peanuts is enough.",
        decisions: [
          { q: "Leah weighs about 70 kg. What IM adrenaline dose?", options: ["700 microg (0.7 mL)", "500 microg (0.5 mL)", "300 microg (0.3 mL)"], answer: 1,
            why: "10 microg/kg x 70 kg = 700 microg, above the single maximum of 500 microg, so 500 microg: 0.5 mL of adrenaline 1 mg in 1 mL (CPG-004-P; SAAS app DMO-002)." },
          { q: "Her SpO2 is 89% on air and she talks in words. How does CTL-049 grade the asthma?", options: ["Moderate", "Severe", "Life-threatening"], answer: 2,
            why: "Any one life-threatening feature is enough: drowsy, collapsed, exhausted, cyanosed, poor respiratory effort, or SpO2 below 90% (CTL-049)." }
        ]
      } },
      { text: "1323: IM adrenaline 500 microg into the left lateral thigh.", muted: true }
    ] },

    { title: "Before the crew, 1323 to 1336", blocks: [
      { box: { title: "Before the crew: your next ten minutes", tiles: true, numbered: true, steps: [
        { t: "Adrenaline, 1323", text: "In and timed. Set a 5 minute timer on your phone or watch." },
        { t: "Oxygen and the neb, 1324", text: "High-flow oxygen with continuous nebulised salbutamol, and ipratropium 500 microg in the first neb (CPG-113-P life-threatening)." },
        { t: "The call, 1325", text: "The EOC Clinician, for advice: give the obs and the dose times, check the AO crew's ETA." },
        { t: "Reassess, 1328", text: "Five minutes after the first dose: obs and the chest. Repeat the adrenaline if she still needs it." },
        { t: "IV access, 1330", text: "Between doses, while the neb runs. Saline in 250 mL aliquots." }
      ] } },
      { box: { title: "The bronchodilators (CPG-113-P, life-threatening asthma; doses from the SAAS app)", items: [
        "High-flow oxygen",
        "Continuous nebulised salbutamol: 15 mg (7.5 mL of 5 mg in 2.5 mL) and keep it going (DMO-028)",
        "Nebulised ipratropium 500 microg (1 mL), repeat every 20 minutes, maximum 3 doses (DMO-016)",
        "If she tires and needs IPPV: inline nebulisation, small tidal volumes, slow rates, and let the chest deflate",
        "CPG-113-P also lists IM adrenaline 500 microg every 5 minutes and saline 250 mL aliquots up to 20 mL/kg: the same as CPG-004-P for her"
      ] } },
      { text: "1325, the call. In the scenario, the EOC Clinician says: \"Thanks. I'll ask about MedSTAR and let Cleve Hospital know she's coming. CL81 are about 10 minutes from you. Keep the adrenaline going every 5 minutes as she needs it and call me back with any change.\"", muted: true },
      { table: { title: "Observations", table: { head: ["", "1322", "1328 (5 min after dose 1)"], rows: [
        ["HR", "134", "138"], ["BP", "76/44", "80/48"], ["SpO2", "89% (air)", "91% (neb, oxygen)"], ["RR", "32", "30"],
        ["Wheeze", "Loud, quiet bases", "Loud, quiet bases"], ["Speech", "2 to 3 words", "2 to 3 words"], ["GCS", "14", "14"]
      ] } } },
      { text: "1328: second IM adrenaline 500 microg, right thigh. 1330: 18 G cannula in the left forearm, first go. 1331: first 250 mL of saline running.", muted: true },
      { breakpoint: { title: "Not responding", type: "Decision making",
        prompts: [
          "Five minutes after the first dose she is no better. What now?",
          "How much saline, how fast, and up to what limit?",
          "What would make you stop the saline?",
          "IV or IO if the cannula fails?"
        ],
        expected: [
          "Repeat IM adrenaline 500 microg every 5 minutes as needed; CPG-004-P sets no maximum number of doses",
          "IV saline 10 mL/kg aliquots, maximum 250 mL each, up to 20 mL/kg: for 70 kg that is 250 mL at a time, 1400 mL in all (CPG-004-P). Aim for SBP of 100 mmHg or more, and reassess after each aliquot",
          "Signs of fluid overload: stop. For example new crackles, worse breathing or a falling SpO2 (general teaching on what overload looks like)",
          "The SAAS app lists saline for anaphylaxis by the IV route at paramedic level; IV/IO is the ICP line (DMO-029). If IV fails, tell the EOC Clinician"
        ],
        teaching: [
          "No response to the first dose is common in severe anaphylaxis. It is the reason the guideline says repeat every 5 minutes",
          "The leak out of the vessels is why adrenaline alone may not lift the BP: the fluid fills the tank while the adrenaline tightens it"
        ],
        realJob: "A timer is your partner until the crew arrives. Every time it goes off: obs, chest, dose, write it down.",
        decisions: [
          { q: "1328: BP 80/48, wheeze unchanged. Five minutes since the first dose. What do you do?", options: [
            "Wait another 10 minutes for the first dose to work",
            "Repeat IM adrenaline 500 microg now",
            "Switch to nebulised adrenaline instead" ], answer: 1,
            why: "CPG-004-P: IM adrenaline 10 microg/kg, single maximum 500 microg, repeat every 5 minutes as needed. Nebulised adrenaline is for upper airway angioedema, and she has none." },
          { q: "What is the most saline she can have before you must consult?", options: ["500 mL", "1400 mL (20 mL/kg)", "2100 mL (30 mL/kg)"], answer: 1,
            why: "CPG-004-P: saline up to 20 mL/kg, then consult the EOC Clinician if SBP is still below the target. 30 mL/kg is the ICP guideline (CPG-031-ICP)." }
        ],
        cards: [{ q: "Adult anaphylaxis with hypotension: the saline target?", a: "SBP of 100 mmHg or more. 250 mL aliquots up to 20 mL/kg, stopping for fluid overload (CPG-004-P)." }]
      } },
      { box: { title: "Intensive care paramedic scope (awareness)", tone: "warn", items: [
        "CPG-031-ICP v6.0: after 2 or more IM doses, an ICP may consider continuing IM adrenaline, or IV/IO adrenaline titrated to effect: a syringe driver infusion starting at 5 microg/min and increasing by 5 microg/min as needed (consult above 50 microg/min), a manual infusion starting at 0.1 microg/kg/min, or 25 microg boluses",
        "Its principle: after 2 to 3 IM doses without a response, a slow IV infusion is preferred to boluses, to reduce extreme hypertension and ventricular arrhythmias",
        "ICP saline goes IV/IO up to 30 mL/kg; for persistent wheeze an ICP can give hydrocortisone 250 mg IV/IO/IM; CPG-113-ICP adds IV magnesium for severe asthma",
        "None of this is paramedic scope. Treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer"
      ] } },
      { text: "1333: BP 82/50, HR 136, SpO2 92%, wheeze still loud. Third IM adrenaline 500 microg, left thigh. The first 250 mL is running.", muted: true }
    ] },

    { title: "The crew arrives, 1336", blocks: [
      { text: "CL81 pull up: Kerry and Matt, both volunteer AOs. Kerry comes in with the stretcher; Matt stays at the ambulance." },
      { breakpoint: { title: "Handing tasks to the AO crew", type: "Teamwork",
        prompts: [
          "What do you give Kerry and Matt, and what do you keep?",
          "How do you get Leah to the ambulance?",
          "Who drives, who is in the back, and who tells the hospital?",
          "Do you stay on scene until the BP is up?"
        ],
        expected: [
          "Keep: every drug, the airway and the decisions. Your scope, your call (CPG-004-P doses are paramedic scope)",
          "Kerry: a full set of obs every 5 minutes called out loud, a written log of every dose and time, and the oxygen supply (the continuous neb empties a cylinder). Matt: ready the vehicle, swap in a full cylinder, drive (general teaching)",
          "She doesn't stand or walk: stretcher to her, lying as low as her breathing allows (general teaching)",
          "No: prompt transport with early notification (CPG-004-P). The treatment continues on the way: adrenaline, the neb, the saline",
          "Early notification: ask the EOC Clinician to update Cleve Hospital, or Matt calls ahead (general teaching)"
        ],
        teaching: [
          "A short, clear brief: \"Kerry, obs every 5 minutes, out loud, and write down every drug and time. Matt, full cylinder, then you drive.\"",
          "AOs give IM adrenaline only on EOC Clinician consult (CPP-003-AO). With a paramedic there, the paramedic gives the drugs"
        ],
        realJob: "Volunteers want to help. Give each one a job with a name on it, and the scene calms down.",
        decisions: [{ q: "Kerry asks what she should do first. Which is the most useful job?", options: [
          "Draw up the next adrenaline dose on her own",
          "Obs every 5 minutes, called out loud, and a written log of every dose and time",
          "Ring Leah's GP for her medication list" ], answer: 1,
          why: "The drugs stay with the paramedic. A second set of eyes on the obs, and a written log of doses and times, frees you to treat and keeps the handover accurate (general teaching)." }]
      } },
      { text: "1338: fourth IM adrenaline (BP 84/52). The first 250 mL is in; the second is running. 1342: Leah is lifted onto the stretcher and loaded. 1343: leaving for Cleve Hospital, Matt driving, Kerry and you in the back.", muted: true }
    ] },

    { title: "En route, 1343 to 1408", blocks: [
      { table: { title: "Observations and treatment en route (Kerry's log)", table: { head: ["Time", "HR", "BP", "SpO2", "RR", "Treatment"], rows: [
        ["1343", "132", "86/54", "92%", "30", "IM adrenaline 5. Ipratropium 2 (1344). Saline 500 mL in"],
        ["1348", "128", "88/56", "93%", "28", "IM adrenaline 6. Saline 750 mL in"],
        ["1352", "126", "92/58", "93%", "28", "Phrases now, nausea settled: prednisolone 50 mg oral"],
        ["1353", "126", "94/60", "94%", "26", "IM adrenaline 7. Saline 1100 mL in"],
        ["1357", "124", "94/62", "94%", "26", "Saline 1400 mL in (20 mL/kg). Radial pulse palpable, GCS 15. Chest: wheeze, no crackles"]
      ] } } },
      { breakpoint: { title: "Steroid, antihistamine and the 20 mL/kg mark", type: "Decision making",
        prompts: [
          "Her wheeze is still there at 1352. Does she get prednisolone? What do you check first?",
          "She says she's still itchy. Fexofenadine?",
          "At 1357 she has had 1400 mL and the SBP is 94. What does the guideline say now?",
          "What do you tell the EOC Clinician?"
        ],
        expected: [
          "Persistent wheeze: oral prednisolone 50 mg if tolerated (CPG-004-P). She can now swallow, isn't vomiting, and has had no steroids in the past 24 hours (SAAS app DMO-027: two 25 mg tablets)",
          "No fexofenadine: for persistent itch only after the systemic signs have resolved, and she is still hypotensive and wheezy (CPG-004-P)",
          "20 mL/kg given and SBP still below 100: consult the EOC Clinician (CPG-004-P; CPG-011-P)",
          "The consult: total adrenaline (7 doses, 3.5 mg, with times), saline 1400 mL, the bronchodilators, current obs and the chest, ETA"
        ],
        teaching: [
          "Prednisolone and fexofenadine are adjuncts: they never replace or delay adrenaline (CPG-004-P principle)",
          "Listen to the chest before each aliquot. Crackles mean stop",
          "In the scenario the EOC Clinician stops the saline at 20 mL/kg because her radial pulse is palpable and her GCS is stable, even though the SBP is 94 (the consult's decision, DSY-written)"
        ],
        realJob: "Count your doses and volumes as you go. \"Seven doses, three and a half milligrams, fourteen hundred mils\" is the sentence the EOC Clinician and the hospital need.",
        decisions: [
          { q: "1352: still hypotensive, still wheezy, and very itchy. Which oral medicine fits now?", options: [
            "Fexofenadine 180 mg for the itch",
            "Prednisolone 50 mg for the persistent wheeze, if she can swallow it",
            "Neither: oral medicines are never given in anaphylaxis" ], answer: 1,
            why: "CPG-004-P: oral prednisolone 50 mg (adult) for persistent wheeze, if tolerated. Fexofenadine is only for persistent itch after the systemic signs have resolved." },
          { q: "1357: 1400 mL in, SBP 94. What next?", options: [
            "Another 250 mL: she still isn't at 100",
            "Consult the EOC Clinician",
            "Stop treating the BP: she's improving" ], answer: 1,
            why: "CPG-004-P: consult the EOC Clinician if the target SBP isn't reached after saline up to 20 mL/kg." }
        ],
        cards: [{ q: "When does fexofenadine fit in anaphylaxis?", a: "Only for persistent itch after the systemic signs have resolved: oral 180 mg, 12 years and over (CPG-004-P)." }]
      } },
      { text: "1358, the consult. In the scenario, the EOC Clinician says: \"Thanks, that's a lot of adrenaline. Her radial pulse is palpable and her GCS is steady at 15, so no more saline: stop at the 1400 mL. Keep listening for crackles. Keep the IM adrenaline going every 5 minutes if her pressure drops or the wheeze gets worse. The doctor is waiting for you at Cleve and MedSTAR is on its way there. Call me if anything changes before you arrive.\"", muted: true },
      { text: "1402: BP 102/66, HR 124, SpO2 95%, wheeze less, speaking in sentences of four or five words. No further adrenaline needed. 1404: third ipratropium (the last, 20 minutes after the second).", muted: true }
    ] },

    { title: "Handover at Cleve Hospital, 1408", blocks: [
      { table: { title: "Last observations, 1405", table: { head: ["HR", "BP", "SpO2", "RR", "Wheeze", "Skin", "GCS"], rows: [["122", "104/66", "95% (neb, oxygen)", "24", "Moderate, better air entry", "Hives fading, lips less swollen", "15"]] } } },
      { table: { title: "ISBAR", table: { head: ["", "Example"], rows: [
        ["I", "\"I'm [name], paramedic. This is Leah Calloway, 43.\""],
        ["S", "\"Anaphylaxis to peanut at about 1245, with hypotension and life-threatening bronchospasm that didn't respond to the first two doses of adrenaline.\""],
        ["B", "\"Childhood peanut allergy, hives only. Asthma, salbutamol only, no steroids. About 70 kg. No EpiPen.\""],
        ["A", "\"At 1322: BP 76/44, HR 134, SpO2 89% on air, RR 32, words only, loud wheeze, hives, lips swollen, vomited twice. Seven IM adrenaline doses of 500 microg from 1323 to 1353, 3.5 mg in all. Continuous salbutamol with oxygen since 1324, ipratropium 500 microg times three. 1400 mL saline, then stopped on EOC Clinician advice: palpable radial pulse, GCS 15. Prednisolone 50 mg oral at 1352. Now BP 104/66, HR 122, SpO2 95%, RR 24, wheeze moderate.\""],
        ["R", "\"Last adrenaline 1353. Still wheezy on the continuous neb. No crackles. MedSTAR is on its way.\""]
      ] } } },
      { breakpoint: { title: "ISBAR handover", type: "Practical skill",
        prompts: [
          "Say the handover out loud, using Kerry's log.",
          "Did you give the total adrenaline, and the time of the last dose?",
          "Did you say why the saline stopped at 1400 mL?"
        ],
        expected: [
          "Every adrenaline dose: number, total and the time of the last one",
          "Bronchodilators with doses and times, oxygen",
          "The saline total, and that the EOC Clinician stopped it at 20 mL/kg because she had a palpable radial pulse and a stable GCS",
          "Prednisolone and its time, so the hospital doesn't double it",
          "What still worries you: the ongoing wheeze"
        ],
        teaching: ["The total dose and the time of the last dose decide what the hospital does next", "Hand over what she still needs, not only what she had"],
        realJob: "The log a volunteer kept for you is gold at handover. Thank them for it."
      } },
      { box: { title: "After handover (DSY)", items: [
        "The Cleve doctor asks you to stay until MedSTAR arrives: Leah still needs watching: the wheeze is still there after seven doses of adrenaline",
        "Tell the EOC you're staying to help with her ongoing care and the MedSTAR handover. CL81 can go back in service",
        "Anything beyond your scope stays on consult with the EOC Clinician or a SAAS Medical Officer"
      ] } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "How quickly was the first adrenaline in after you reached her? What slowed you down, or could have?",
        "Did the 5 minute timer keep the doses on time while you were also setting up the neb and the IV?",
        "When did you call the EOC Clinician, and was it the right time?",
        "How did you watch for fluid overload?",
        "Was your brief to the AO crew clear? What would you say differently?",
        "Which ICP treatments might have helped, and how would they have been arranged?"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Adrenaline first, before everything. 10 microg/kg, single maximum 500 microg, IM, every 5 minutes as needed",
        "Bronchospasm in anaphylaxis: CPG-113-P to the grade (here, life-threatening: high-flow oxygen, continuous salbutamol, ipratropium every 20 minutes up to 3)",
        "Hypotension: saline 250 mL aliquots up to 20 mL/kg, SBP 100 or more, stop for overload, then consult",
        "Prednisolone for persistent wheeze if tolerated; fexofenadine only once the systemic signs have gone",
        "Before the crew: adrenaline, oxygen and neb, the call, then the IV. With the crew: give each person a named job",
        "Beyond paramedic scope only on consult with the EOC Clinician or a SAAS Medical Officer"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. Her voice goes hoarse", text: "At 1330 her voice changes and you hear stridor. Upper airway angioedema: nebulised adrenaline 5 mg in 5 mL, after the IM dose (CPG-004-P; SAAS app DMO-002). The principle calls early airway oedema rapidly developing airway compromise and says consider early clinical support: out here, call the EOC Clinician straight away (MedSTAR is arranged through them)." } },
      { box: { title: "2. She tires", text: "At 1340 she stops talking, her breathing slows and the SpO2 falls to 84%. IPPV with inline nebulisation, small tidal volumes and slow rates, allowing the chest to deflate (CPG-113-P). Update the EOC Clinician straight away." } },
      { box: { title: "3. Crackles at 1000 mL", text: "Before the fifth aliquot you hear new crackles at both bases and her breathing is worse. Stop the saline (CPG-004-P) and consult the EOC Clinician." } },
      { box: { title: "4. A 6 year old", text: "The same reaction in a 20 kg child: IM adrenaline 200 microg (10 microg/kg), and the guideline says you must request clinical support: out here there is none, so call the EOC Clinician straight away. Saline 10 mL/kg aliquots (200 mL) up to 20 mL/kg, aiming for SBP at the lower end of normal for age on the RDR chart; prednisolone 1 mg/kg up to 50 mg (CPG-004-P). Bronchospasm by CPG-114-P Asthma (Paediatric)." } }
    ] }
  ]
};
