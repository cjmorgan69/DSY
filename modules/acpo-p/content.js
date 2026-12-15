/* Acute pulmonary oedema - Paramedic First Response walk-through (Barry, 74, Tumby Bay, 0250, TB181 AO crew).
   Paramedic First Response theme (owner, 15 Dec 2026; see .claude/status/paramedic-first-response.md): self-directed,
   student page only (studentOnly), no MDT job or PCR card. Owner's brief: an APO job with possible use of CPAP under
   consult. Regional context from the owner: no clinical support to call, the EOC Clinician for advice on any job, ICP
   treatment only on consult with the EOC Clinician or a SAAS Medical Officer, travelling with the crew, guidelines
   overlap, helping the hospital with ongoing care and retrieval. Content only: the layout lives in
   /microlearning/shared/module.js.
   Clinical content from SAAS CPG-001-P Acute Cardiogenic Pulmonary Oedema - P v4.2 (23 April 2020), CPG-028-ICP v5.5
   (20 October 2020) and CPPRO-014 Continuous Positive Airway Pressure v1.0 (8 March 2018; review date 1 April 2021
   passed), exported 31.08.2026, with GTN from the SAAS Clinical app (DMO-014). The story, people, observations, 12 lead,
   travel times, crew actions, hospital and EOC Clinician / Medical Officer lines are a training scenario written by DSY;
   points marked "general teaching" are not guideline text. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,
  studentOnlyNote: "Self-directed: answer each break point with the tiles and flash cards before you read on.",                  // self-directed: no Facilitator / Student switch (see shared/module.js)
  draft: false,
  title: "Acute pulmonary oedema - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response with an AO crew",
  headline: "Barry, 74: woke at 0230 drowning, Tumby Bay",
  lead: "Barry woke at half past two unable to breathe. He's sitting on the edge of the bed, frothing, talking in single words. A volunteer AO crew is coming to transport, and you'll travel with them. GTN first, then a consult for CPAP. Eight break points.",
  minutes: 40,

  protocol: {
    code: "CPG-001-P", name: "Acute Cardiogenic Pulmonary Oedema - P", version: "v4.2 (23 April 2020)", exported: "31 August 2026",
    also: [
      { code: "CPG-028-ICP", name: "Acute Cardiogenic Pulmonary Oedema - ICP", version: "v5.5 (20 October 2020)" },
      { code: "CPPRO-014", name: "Continuous Positive Airway Pressure", version: "v1.0 (8 March 2018), review date 1 April 2021 has passed" }
    ]
  },
  relatedCodes: ["CPP-001-AO"],
  footerNotes: ["The patient, story, observations, 12 lead, travel times, crew actions, hospital and EOC Clinician / Medical Officer replies are a training scenario written by DSY. Points marked \"general teaching\" are not guideline text. CPAP is Intensive Care Paramedic scope: in Paramedic First Response it is used only on consult (lead instructor). Check with your lead instructor whether your vehicle carries an o_two CPAP device."],

  panels: [
    { title: "Overview", blocks: [
      { text: "0250, a weeknight in Tumby Bay. Barry, 74, has heart failure. His wife Pam rang 000: he woke at half past two and can't get his breath. You're the paramedic, first on scene in the response vehicle. The Tumby Bay AO crew (TB181) is paged to transport, and you'll travel with them." },
      { box: { title: "Learning objectives", items: [
        "Recognise ACPO and start universal care with the focus on posture, oxygenation and a 12 lead",
        "Check the GTN criteria, including the PDE-5 inhibitor windows, and give SL GTN with the ECG and BP running",
        "Know the CPAP criteria and contraindications, and make the consult call to the EOC Clinician",
        "Set up the o_two CPAP safely, and know when to take it off",
        "Brief a volunteer crew and travel with them as the clinician in the back",
        "Work out the destination with the EOC Clinician when the guideline's destinations are for Adelaide",
        "Offer the hospital your help after handover: ongoing care and the retrieval arrangements"
      ] } },
      { box: { title: "Resources (scenario)", items: [
        "You: paramedic response vehicle, monitor with 12 lead, oxygen, GTN, o_two CPAP device and harness, phone",
        "TB181: two volunteer AOs with the ambulance, about 10 minutes behind you",
        "Tumby Bay Hospital: about 5 minutes",
        "Port Lincoln Hospital: about 50 minutes by road",
        "No clinical support to request: the EOC Clinician is there for advice",
        "EOC Clinician: by phone, for advice on any job, and for the CPAP consult"
      ], note: "Travel times are DSY estimates for the scenario. Whether a first-response vehicle carries CPAP is for your lead instructor to confirm." } }
    ] },

    { title: "Before you start: the guidelines in brief", blocks: [
      { steps: [
        { t: "Universal care", text: "Focus on posture, oxygenation and a 12 lead ECG. Morphine and IV fluid are not recommended." },
        { t: "SL GTN", text: "300 microg every 5 mins prn if SBP 100 or more, an adequate conscious state, and no sildenafil, vardenafil or avanafil within 24 hrs or tadalafil within 48 hrs. Caution in suspected RV injury. Continuous ECG and a manual BP every 3 mins first." },
        { t: "CPAP", text: "CPG-001-P: request early clinical support for CPAP. Out here there's none: CPAP is ICP scope, on consult with the EOC Clinician. ICP criteria: ACPO and SBP 120 or more; 5 to 10 cmH2O via the o_two device (8 to 12 L/min)." },
        { t: "Not CPAP if", text: "Inadequate respiratory effort, suspected pneumothorax, unconscious, cardiogenic shock, chest trauma, upper GI bleed or recent gastric surgery, nausea or vomiting. Also hypotension, GCS under 12, facial trauma, epistaxis." },
        { t: "CPAP off if", text: "SBP under 100, deterioration or falling SpO2, intolerance or agitation, falling conscious state, can't protect the airway, copious secretions, vomiting." },
        { t: "Transport", text: "Transport and notify the receiving facility. Unstable: the closest ED." }
      ] }
    ] },

    { title: "Dispatch and en route", blocks: [
      { box: { title: "The job", items: [
        "Tumby Bay, 74 year old male, breathing difficulty",
        "Caller: wife, on scene",
        "Woke at 0230 short of breath, can't lie down, \"bubbly\" breathing. History of heart failure",
        "Conscious. Speaking in single words",
        "You're 6 minutes away; TB181 about 10 minutes behind you"
      ] } },
      { breakpoint: { title: "Six minutes of driving", type: "Planning",
        prompts: ["What do you think this is, and which guideline?", "What do you carry in?", "What will you need to know before you give GTN?", "When will you call the EOC Clinician?"],
        decisions: [
          { q: "CPG-001-P says to request early clinical support for CPAP. What does that mean out here?", options: [
            "Wait for an ICP to drive from Port Lincoln",
            "There's no clinical support to request: CPAP is ICP scope, so call the EOC Clinician for a consult",
            "CPAP isn't possible" ], answer: 1,
            why: "CPG-001-P: request early clinical support for CPAP and potentially IV GTN. In Paramedic First Response there is none; ICP treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer (lead instructor)." }
        ],
        realJob: "Take in the oxygen, the monitor, the GTN and the CPAP kit in one trip. A drowning patient can't wait for a second trip to the car."
      } }
    ] },

    { title: "On arrival", blocks: [
      { text: "Barry sits on the edge of the bed, hands braced on his knees, lips dusky, pink froth at his mouth. You can hear the crackles from the doorway. Pam has his tablets in a shoebox." },
      { breakpoint: { title: "The first minute", type: "Decision making",
        prompts: ["What are your first three things?", "How do you position him?", "What do you look for on the 12 lead?"],
        decisions: [
          { q: "CPG-001-P's universal care has a focus. What is it?", options: [
            "Posture, oxygenation and a 12 lead ECG",
            "IV access and a fluid bolus",
            "Morphine for the distress" ], answer: 0,
            why: "Universal care with focus on posture, oxygenation and a 12 lead ECG. Morphine and IV fluid are not recommended in ACPO." }
        ],
        cards: [{ q: "How do you sit him? (general teaching)", a: "Upright, legs down over the edge of the bed, supported. Don't lie him back for the monitor: bring the monitor to him." }],
        realJob: "Keep him sitting up the whole job: on the bed, in the carry chair and on the stretcher. Laying him flat can make him much worse."
      } }
    ] },

    { title: "History, observations and GTN", blocks: [
      { box: { title: "History (Pam and Barry)", items: [
        "Heart failure for three years. Fluid tablet and a blood pressure tablet. Two admissions to Port Lincoln last year",
        "Usually walks to the shop. Short of breath on hills lately; ankles more swollen this week",
        "No chest pain. No cough or fever",
        "PDE-5 inhibitors? Pam fetches the packet: sildenafil, last taken the night before last, about 30 hours ago"
      ] } },
      { table: { title: "Observations (0258, on oxygen)", table: { head: ["HR", "BP", "RR", "SpO2", "Temp", "GCS", "BGL", "Chest"], rows: [["116, sinus tachycardia", "186/104", "34", "84%", "36.6", "15", "7.8", "Crackles both sides to the mid zones"]] } } },
      { text: "12 lead (scenario): sinus tachycardia, no ST elevation." },
      { breakpoint: { title: "Can he have GTN?", type: "Decision making",
        prompts: ["Run through the GTN criteria aloud.", "What has to be running before the first dose?", "What would change your mind?"],
        decisions: [
          { q: "Sildenafil about 30 hours ago. Does that stop GTN?", options: [
            "Yes: no GTN for 48 hours after any PDE-5 inhibitor",
            "No: sildenafil's window is 24 hours (48 hours is for tadalafil)",
            "Only half a dose" ], answer: 1,
            why: "CPG-001-P: no use of PDE-5 inhibitors within 24 hrs (sildenafil, vardenafil or avanafil) or 48 hrs (tadalafil). Pin down the name and the time: tadalafil 30 hours ago would mean no GTN." },
          { q: "What's the dose and the monitoring?", options: [
            "300 microg SL every 5 minutes prn, with continuous ECG and a manual BP every 3 minutes, started before the first dose",
            "300 microg SL once, BP at hospital",
            "600 microg SL every 15 minutes" ], answer: 0,
            why: "SL GTN 300 microg every 5 mins prn while SBP is 100 or more. Continuous ECG and manual BP every 3 minutes are recommended during nitrates and must precede GTN." }
        ],
        realJob: "Ask everyone about the little blue pill, and ask for the packet. The name and the time decide whether you can give GTN."
      } }
    ] },

    { title: "The CPAP consult", blocks: [
      { table: { title: "Observations", table: { head: ["", "0258", "0306 (2 GTN)"], rows: [
        ["HR", "116", "110"], ["BP", "186/104", "164/94"], ["RR", "34", "30"], ["SpO2 (oxygen)", "84%", "87%"], ["GCS", "15", "15"]
      ] } } },
      { text: "Two GTN in, Barry's still working hard and his SpO2 is 87% on oxygen. He hasn't vomited." },
      { breakpoint: { title: "Making the call", type: "Communication",
        prompts: ["Does he meet the ICP guideline's CPAP criteria?", "Is there any contraindication?", "What will you tell the EOC Clinician, in what order?"],
        decisions: [
          { q: "Which details belong in the CPAP consult call?", options: [
            "Just that he's short of breath",
            "ACPO, SBP 164 (120 or more), GCS 15, awake and cooperative, SpO2 87% and RR 30 on oxygen after two GTN, no vomiting, no pneumothorax or trauma, and your request for CPAP",
            "Only his medicines" ], answer: 1,
            why: "CPG-028-ICP: CPAP for ACPO with SBP 120 mmHg or more. CPPRO-014: awake, able to maintain the airway, and none of the contraindications. The consult is the lead instructor's rule for Paramedic First Response." },
          { q: "Which would stop CPAP today?", options: ["SBP 164", "Vomiting", "SpO2 87%"], answer: 1,
            why: "CPPRO-014 contraindications include nausea or vomiting (aspiration risk), suspected pneumothorax, unconsciousness, cardiogenic shock, chest trauma and active upper GI bleeding." }
        ],
        realJob: "\"Paramedic at Tumby Bay. Barry, 74, acute pulmonary oedema, known heart failure. Two GTN given. BP 164 on 94, heart rate 110, resp rate 30, SpO2 87% on oxygen, GCS 15, talking in words. No vomiting, no chest trauma, no signs of pneumothorax. 12 lead sinus tachy, no STEMI. I'd like to start CPAP.\" (scenario)"
      } },
      { text: "In the scenario, the EOC Clinician puts you through to the SAAS Medical Officer: \"Agreed. Start CPAP on the o_two at 8 and go up to 12 litres if he tolerates it. Keep the GTN going while his systolic stays over 100. Call back if his pressure drops or he vomits.\"", muted: true }
    ] },

    { title: "CPAP on", blocks: [
      { breakpoint: { title: "Setting it up", type: "Practical skill",
        prompts: ["Talk through the set-up, step by step.", "How do you help a frightened patient accept the mask?", "Which oxygen outlet do you use, and which must you never use?"],
        decisions: [
          { q: "Which flow gives about 10 cmH2O for ACPO?", options: ["8 L/min", "12 L/min", "25 L/min on the high flow meter"], answer: 1,
            why: "CPPRO-014: start at 8 L/min (about 5 cmH2O, FiO2 54%); 12 L/min is about 10 cmH2O (FiO2 62%) for ACPO. The high flow rate meter can deliver 25 L/min, giving 25 cmH2O: over-pressurisation." },
          { q: "He needs another GTN with the CPAP on. How?", options: ["Wait until hospital", "Release the lower straps and lift the mask", "Take the whole harness off"], answer: 1,
            why: "CPPRO-014: if urgent oral or sublingual medication is required, remove the lower straps on the mask and lift the resuscitation mask." }
        ],
        cards: [{ q: "Which mask sizes does CPPRO-014 list?", a: "Small adult resuscitation mask size 4 (red) and large adult size 5 (blue). Explain the procedure: cooperation is essential, and letting the patient hold the mask at first may ease the anxiety." }],
        realJob: "Barry pulls the mask away twice. Pam holds his hand, you let him hold the mask against his own face for a minute, then the harness goes on. Reassurance does as much as the pressure."
      } }
    ] },

    { title: "The crew arrives", blocks: [
      { text: "TB181 pulls up. Two volunteer AOs come in with the carry chair. One will drive; the other will help you in the back. You'll travel with Barry: your response vehicle stays at the house (scenario)." },
      { breakpoint: { title: "Brief, move and decide where", type: "Teamwork",
        prompts: ["Brief the crew in 30 seconds.", "How does Barry get to the ambulance, and in what position?", "Where are you taking him, and who helps you decide?", "Will your oxygen last at 12 L/min?"],
        decisions: [
          { q: "CPG-001-P's destinations are for metropolitan Adelaide. What's the principle you can use out here?", options: [
            "Any hospital, it doesn't matter",
            "A patient needing CPAP and nitrates will likely need specialist review where there's an inpatient cardiology service; an unstable patient goes to the closest ED. Ask the EOC Clinician",
            "Drive to Adelaide" ], answer: 1,
            why: "CPG-001-P principle: ACPO requiring CPAP and IV nitrates will likely require specialist review in a facility with an inpatient cardiology service. CPG-028-ICP: unstable patients to the closest ED. The EOC Clinician is your advice line out here." }
        ],
        cards: [{ q: "A 30-second crew brief (example)", a: "\"Barry, 74, pulmonary oedema, on CPAP and GTN. Port Lincoln. He stays sitting up the whole way. Driver: carry chair, then the big oxygen cylinder in the ambulance, then drive smoothly. Second AO: a BP every 3 minutes and call out the SpO2. I'll do the GTN and the CPAP.\" (DSY example)" }],
        realJob: "In the scenario, the EOC Clinician: \"He's improving on CPAP: take him to Port Lincoln and notify them. If he goes off on the way, Tumby Bay Hospital is behind you.\" (scenario)"
      } }
    ] },

    { title: "On the road", blocks: [
      { table: { title: "Observations", table: { head: ["", "0320 (CPAP 12 L/min, 3 GTN)", "0335", "0350"], rows: [
        ["HR", "104", "98", "96"], ["BP", "142/84", "122/76", "112/70"], ["RR", "26", "22", "20"], ["SpO2", "91%", "94%", "95%"], ["GCS", "15", "15", "15"]
      ] } } },
      { breakpoint: { title: "Pressure falling, breathing better", type: "Decision making",
        prompts: ["Is the CPAP working? How do you know?", "Does SBP 112 change the CPAP or the GTN?", "When would the CPAP come off?", "What do you tell Port Lincoln?"],
        decisions: [
          { q: "SBP 112 on CPAP. What does CPPRO-014 say?", options: [
            "Remove CPAP now",
            "Continue: CPAP comes off if the SBP falls under 100. Keep watching",
            "Turn it up to 15 L/min" ], answer: 1,
            why: "CPPRO-014: effectiveness is measured by improvement in SpO2, pulse rate, respiratory rate and systolic BP (which should remain above 100 mmHg). Remove CPAP if SBP falls below 100." },
          { q: "When would GTN stop?", options: ["Never during transport", "When SBP is under 100, or the conscious state isn't adequate", "After three doses"], answer: 1,
            why: "SL GTN every 5 mins prn while SBP is 100 or more and the conscious state is adequate. prn means as needed: he's improving, so reassess before each dose." }
        ],
        realJob: "In the scenario you hold the GTN at 0350: he's breathing easier and his pressure is coming down. You tell Port Lincoln ED: CPAP on at 12 litres since 0315, three GTN with the times, the trend. They'll be ready."
      } }
    ] },

    { title: "Handover and the hospital", blocks: [
      { box: { title: "What happened (scenario)", items: [
        "Port Lincoln ED takes the ISBAR handover: onset 0230, the GTN times, the sildenafil 30 hours ago, CPAP from 0315, the consult, and the obs trend",
        "The ED is busy. The nurse asks you to stay with Barry on your CPAP while they set up their own equipment, and you help with his ongoing care",
        "The doctor wants a cardiology review in Adelaide. You help with the retrieval arrangements and hand the retrieval team your history and times",
        "TB181 restocks and returns to Tumby Bay, with you on board to collect your vehicle"
      ], note: "Scenario, written by DSY from the lead instructor's notes (15 Dec 2026): the hospital may benefit from the paramedic's help with ongoing care and retrieval." } },
      { breakpoint: { title: "Looking back", type: "Reflection",
        prompts: ["What did you do before the crew arrived?", "How did you check the GTN was safe?", "What made the CPAP consult quick?", "Which guidelines did you use, and where did they overlap?", "How did you help the hospital after handover?", "What would you do differently?"],
        realJob: "On an ACPO job the key parts are posture, oxygen, the GTN rules and the monitoring, and a CPAP consult made with the criteria and the contraindications ready. Use every guideline the patient needs. And the job may not end at handover: ongoing care and the retrieval arrangements are part of what you bring."
      } }
    ] }
  ]
};
