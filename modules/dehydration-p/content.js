/* Nausea, vomiting and dehydration - Paramedic First Response walk-through (Val, 78, a farm near Wudinna, on a 44 degree
   day). Paramedic First Response theme (owner, 15 Dec 2026; see .claude/status/paramedic-first-response.md):
   self-directed, student page only (studentOnly), no MDT job or PCR card. Regional context from the owner: the
   paramedic often travels with the transporting crew, has no clinical support to call, can use the EOC Clinician for
   advice on any job, may use several guidelines that overlap, and may help the local hospital with ongoing care and
   retrieval. Content only: the layout lives in /microlearning/shared/module.js.
   Clinical content from SAAS CPG-011-P Fluid Resuscitation in Medical Emergencies - P v3.2 (25 November 2021),
   CPG-016-P Nausea and Vomiting - P v6.1 (4 June 2025) and CPG-143-P Sepsis (Adult) - P v2.0 (4 June 2025), all
   exported 31.08.2026, with doses from the SAAS Clinical app (DMO-025, DMO-008, DMO-029). The story, people,
   observations, travel times, crew actions, hospital and EOC Clinician lines are a training scenario written by DSY;
   points marked "general teaching" are not guideline text. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,
  studentOnlyNote: "Self-directed: answer each break point with the tiles and flash cards before you read on.",                  // self-directed: no Facilitator / Student switch (see shared/module.js)
  draft: false,
  title: "Nausea, vomiting and dehydration - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response with an AO crew",
  headline: "Val, 78: two days of vomiting in a heatwave, near Wudinna",
  lead: "It's 44 degrees and Val's evaporative cooler has broken. She's been vomiting for two days and now she's dizzy and muddled. A volunteer AO crew is coming to transport, and you'll travel with them. Seven break points to refresh the antiemetics, the fluids and the cooling, and the guidelines that overlap.",
  minutes: 40,

  protocol: {
    code: "CPG-011-P", name: "Fluid Resuscitation in Medical Emergencies - P", version: "v3.2 (25 November 2021)", exported: "31 August 2026",
    also: [
      { code: "CPG-016-P", name: "Nausea and Vomiting - P", version: "v6.1 (4 June 2025)" },
      { code: "CPG-143-P", name: "Sepsis (Adult) - P", version: "v2.0 (4 June 2025)" }
    ]
  },
  relatedCodes: ["CPG-016-P", "CPP-047-AO"],
  footerNotes: ["The patient, story, observations, travel times, crew actions, hospital and EOC Clinician replies are a training scenario written by DSY. Points marked \"general teaching\" are not guideline text. The regional context (no clinical support, travelling with the crew, the EOC Clinician for advice, guideline overlap, helping the local hospital) is the lead instructor's. Check it with your lead instructor."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A heatwave in mid December. Val, 78, lives alone on a farm about 20 minutes from Wudinna. She's had vomiting and diarrhoea for two days, the evaporative cooler broke yesterday, and today her neighbour found her dizzy and muddled. You're the paramedic, first on scene in the response vehicle. The Wudinna AO crew (WU81) is paged to transport, and you'll travel with them." },
      { box: { title: "Learning objectives", items: [
        "Work out the cause of the hypotension, and which guideline it sends you to",
        "Give saline in 250 mL aliquots up to 20 mL/kg, reassess after each, and know when to stop",
        "Start the cooling steps for dehydration from the heat",
        "Recall ondansetron (adult doses and routes) and droperidol as the second line, with the caution over 65",
        "Use the sepsis guideline where it overlaps, and the EOC Clinician for advice, with no clinical support to call",
        "Brief a volunteer crew and travel with them as the clinician in the back",
        "Offer the local hospital your help after handover: ongoing care and the retrieval arrangements"
      ] } },
      { box: { title: "Resources (scenario)", items: [
        "You: paramedic response vehicle, monitor, BGL kit, cannulas, saline 500 mL bags, ondansetron, droperidol, cold packs, phone",
        "WU81: two volunteer AOs with the ambulance, about 10 minutes behind you",
        "Wudinna Hospital: about 20 minutes. A nurse on duty and a doctor on call",
        "Port Lincoln Hospital: about 2 and a half hours by road",
        "No clinical support to request: the EOC Clinician is there for advice",
        "EOC Clinician: by phone, for advice on any job"
      ], note: "Travel times and the hospital's staffing are DSY estimates for the scenario." } }
    ] },

    { title: "Before you start: the guidelines in brief", blocks: [
      { steps: [
        { t: "Universal care", text: "Life support, posture and, where possible, treat the cause (CPG-011-P principle)." },
        { t: "Which cause?", text: "Haemorrhage: CPG-133-P. Sepsis: CPG-143-P (adult) or CPG-173-P (paediatric). Obstructive: correct reversible causes. A primary cardiac cause: not CPG-011-P. Symptomatic dehydration with hypotension: the general approach." },
        { t: "Fluids", text: "Adults: IV saline 250 mL aliquots up to 20 mL/kg. Regularly assess the response; cease if signs of fluid overload. Consult the EOC Clinician if unable to improve perfusion with 20 mL/kg. Prompt transport." },
        { t: "From the heat", text: "Remove excessive clothing, moisten the skin and enhance evaporation, cold packs to the groin and axilla (if available)." },
        { t: "Antiemetics", text: "Ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute), repeat once prn, total max 8 mg. Persisting: consider droperidol 250-500 microg IV with ECG monitoring; caution over 65, consider a smaller dose." },
        { t: "Clinical support", text: "CPG-011-P says consider it. Out here there is none: call the EOC Clinician for advice if you need it." }
      ] }
    ] },

    { title: "Dispatch and en route", blocks: [
      { box: { title: "The job", items: [
        "Rural property north of Wudinna, 78 year old female, vomiting, dizzy",
        "Caller: neighbour, on scene",
        "Vomiting and diarrhoea for two days. Can't keep water down. Dizzy when she stands and \"not making sense\"",
        "Conscious and breathing. No fall",
        "It's 44 degrees. You're 15 minutes away; WU81 about 10 minutes behind you"
      ] } },
      { breakpoint: { title: "Fifteen minutes of driving", type: "Planning",
        prompts: ["Which guidelines might you need on this job?", "What could be causing it, other than a stomach bug?", "What will you carry in from the car?", "Where's the closest hospital, and what does it have?"],
        decisions: [
          { q: "If Val is hypotensive from fluid loss, which guideline covers it?", options: [
            "CPG-133-P Severe Haemorrhage",
            "CPG-011-P Fluid Resuscitation in Medical Emergencies: symptomatic dehydration with hypotension",
            "No guideline: fluids are hospital care" ], answer: 1,
            why: "CPG-011-P: symptomatic dehydration with hypotension, adopt the general approach to fluid resuscitation." }
        ],
        cards: [{ q: "Which hypotension isn't covered by CPG-011-P?", a: "Hypotension resulting from a primary cardiac cause. Bleeding and sepsis are referred to their own guidelines." }],
        realJob: "Vomiting on a hot day is often more than gastro. Think heat, sepsis, a bleed or the heart before you get there, and take the fluids and the cold packs in with you."
      } }
    ] },

    { title: "On arrival", blocks: [
      { text: "The house is hot: the thermometer in the hallway reads 39. Val lies on the couch in a cardigan, flushed, with a bucket beside her. Her neighbour Pat says she's hardly drunk anything since yesterday and has been to the toilet \"all night\". Val knows who Pat is but not what day it is." },
      { breakpoint: { title: "The first few minutes", type: "Decision making",
        prompts: ["What are your priorities on your own?", "What can you start before the crew arrives?", "What do you need to know from Pat?"],
        decisions: [
          { q: "CPG-011-P lists three steps when dehydration is secondary to hyperthermia. Which are they?", options: [
            "Remove excessive clothing; moisten the skin and enhance evaporation; cold packs to the groin and axilla (if available)",
            "An ice bath and a fan only",
            "Wrap her in a blanket to stop her shivering" ], answer: 0,
            why: "CPG-011-P: if dehydration secondary to hyperthermia, remove excessive clothing, moisten skin and enhance evaporation, apply cold packs to groin and axilla (if available)." }
        ],
        cards: [{ q: "What does Pat know that you need?", a: "How long, how many times, what she's drunk, her usual self, her medicines, and anything like blood in the vomit or the bowel motions (general teaching)." }],
        realJob: "Off with the cardigan and a damp cloth on her skin while you take the first obs. Cooling costs nothing and starts straight away."
      } }
    ] },

    { title: "History and observations", blocks: [
      { box: { title: "History (Pat and Val)", items: [
        "Vomiting and watery diarrhoea since two days ago. No blood that Pat has seen",
        "Hardly any fluid kept down since yesterday. Cooler broken since yesterday morning",
        "Usually independent, drives to Wudinna for her shopping",
        "Medicines: a blood pressure tablet and a fluid tablet, both taken this morning (Pat found the packets)",
        "No chest pain. No cough. Not passing much urine. Weight about 60 kg (her bathroom scales)"
      ] } },
      { table: { title: "Observations (1410)", table: { head: ["HR", "BP", "RR", "SpO2", "Temp", "GCS", "BGL", "Skin"], rows: [["118, regular", "82/50", "22", "96% (air)", "38.2", "14 (E4 V4 M6)", "6.4", "Hot, dry, flushed; dry mouth; cap refill 4 s"]] } } },
      { breakpoint: { title: "What's going on?", type: "Decision making",
        prompts: ["What's the likely cause of her low BP?", "Could this be sepsis? What would make you think so?", "Does the cause change your first step?"],
        decisions: [
          { q: "Her temperature is 38.2 and her BP 82/50. If you suspect sepsis, what does CPG-143-P do with the fluids?", options: [
            "No fluids in sepsis",
            "The same rapid IV saline 250 mL aliquots up to 20 mL/kg, aiming for a MAP over 65 or an SBP over 100",
            "A litre stat, then 30 mL/kg" ], answer: 1,
            why: "CPG-143-P: suspected sepsis with MAP 65 or less or SBP 100 or less, rapid IV saline 250 mL aliquots up to 20 mL/kg, aim to achieve/maintain MAP over 65 or SBP over 100. Treatment should take priority over sepsis screening when there's apparent infection and hypotension." },
          { q: "Val weighs about 60 kg. What's the most saline CPG-011-P allows before you consult?", options: ["600 mL", "1200 mL (20 mL/kg)", "2000 mL"], answer: 1,
            why: "Adults: IV saline 250 mL aliquots up to 20 mL/kg. 60 kg x 20 = 1200 mL. Consult the EOC Clinician if unable to improve perfusion with 20 mL/kg." }
        ],
        realJob: "The heat, two days of losses and a fluid tablet this morning make dehydration the likely cause (scenario). Sepsis is still on your list: the first steps are the same, so start the saline and keep both guidelines open."
      } }
    ] },

    { title: "Fluids and the antiemetic", blocks: [
      { text: "You get an 18 g cannula into her left forearm on the second go and run the first 250 mL. Val vomits again as you tape it down." },
      { breakpoint: { title: "Treating the nausea", type: "Practical skill",
        prompts: ["Which antiemetic, which route, and why?", "How do you give it IV?", "What would make you cautious?"],
        decisions: [
          { q: "Which is the first line for Val in CPG-016-P?", options: [
            "Ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute), repeat once prn to a total of 8 mg",
            "Droperidol 500 microg IV",
            "Ondansetron 8 mg IV" ], answer: 0,
            why: "CPG-016-P: ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute), repeat once prn, total max dose 8 mg." },
          { q: "How is ondansetron prepared for IV use?", options: [
            "Given neat as a rapid push",
            "2 mL (4 mg) diluted with 2 mL saline to make 4 mg in 4 mL, slow push over at least 1 minute",
            "Added to the 500 mL bag" ], answer: 1,
            why: "SAAS Clinical app (DMO-025): dilute 2 mL ondansetron with 2 mL saline = 4 mg/4 mL; administer IV as slow push over at least 1 minute." }
        ],
        cards: [{ q: "When is ondansetron used with caution?", a: "A prior dystonic reaction to any drug, or hypersensitivity to any 5HT3-receptor antagonist (CPG-016-P). It isn't effective in preventing motion sickness." }],
        realJob: "You've got a line in for the fluids, so the IV route is there. Write the time and the dose on your glove or the PCR: the second dose and the handover depend on it."
      } }
    ] },

    { title: "The crew arrives", blocks: [
      { text: "WU81 pulls up. Two volunteer AOs come in with the stretcher. One will drive; the other will help you in the back. You'll travel with Val: your response vehicle stays at the farm, and Pat will lock up (scenario)." },
      { breakpoint: { title: "Brief, load and go", type: "Teamwork",
        prompts: ["Brief the crew in 30 seconds: what's the job, where are you going, what do you need?", "What does each AO do?", "Where are you taking her, and who could you call for advice?"],
        decisions: [
          { q: "What does CPG-011-P say about transport?", options: [
            "Treat and leave at home if she improves",
            "Prompt transport: transport to hospital is the desired outcome in all cases",
            "Wait on scene until 20 mL/kg is in" ], answer: 1,
            why: "CPG-011-P: prompt transport. Principle: transport to hospital is the desired outcome in all cases." }
        ],
        cards: [{ q: "A 30-second crew brief (example)", a: "\"Val, 78, two days of vomiting and diarrhoea, dehydrated from the heat, BP 82. Wudinna Hospital. Driver: stretcher, air con on full, then drive. Second AO: obs every five minutes, cold packs to her groin and armpits, and a vomit bag. I'll run the fluids.\" (DSY example)" }],
        realJob: "The ambulance is the coolest place she's been all day. Get her into it, keep the cooling going, and let the crew run the obs while you run the fluids."
      } },
      { text: "In the scenario, you call the EOC Clinician from the ambulance for advice. The EOC Clinician: \"Wudinna Hospital is the right call, it's 20 minutes. Keep going with the aliquots and reassess. Ring me if she's no better at 20 mL/kg.\"", muted: true }
    ] },

    { title: "On the road", blocks: [
      { table: { title: "Observations", table: { head: ["", "1410 (arrival)", "1430 (500 mL)", "1445 (750 mL)"], rows: [
        ["HR", "118", "110", "102"], ["BP", "82/50", "90/56", "102/62"], ["RR", "22", "20", "18"], ["SpO2", "96%", "97%", "97%"], ["GCS", "14", "14", "15"], ["Temp", "38.2", "37.9", "37.6"]
      ] } } },
      { text: "Fifteen minutes after the ondansetron, Val is still retching into the bag. Her chest sounds clear." },
      { breakpoint: { title: "Still vomiting", type: "Decision making",
        prompts: ["What are your options now?", "What do you need running if you give droperidol?", "Is she responding to the fluids? How do you know?", "When would you stop the saline?"],
        decisions: [
          { q: "Ondansetron 4 mg didn't settle it. Which options does CPG-016-P give?", options: [
            "Repeat ondansetron 4 mg once (total 8 mg), or consider droperidol 250-500 microg IV as the second line",
            "Ondansetron 8 mg more",
            "Nothing more before hospital" ], answer: 0,
            why: "Ondansetron: repeat once prn, total max 8 mg. If nausea and/or vomiting persist, consider droperidol 250-500 microg IV." },
          { q: "Val is 78. If you choose droperidol, what does the guideline say?", options: [
            "Not over 65",
            "Use with caution over 65 and consider a smaller dose; ECG acquisition and ongoing monitoring for QT prolongation",
            "Give 1 mg" ], answer: 1,
            why: "CPG-016-P: droperidol should be used with caution in patients over 65 years, with a consideration for a smaller dose. ECG acquisition and ongoing monitoring are recommended due to a small risk of QT prolongation." },
          { q: "When does the saline stop?", options: [
            "At signs of fluid overload, or at 20 mL/kg (consult the EOC Clinician if perfusion hasn't improved)",
            "Only at hospital",
            "When the bag runs out" ], answer: 0,
            why: "CPG-011-P: regularly assess response to treatment; cease if signs of fluid overload present; consult the EOC Clinician if unable to improve perfusion with 20 mL/kg." }
        ],
        cards: [{ q: "How do you draw up droperidol for nausea?", a: "Add 10 mg to a 100 mL saline bag, then draw off 2.5 to 5 mL: that's 250 to 500 microg. Slow push over at least 1 minute (CPG-016-P)." }],
        realJob: "In the scenario you repeat the ondansetron and she settles. Her BP is coming up with each aliquot, so you keep going, one 250 mL at a time, listening to her chest between them."
      } }
    ] },

    { title: "Handover and the local hospital", blocks: [
      { box: { title: "What happened (scenario)", items: [
        "Wudinna Hospital: the nurse on duty takes the ISBAR handover. 750 mL saline with the times, ondansetron 4 mg IV twice with the times, the cooling, the obs trend, her medicines",
        "The doctor on call is 20 minutes away. The nurse asks you to stay: you help with Val's ongoing care (obs, cooling, the fluids) until the doctor arrives",
        "If Val needs transfer to Port Lincoln, you help the hospital with the retrieval arrangements and give the retrieving team your history and the fluid and drug times",
        "The WU81 crew restocks and returns to station. One of them drops you back to the farm for your vehicle"
      ], note: "Scenario, written by DSY from the lead instructor's notes (15 Dec 2026): the local hospital may benefit from the paramedic's help with ongoing care and retrieval." } },
      { breakpoint: { title: "Looking back", type: "Reflection",
        prompts: ["What did you start before the crew arrived?", "Which guidelines did you use, and where did they overlap?", "How did you know the fluids were working?", "What did you add that the crew couldn't?", "How did you help Wudinna Hospital after handover?", "What would you do differently?"],
        realJob: "On a hot-day vomiting job, the key parts are the cause, the cooling, the fluids one aliquot at a time and the antiemetics, with the times written down. Use every guideline the patient needs, not just one. And at a small hospital the job may not end at handover: ongoing care and the retrieval arrangements are part of what you bring."
      } }
    ] }
  ]
};
