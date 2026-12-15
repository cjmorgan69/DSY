/* Stroke - Paramedic First Response walk-through (Heather, 67, Cleve). Paramedic First Response theme (owner,
   15 Dec 2026; see .claude/status/paramedic-first-response.md): self-directed, student page only (studentOnly), no MDT
   job or PCR card. Regional context from the owner: the paramedic is the highest clinical level, often travels with the
   transporting crew, has no clinical support to call, and can use the EOC Clinician for advice on any job. Content only: the layout lives in /microlearning/shared/module.js.
   Clinical content from SAAS CPG-018-P Stroke - P v6.0 (25 June 2026) and CTL-066 ROSIER+ACT Assessment Screening
   Tool, and CPG-009-P Hypoglycaemia - P v5.1 (22 March 2022), all exported 31.08.2026. The story, people, observations, travel times, crew actions and EOC Clinician lines
   are a training scenario written by DSY; points marked "general teaching" are not guideline text. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,                  // self-directed: no Facilitator / Student switch (see shared/module.js)
  draft: false,
  title: "Stroke - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response with an AO crew",
  headline: "Heather, 67: left-sided weakness at breakfast, Cleve",
  lead: "You're the paramedic: the highest clinical level on this job. A volunteer AO crew is coming to transport, and you'll travel with them. Heather's ROSIER and ACT point to the RAH, which is hours away, and so is every stroke unit. Eight break points to refresh the key interventions and decisions.",
  minutes: 40,

  protocol: {
    code: "CPG-018-P", name: "Stroke - P", version: "v6.0 (25 June 2026)", exported: "31 August 2026",
    also: [
      { code: "CTL-066", name: "ROSIER+ACT Assessment Screening Tool", version: "exported 31 August 2026" },
      { code: "CPG-009-P", name: "Hypoglycaemia - P", version: "v5.1 (22 March 2022)" }
    ]
  },
  relatedCodes: ["CPP-016-AO"],
  footerNotes: ["The patient, story, observations, travel times, crew actions and EOC Clinician replies are a training scenario written by DSY. Points marked \"general teaching\" are not guideline text. The regional context (no clinical support, travelling with the crew, the EOC Clinician for advice) is the lead instructor's. Check it with your lead instructor."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A weekday morning in Cleve. Heather, 67, dropped her mug at breakfast; her husband Ray says her face \"went funny\" and she couldn't get her words out. You're the paramedic, first on scene in the response vehicle and the highest clinical level on the job. The Cleve AO crew (CL81) is paged to transport, and you'll travel with them." },
      { box: { title: "Learning objectives", items: [
        "Use the minutes before the crew arrives: BGL, ROSIER, ACT, the onset time and pre-morbid function",
        "Recall the paramedic treatments for a low BGL (CPG-009-P)",
        "Follow the ROSIER positive, ACT positive pathway when the RAH is well over 60 minutes away",
        "Use the EOC Clinician for the transport plan when every stroke unit is over 60 minutes away",
        "Brief a volunteer crew and hand them tasks, then travel with them as the clinician in the back",
        "Complete the Code Stroke steps: details, notification by ISBAR (with IV access status), SAGRN arrival",
        "Change the destination to the closest ED when the patient becomes unstable on the road, with no clinical support to call",
        "Offer the local hospital your help after handover: ongoing care and the retrieval arrangements"
      ] } },
      { box: { title: "Resources (scenario)", items: [
        "You: paramedic response vehicle, monitor, BGL kit, cannulas, ROSIER+ACT card (CTL-066), phone",
        "CL81: two volunteer AOs with the ambulance, about 12 minutes behind you",
        "Cleve Hospital (ED): about 5 minutes",
        "Whyalla Hospital (STS): about 1 hour 40 minutes by road",
        "Port Lincoln Hospital (STS): about 1 hour 45 minutes by road",
        "Royal Adelaide Hospital (CSU): about 5 and a half hours by road",
        "No clinical support: you're the highest clinical level",
        "EOC Clinician: by phone, for advice on any job"
      ], note: "Travel times are DSY estimates for the scenario." } }
    ] },

    { title: "Before you start: CPG-018-P in brief", blocks: [
      { steps: [
        { t: "Universal care", text: "ROSIER and ACT. BGL: below 3.5 mmol/L, treat as per CPG-009-P (adult: oral glucose 15 g if GCS allows, IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL). Semi-recumbent if clinically appropriate." },
        { t: "Unstable?", text: "Closest ED for initial treatment. The guideline adds \"request clinical support\": out here there is none, so call the EOC Clinician if you need advice." },
        { t: "ROSIER positive, ACT negative", text: "Code Stroke if independent, under 9 hrs onset to arrival at the closest CSU/STS, and under 60 mins travel. Over 60 mins: consider direct to the CSU/STS (Code Stroke activation), or an alternate destination, e.g. country ED, and retrieval." },
        { t: "ROSIER positive, ACT positive", text: "The aim is the RAH. Code Stroke if independent, under 24 hrs onset to RAH arrival, and under 60 mins travel. Over 60 mins: consider direct to the RAH (Code Stroke activation), or an alternate destination (CSU/STS preferred) and retrieval." },
        { t: "Not met", text: "Closest CSU/STS (preferred) if under 60 mins, or an ED in a country area if unsuitable to bypass. ROSIER 0 or less but worried about a posterior stroke: call the CSU/STS to discuss." },
        { t: "Principle", text: "Consider EOC Clinician involvement for stable, eligible patients outside 60 mins of a CSU/STS. Consider emergency driving for all Code Stroke eligible patients." }
      ] }
    ] },

    { title: "Dispatch and en route", blocks: [
      { box: { title: "The job", items: [
        "Cleve, 67 year old female, possible stroke",
        "Caller: husband, on scene",
        "Dropped her mug at breakfast about 40 minutes ago. Face drooping on the left, words slurred, left arm weak",
        "Conscious and breathing. No fall",
        "You're 4 minutes away; CL81 about 12 minutes behind you"
      ] } },
      { breakpoint: { title: "Four minutes of driving", type: "Planning",
        prompts: ["Which guideline, and which version?", "Where are your stroke hospitals, and how far?", "What has to be done before the crew arrives?", "When will you call the EOC Clinician?"],
        decisions: [
          { q: "Whyalla and Port Lincoln are both well over an hour from Cleve. What does CPG-018-P suggest for a stable, eligible stroke patient that far out?", options: [
            "Wait on scene for a retrieval team",
            "Consider EOC Clinician involvement to identify the most appropriate transport plan",
            "Code Stroke is never possible over 60 minutes" ], answer: 1,
            why: "CPG-018-P principle: consider EOC Clinician involvement for transportation of clinically stable, eligible stroke patients outside 60 minutes travel time to a CSU/STS." }
        ],
        realJob: "Out here the destination is the hard part. Know your distances before you open the car door, and plan to make the call while you wait for the crew."
      } }
    ] },

    { title: "On arrival: four minutes alone", blocks: [
      { text: "Ray meets you at the door. Heather sits at the kitchen table, eyes open, a broken mug at her feet. The left side of her mouth droops and her left arm lies in her lap. She looks at you but keeps turning her eyes to the right." },
      { breakpoint: { title: "Before the crew arrives", type: "Decision making",
        prompts: ["What are your priorities on your own?", "What must you find out from Ray while he's here?", "How will you position Heather?"],
        decisions: [
          { q: "What do you measure before you decide the stroke pathway?", options: ["Temperature", "BGL", "Peak flow"], answer: 1,
            why: "CPG-018-P universal care: assess the BGL and treat if below 3.5 mmol/L as per Hypoglycaemia CPG-009-P. CTL-066: if not 3.5 or more, treat and reassess." },
          { q: "Which posture does CPG-018-P suggest, if clinically appropriate?", options: ["Flat supine", "Semi-recumbent, to optimise cerebral perfusion and minimise cerebral oedema", "Prone"], answer: 1,
            why: "Universal care: if clinically appropriate, posture semi-recumbent to optimise cerebral perfusion and minimise cerebral oedema." },
          { q: "Say Heather's BGL had been 2.6, with a GCS of 13 and a slurred, weak swallow. Which paramedic options does CPG-009-P give?", options: [
            "IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL (after a saline flush, then IV saline 100 mL)",
            "Oral glucose only",
            "None: wait for hospital" ], answer: 0,
            why: "CPG-009-P (adult): oral glucose 15 g if GCS allows, or IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL. With a weak swallow, think before giving anything by mouth (general teaching). Then reassess for stroke." }
        ],
        cards: [{ q: "What does Ray know that nobody else will?", a: "The onset time, whether she was independent before, her ID details and his phone number: all needed for the pathway and the Code Stroke steps." }],
        realJob: "The four minutes before the crew arrives are yours: BGL, ROSIER, ACT and the onset time. The lifting can wait for the crew."
      } }
    ] },

    { title: "History, observations, ROSIER and ACT", blocks: [
      { box: { title: "History (Ray)", items: [
        "\"She was fine at ten past nine. She picked up her mug and it just fell. Then her face dropped.\" He's sure of the time: the radio news had just finished",
        "No change since. No fall, no seizure, no loss of consciousness, no history of seizures",
        "Before today: fully independent. Drives, gardens, does the books for the farm",
        "History: high blood pressure, high cholesterol. Medications: amlodipine, atorvastatin. No allergies"
      ] } },
      { table: { title: "Observations", table: { head: ["HR", "BP", "RR", "SpO2", "Temp", "GCS", "BGL"], rows: [["88, regular", "178/96", "18", "95% (air)", "36.6", "14 (E4 V4 M6)", "7.1"]] } } },
      { table: { title: "Heather's ROSIER", table: { head: ["Item", "Finding", "Score"], rows: [
        ["Loss of consciousness or syncope", "No", "0"],
        ["Seizure activity and known seizure history", "No", "0"],
        ["New acute facial weakness", "Yes: left side of mouth", "+1"],
        ["New acute arm weakness", "Yes: left arm", "+1"],
        ["New acute leg weakness", "Yes: left leg", "+1"],
        ["New acute speech disturbance", "Yes: slurred", "+1"],
        ["New acute visual field defect", "Can't reliably assess", "0"],
        ["Total", "", "+4"]
      ] } } },
      { table: { title: "Heather's ACT", table: { head: ["", "Finding"], rows: [
        ["Arm", "Left arm drops within 10 seconds: positive"],
        ["Chat", "Slurred but understandable: not a severe language deficit"],
        ["Tap", "Both eyes deviated to the right, away from the weak side; doesn't turn to the left when tapped: positive"],
        ["Result", "ACT positive (Arm positive, and Tap positive)"]
      ] } } },
      { breakpoint: { title: "Which pathway?", type: "Decision making",
        prompts: ["Is Heather stable?", "Score her ROSIER and ACT.", "Which pathway applies, and what is the transport aim?", "Does she meet every criterion for it?"],
        decisions: [
          { q: "ROSIER +4, ACT positive. What is the transport aim in CPG-018-P?", options: ["The closest STS for thrombolysis", "The RAH, for eligible LVO stroke patients", "Cleve Hospital"], answer: 1,
            why: "ROSIER positive and ACT positive: the transport aim is the Royal Adelaide Hospital for eligible LVO stroke patients." },
          { q: "She's independent, about 1 hour from onset, but the RAH is about 5 and a half hours away. Which options does the guideline give?", options: [
            "None: she isn't eligible",
            "Consider transport direct to the RAH (Code Stroke activation), or to an alternate destination (CSU/STS preferred) and retrieval",
            "Cleve Hospital only" ], answer: 1,
            why: "All criteria met but over 60 mins travel time to the RAH: consider transport direct to the RAH, or to an alternate destination (CSU/STS preferred) and retrieval." }
        ],
        cards: [{ q: "When is ACT positive?", a: "Arm weakness AND either Chat (severe language deficit) or Tap (gaze deviation away from the weak side, or failure to turn to it) positive (CTL-066)." }],
        realJob: "A positive ACT changes the question from \"which STS?\" to \"how does she get to clot retrieval?\". That's a plan to make with the EOC Clinician."
      } }
    ] },

    { title: "The EOC Clinician", blocks: [
      { breakpoint: { title: "Making the call", type: "Communication",
        prompts: ["What do you need from the EOC Clinician?", "What will you tell them, in what order?", "Is she stable enough to travel a long way?"],
        decisions: [
          { q: "Which details belong in this call?", options: [
            "Her name only",
            "Onset time, ROSIER +4, ACT positive, BGL, obs (stable), independent before, the travel times, and your question about the transport plan",
            "Only the obs" ], answer: 1,
            why: "The EOC Clinician needs what decides the pathway (onset, ROSIER, ACT, independence, stability) and the distances, to identify the most appropriate transport plan (CPG-018-P principle)." }
        ],
        realJob: "\"Heather, 67, Cleve. Witnessed onset 0910. ROSIER plus 4, ACT positive with a left arm drop and gaze deviation to the right. BGL 7.1, GCS 14, BP 178 on 96, stable. Fully independent. Whyalla and Port Lincoln are both about an hour 40 by road; the RAH is five and a half hours. CL81 is two minutes out. What's the best transport plan?\" (scenario)"
      } },
      { text: "In the scenario, the EOC Clinician: \"Thanks. Make Whyalla your destination: it's an STS. Go by road now under emergency driving, and notify Whyalla's stroke coordinator as a Code Stroke through the Code Notification Line. Tell them she's ACT positive. Retrieval on to Adelaide will be worked out from there, and I'll call you if the plan changes.\"", muted: true }
    ] },

    { title: "The crew arrives", blocks: [
      { text: "CL81 pulls up. Two volunteer AOs come in with the carry chair. One will drive; the other will help you in the back. You travel with Heather: your response vehicle stays in Cleve (scenario)." },
      { breakpoint: { title: "Splitting the work", type: "Teamwork",
        prompts: ["Brief the crew in 30 seconds: what's the job, where are you going, what do you need?", "What do you hand to each AO?", "When do the cannulas and the 12 lead happen?"],
        decisions: [
          { q: "When does CPG-018-P suggest 18 g IV access in each arm and a 12 lead ECG for a Code Stroke patient?", options: [
            "On scene, before you move",
            "Provided there's no delay in transport time",
            "Never before hospital" ], answer: 1,
            why: "Code Stroke patient transport: provided no delay in transport time, consider 18 g IV access each arm and a 12 lead ECG." },
          { q: "Who confirms Heather's ID details and Ray's phone number, and when?", options: [
            "Nobody: the hospital will ask",
            "You (or an AO you ask), before you leave the house, while Ray is in the room",
            "Ray, after he arrives in Whyalla" ], answer: 1,
            why: "CPG-018-P: for a Code Stroke patient, confirm the patient's identification details and a phone number for the substitute decision maker, or a close relative or carer. The timing is a DSY suggestion." }
        ],
        cards: [{ q: "A 30-second crew brief (example)", a: "\"Heather, 67, stroke since 0910, Code Stroke to Whyalla, emergency driving. Driver: chair, stretcher, then drive. Second AO: monitor and obs in the back with me, and Ray's phone number. I'll do the lines on the road.\" (DSY example)" }],
        realJob: "A volunteer crew works best with a clear job each. Say it once, say it early, then let them do it. In the back is where you add the most: the lines, the 12 lead and the reassessment."
      } }
    ] },

    { title: "Code Stroke notification", blocks: [
      { text: "Ten minutes out of Cleve. You've got one 18 g cannula in her right arm; the vein in her left arm blew and you've stopped trying so you don't hold anything up. The 12 lead is done." },
      { breakpoint: { title: "The ISBAR call", type: "Communication",
        prompts: ["Make the Code Stroke notification to Whyalla's stroke coordinator.", "What must it confirm?", "What do you tell them about IV access?", "What happens when you arrive?"],
        decisions: [
          { q: "Which belongs in the Code Stroke notification?", options: [
            "The eligibility criteria and the ETA, and the IV access you have (one 18 g, not two)",
            "Just the ETA",
            "Nothing: the EOC Clinician has told them" ], answer: 0,
            why: "Notify Code Stroke using ISBAR including confirmation of the eligibility criteria and the ETA. If unable to achieve IV access, include this in the notification." },
          { q: "How do you confirm Code Stroke arrival at the hospital?", options: ["By text message", "Via SAGRN notification to the receiving hospital ED", "No need"], answer: 1,
            why: "CPG-018-P: confirm Code Stroke arrival to the receiving hospital ED via SAGRN notification." }
        ],
        realJob: "Tell them what you didn't get done as well as what you did. One line, not two, saves the team a surprise at the door."
      } }
    ] },

    { title: "On the road", blocks: [
      { table: { title: "Observations", table: { head: ["", "Cleve", "40 minutes out"], rows: [
        ["HR", "88 regular", "64 regular"], ["BP", "178/96", "206/112"], ["RR", "18", "12, irregular"], ["SpO2", "95% (air)", "95% (air)"], ["GCS", "14", "10 (E2 V3 M5)"], ["Other", "", "Vomited once; harder to rouse"]
      ] } } },
      { text: "Near Cowell, Heather vomits. She's harder to rouse and her GCS has fallen to 10. You roll her onto her side and suction her mouth (general teaching)." },
      { breakpoint: { title: "She's getting worse", type: "Decision making",
        prompts: ["Is Heather still stable?", "Where is she going now?", "Who needs to know?", "What do you tell your driver?"],
        decisions: [
          { q: "Heather is now unstable. What does CPG-018-P say, out here?", options: [
            "Keep going to Whyalla: it's a stroke unit",
            "Transport to the closest ED for initial treatment. There's no clinical support to request: call the EOC Clinician if you need advice",
            "Pull over and wait for retrieval" ], answer: 1,
            why: "CPG-018-P: unstable, clinically suspected stroke patients go to the closest ED for initial treatment. The guideline adds \"request clinical support\"; in Paramedic First Response there is none, and you are the highest clinical level (lead instructor)." }
        ],
        cards: [{ q: "What makes a stroke patient \"unstable\" in CPG-018-P?", a: "Physiological abnormality (one or two RDR Red flags, or any 3 Yellow, excluding pain, after standard pre-hospital treatment) with signs of physiological deterioration or significant fluctuations after standard pre-hospital treatment." }],
        realJob: "The closest ED moves as you drive. Out here it's Cowell now, not Whyalla. Nobody else is coming: tell the driver, and let the EOC Clinician and the stroke coordinator know."
      } },
      { text: "In the scenario, you divert to Cowell Hospital, about 5 minutes away, and update the EOC Clinician and Whyalla's stroke coordinator.", muted: true }
    ] },

    { title: "Handover and reflection", blocks: [
      { box: { title: "What happened (scenario)", items: [
        "Cowell Hospital ED takes the ISBAR handover: onset 0910, ROSIER +4, ACT positive, the deterioration, one 18 g cannula, the 12 lead",
        "Cowell has no stroke service, so Heather needs retrieval. The hospital asks you to stay: you help the nurses with her ongoing care (obs, airway, BGL) and with the retrieval arrangements, and give the retrieval team your history, ROSIER, ACT and onset time",
        "Ray arrives by car with her tablets; his phone number is already on the PCR",
        "The CL81 crew restocks and returns to Cleve"
      ], note: "Scenario, written by DSY from the lead instructor's notes (15 Dec 2026): the local hospital may benefit from the paramedic's help with ongoing care and retrieval." } },
      { breakpoint: { title: "Looking back", type: "Reflection",
        prompts: ["What did you do in the four minutes before the crew arrived?", "When did ACT change the plan?", "What did you add that the crew couldn't?", "Which other guidelines did you draw on, and why?", "When did the destination change, and why?", "How did you help Cowell Hospital after handover?", "What would you do differently?"],
        realJob: "As the highest clinical level on a country stroke job, your value is ACT and the destination, the low-sugar treatments if you need them, the Code Stroke call, the lines and 12 lead on the road, and spotting deterioration. Reassess the whole way, because the destination can change. Use any guideline the patient needs, not just the stroke one. And at a small hospital the job may not end at handover: ongoing care and the retrieval arrangements are part of what you bring."
      } }
    ] }
  ]
};
