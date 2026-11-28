/* Stroke - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the layout lives in
   ../shared/module.js. Sources: SAAS CPP-016-AO Stroke - AO, version 6.0 (25 June 2026), and CPP-039-AR Stroke - AR,
   version 2.0 (4 January 2019), both exported 31.08.2026. AR version added 28 Nov 2026 (owner approved the list of AR
   changes). Nothing here goes beyond those texts. */
window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,                       // true shows "coming soon" boxes for empty video/podcast slots
  title: "Stroke",
  subtitle: "Ambulance Officer microlearning",
  headline: "Recognising stroke and getting eligible patients to the right hospital in time",
  lead: "Rapid early assessment and intervention in stroke are linked to much better patient outcomes. This module covers the AO protocol: what to check first, who may be eligible for thrombolysis (Code Stroke), and who to call.",
  minutes: 25,

  protocol: { code: "CPP-016-AO", name: "Stroke - AO", version: "v6.0 (25 June 2026)", exported: "31 August 2026" },

  session: {
    intro: "For a team-led session. Allow about 30 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Read the introduction", time: "3 min", text: "Watch the intro video, then read the box on what changed in version 6.0." },
      { t: "Read the key points", time: "5 min", text: "Take turns reading one box each out loud." },
      { t: "Work the scenarios", time: "10 min", text: "Open the eligibility checker. For each scenario, decide the answer as a group before pressing the button, then compare." },
      { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "5 min", text: "Pair up for a one-minute ISBAR Code Stroke call. Do the rest in your own time." }
    ]
  },

  video: {
    src: "intro.mp4",
    poster: "intro-poster.jpg",
    title: "Stroke: what AOs need to know"
  },

  intro: [
    "Rapid early assessment and intervention in stroke are associated with significant improvement in patient outcome, especially if managed in a Comprehensive Stroke Unit (CSU). Stroke Thrombolysis Services (STS) are country hospitals that have CT capabilities and also offer a range of acute stroke intervention services.",
    "The ROSIER scale (recognition of stroke in the emergency room) is the preferred stroke recognition and assessment tool in South Australia. Use it in addition to a thorough history and clinical assessment to identify stroke and eligibility for thrombolysis (Code Stroke).",
    "A patient who arrives at a CSU, or a facility with an STS, within nine hours of the onset of stroke symptoms may be eligible for thrombolysis if they have a positive ROSIER score and a premorbid level of independent living. Consider a consult with the EOC Clinician for every eligible patient, for consideration of transport directly to a CSU/STS that can be reached within 9 hours of the onset of symptoms."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { scope: "ao", title: "What changed in version 6.0 (25 June 2026)", tone: "warn", items: [
      "Code Stroke eligibility for ROSIER positive patients is extended to up to 9 hours from symptom onset. It was 4 hours.",
      "Naracoorte STS hours are updated (see the facilities list)."
    ], note: "From the protocol's version history. If you learned the 4 hour window, it no longer applies." },
    { title: "First: basic care", check: { q: "What do you check before the stroke assessment?", a: "The BGL. If it is below 3.5 mmol/L, treat as per CPP-009-AO Hypoglycaemia and reassess after treatment." }, items: [
      "Measure BGL to exclude hypoglycaemia",
      "If BGL is below 3.5 mmol/L, treat as per CPP-009-AO Hypoglycaemia and reassess the patient after treatment",
      { scope: "ao", text: "Undertake a ROSIER assessment" },
      { scope: "ar", text: "Request clinical support" }
    ] },
    { scope: "ao", title: "Code Stroke: eligible for thrombolysis only if ALL apply", tone: "warn", check: { q: "Suspected stroke, ROSIER positive, independent before, 5 hours from onset, but 75 minutes from the CSU/STS. Code Stroke?", a: "Not as it stands: every criterion must apply. Consult the EOC Clinician to discuss transport and destination options." }, items: [
      "Stroke is clinically suspected",
      "ROSIER score is positive",
      "Independent pre-morbid functioning",
      "Less than 9 hours from symptom onset to arrival at the CSU/STS",
      "Less than 60 minutes travel time to the CSU/STS"
    ] },
    { scope: "ao", title: "What to do for a Code Stroke patient", tiles: true, steps: [
      { t: "Consult the EOC Clinician", text: "Ask for authorisation to transport directly to the closest CSU/STS hospital, for consideration for thrombolysis." },
      { t: "Request clinical support", text: "If the patient is unstable or transport times are likely to be over 20 minutes." },
      { t: "Confirm patient details", text: "Patient identification, and phone contact for their substitute decision maker, close relative or carer." },
      { t: "Notify Code Stroke", text: "To the CSU/STS stroke coordinator via the SAAS Code Notification Line, or via local processes, using ISBAR. Confirm the Code Stroke eligibility criteria and your ETA." },
      { t: "Confirm arrival", text: "Confirm Code Stroke arrival via SAGRN notification to the receiving hospital ED." }
    ] },
    { scope: "ao", title: "If not eligible", text: "Stroke clinically suspected, but any of: negative ROSIER, over 9 hours from symptom onset, or diminished pre-morbid independent living.", items: [
      "Transport to the closest CSU/STS, or",
      "transport to the nearest hospital, or",
      "consult the EOC Clinician for advice"
    ] },
    { scope: "ao", title: "Eligible except for distance", tone: "warn", text: "If all other Code Stroke criteria apply but travel time to the CSU/STS is over 60 minutes, consult the EOC Clinician to discuss transport and destination options." },

    /* ---------- Ambulance Responder key points (CPP-039-AR) ---------- */
    { scope: "ar", title: "Perform a FAST assessment", tone: "warn", check: { q: "As an AR, do you use ROSIER?", a: "No. CPP-039-AR uses FAST: face, arm, speech, time to act fast. ROSIER and Code Stroke are in the AO protocol." }, steps: [
      { t: "Facial weakness", text: "Can the person smile? Has their mouth or eye drooped?" },
      { t: "Arm weakness", text: "Can the person raise both arms?" },
      { t: "Speech difficulty", text: "Can the person speak clearly and understand what you say?" },
      { t: "Time to act fast", text: "Initiate basic care and urgent transport." }
    ] },
    { scope: "ar", title: "Consult the EOC Clinician regarding treatment and transport", items: [
      "Transport and cancellation of clinical support",
      "Transport and RV with clinical support en route",
      "Monitoring the patient until clinical support arrives"
    ], note: "Symptoms of stroke may also be caused by other conditions such as epilepsy, migraine or low blood sugar. When there is doubt over the diagnosis, manage the patient as having a stroke until proven otherwise." }
  ],

  tool: {
    check: { q: "Which local hospitals are listed as Stroke Thrombolysis Services?", a: "Port Lincoln, Whyalla and Port Augusta." },
    title: "Eligibility checker",
    intro: "Answer the questions about your patient and the protocol pathway is shown. It follows CPP-016-AO version 6.0. Complete the BGL and ROSIER steps first.",
    fields: [
      { id: "bgl", type: "number", label: "Blood glucose level (mmol/L)", step: "0.1", placeholder: "e.g. 5.6" },
      { scope: "ar", id: "fast", type: "yesno", label: "FAST: any facial weakness, arm weakness or speech difficulty?" },
      { scope: "ao", id: "rosier", type: "yesno", label: "Is the ROSIER score positive?" },
      { scope: "ao", id: "independent", type: "yesno", label: "Was the patient living independently before this event?" },
      { scope: "ao", id: "hours", type: "number", label: "Estimated hours from symptom onset to arrival at the CSU/STS", step: "0.25", placeholder: "e.g. 6.5" },
      { scope: "ao", id: "travel", type: "number", label: "Estimated travel time to the closest CSU/STS (minutes)", step: "1", placeholder: "e.g. 45" }
    ],
    evaluate: function (v) {
      var alerts = [];
      if (window.MODULE_SCOPE === "ar") {
        if (v.bgl < 3.5) alerts.push("BGL is below 3.5 mmol/L: treat as per CPP-031-AR Hypoglycaemia, then reassess the patient for signs of stroke.");
        var consult = "Consult the EOC Clinician regarding treatment and transport: they may advise transport and cancellation of clinical support, transport and RV with clinical support en route, or monitoring until clinical support arrives";
        if (v.fast) return { tone: "warn", headline: "A FAST sign: time to act fast", alerts: alerts, why: ["A FAST sign: facial weakness, arm weakness or speech difficulty"],
          actions: ["Basic care and life support", "Request clinical support", "Initiate basic care and urgent transport", consult] };
        return { tone: "warn", headline: "No FAST sign: if in doubt, manage as a stroke", alerts: alerts, why: ["No facial weakness, arm weakness or speech difficulty found"],
          actions: ["Basic care and life support", "Request clinical support", consult],
          note: "Symptoms of stroke may also be caused by other conditions such as epilepsy, migraine or low blood sugar. When there is doubt over the diagnosis, manage the patient as having a stroke until proven otherwise (CPP-039-AR)." };
      }
      if (v.bgl < 3.5) alerts.push("BGL is below 3.5 mmol/L: treat as per CPP-009-AO Hypoglycaemia and reassess the patient after treatment, then continue the stroke assessment.");
      var failed = [];
      if (!v.rosier) failed.push("ROSIER score is negative");
      if (v.hours > 9) failed.push("Over 9 hours from symptom onset");
      if (!v.independent) failed.push("diminished pre-morbid independent living");
      if (failed.length) {
        return { tone: "warn", headline: "Not eligible for thrombolysis", alerts: alerts, why: failed,
          actions: ["Transport to the closest CSU/STS, or", "transport to the nearest hospital, or", "consult the EOC Clinician for advice"] };
      }
      if (v.hours === 9) {
        return { tone: "warn", headline: "Consult the EOC Clinician", alerts: alerts,
          why: ["Exactly 9 hours from onset to arrival: the protocol says under 9 hours is eligible and over 9 hours is not"],
          actions: ["Consult the EOC Clinician for advice"] };
      }
      if (v.travel < 60) {
        return { tone: "good", headline: "Code Stroke: consult the EOC Clinician", alerts: alerts,
          why: ["Positive ROSIER", "Independent pre-morbid functioning", "Under 9 hours from onset to arrival", "Under 60 minutes travel"],
          actions: [
            "Consult the EOC Clinician for authorisation to transport directly to the closest CSU/STS hospital, for consideration for thrombolysis",
            "Request clinical support if the patient is unstable or transport times are likely to be over 20 minutes",
            "Obtain and confirm patient identification and phone contact for the substitute decision maker, close relative or carer",
            "Notify Code Stroke to the CSU/STS stroke coordinator via the SAAS Code Notification Line, or local processes, using ISBAR, confirming the Code Stroke eligibility criteria and ETA",
            "Confirm Code Stroke arrival via SAGRN notification to the receiving hospital ED"
          ] };
      }
      return { tone: "warn", headline: "Consult the EOC Clinician to discuss transport and destination options", alerts: alerts,
        why: ["All other Code Stroke criteria apply, but travel time to the CSU/STS is not under 60 minutes"],
        actions: ["Consult the EOC Clinician to discuss transport and destination options"],
        note: v.travel === 60 ? "The protocol says under 60 minutes is eligible and over 60 minutes needs a discussion. At exactly 60 minutes, the safe option is to talk to the EOC Clinician." : "" };
    },
    disclaimer: "Training aid only. Use the current protocol and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training from the protocol's criteria. Decide your answer before pressing the button.",
    scenarios: [
      { title: "The clear candidate", text: "Positive ROSIER, lives independently, BGL 6.2, about 2.5 hours from onset to arrival, 45 minutes' travel.", values: { bgl: 6.2, rosier: true, independent: true, hours: 2.5, travel: 45 } },
      { title: "Later than it used to be", text: "Positive ROSIER, lives independently, BGL 5.9, about 6.5 hours from onset to arrival, 40 minutes' travel. This patient was outside the old 4 hour window.", values: { bgl: 5.9, rosier: true, independent: true, hours: 6.5, travel: 40 } },
      { title: "Too far", text: "Positive ROSIER, lives independently, BGL 5.8, about 3 hours from onset to arrival, 90 minutes' travel.", values: { bgl: 5.8, rosier: true, independent: true, hours: 3, travel: 90 } },
      { title: "Over nine hours", text: "Positive ROSIER, lives independently, BGL 6.1, about 10 hours from onset to arrival, 30 minutes' travel.", values: { bgl: 6.1, rosier: true, independent: true, hours: 10, travel: 30 } },
      { title: "Negative ROSIER", text: "Stroke is still suspected, but ROSIER is negative. BGL 5.5, about 1 hour from onset, 30 minutes' travel.", values: { bgl: 5.5, rosier: false, independent: true, hours: 1, travel: 30 } },
      { title: "Check the sugar first", text: "BGL 2.8, positive ROSIER, lives independently, about 1.5 hours to arrival, 40 minutes' travel.", values: { bgl: 2.8, rosier: true, independent: true, hours: 1.5, travel: 40 } },
      { title: "Needs daily care", text: "Positive ROSIER, BGL 6.0, but needed help with daily living before this event. About 2 hours to arrival, 30 minutes' travel.", values: { bgl: 6, rosier: true, independent: false, hours: 2, travel: 30 } }
    ]
  },

  referenceTitle: "Stroke facilities",
  reference: [
    { scope: "ao", title: "Comprehensive Stroke Units (CSU)", table: { head: ["Hospital", "Hours"], rows: [
      ["Flinders Medical Centre", "0800-2000"],
      ["Royal Adelaide Hospital", "No restriction listed"],
      ["Lyell McEwin Hospital", "0800-2000"]
    ] } },
    { scope: "ao", title: "Stroke Thrombolysis Services (STS)", text: "Country hospitals with CT capabilities that also offer a range of acute stroke intervention services.", table: { head: ["Hospital", "Hours"], rows: [
      ["Mount Gambier Hospital", "No restriction listed"],
      ["Naracoorte Hospital", "0830-1630, Mon-Fri"],
      ["Port Augusta Hospital", "No restriction listed"],
      ["Port Lincoln Hospital", "No restriction listed"],
      ["Port Pirie Hospital", "No restriction listed"],
      ["Riverland General Hospital (Berri)", "No restriction listed"],
      ["Wallaroo Hospital", "0830-1530, Mon-Fri"],
      ["Whyalla Hospital", "No restriction listed"]
    ] } },
    { scope: "ar", title: "FAST (CPP-039-AR)", table: { head: ["", "Ask or look"], rows: [
      ["Face", "Can the person smile? Has their mouth or eye drooped?"],
      ["Arm", "Can the person raise both arms?"],
      ["Speech", "Can the person speak clearly and understand what you say?"],
      ["Time", "Time to act fast: initiate basic care and urgent transport"]
    ] }, text: "The FAST stroke assessment system is a simple way of detecting signs of stroke (CPP-039-AR)." }
  ],
  links: [ { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" } ],

  quiz: [
    { q: "What should you measure first in a suspected stroke?", options: ["Temperature", "Blood glucose level, to exclude hypoglycaemia", "Pupil size"], answer: 1,
      why: "The protocol's first step after basic care is to measure BGL to exclude hypoglycaemia." },
    { q: "A stroke patient's BGL is 2.9 mmol/L. What does the protocol say?", options: ["Ignore it and carry on with the stroke assessment", "Treat as per CPP-009-AO Hypoglycaemia and reassess the patient after treatment", "Wait until you reach hospital"], answer: 1,
      why: "If BGL is below 3.5 mmol/L, treat as per CPP-009-AO Hypoglycaemia and reassess the patient after treatment." },
    { scope: "ao", q: "Which tool is preferred for stroke recognition in South Australia?", options: ["Glasgow Coma Scale", "ROSIER", "NEWS"], answer: 1,
      why: "ROSIER is the preferred tool, used alongside a thorough history and clinical assessment." },
    { scope: "ao", q: "How soon after symptom onset should the patient arrive at a CSU/STS to be considered for thrombolysis?", options: ["Within 4 hours", "Within 9 hours", "Within 24 hours"], answer: 1,
      why: "Patients arriving within nine hours of onset may be eligible. Version 6.0 extended this from four hours." },
    { scope: "ao", q: "Which combination makes a patient eligible for direct transport consideration (Code Stroke)?", options: [
        "Positive ROSIER only",
        "Positive ROSIER, independent pre-morbid functioning, under 9 hours onset to arrival, under 60 minutes travel",
        "Negative ROSIER, under 9 hours, under 60 minutes travel" ], answer: 1,
      why: "All of the criteria must apply." },
    { scope: "ao", q: "A patient meets every Code Stroke criterion. What is the next step?", options: [
        "Drive directly to the CSU/STS without calling anyone",
        "Consult the EOC Clinician for authorisation to transport directly to the closest CSU/STS hospital",
        "Take them to the nearest hospital whatever the circumstances" ], answer: 1,
      why: "Direct transport needs authorisation from the EOC Clinician." },
    { scope: "ao", q: "All Code Stroke criteria apply, but travel to the CSU/STS is over 60 minutes. What do you do?", options: [
        "Consult the EOC Clinician to discuss transport and destination options",
        "Treat as not eligible and take no further action",
        "Go anyway and tell the hospital when you arrive" ], answer: 0,
      why: "The protocol says to consult the EOC Clinician to discuss transport and destination options." },
    { scope: "ao", q: "Stroke is clinically suspected but the ROSIER score is negative. Which is right?", options: [
        "Treat as eligible for thrombolysis",
        "Not eligible: transport to the closest CSU/STS, transport to the nearest hospital, or consult the EOC Clinician",
        "Do not transport" ], answer: 1,
      why: "A negative ROSIER, over 9 hours from onset, or diminished independent living means not eligible." },
    { scope: "ao", q: "How do you notify the stroke coordinator for a Code Stroke?", options: [
        "Email the hospital",
        "Via the SAAS Code Notification Line, or local processes, using ISBAR, confirming the Code Stroke criteria and ETA",
        "Wait until you arrive" ], answer: 1,
      why: "Then confirm Code Stroke arrival via SAGRN notification to the receiving hospital ED." },
    { scope: "ao", q: "When should you request clinical support for a Code Stroke patient?", options: [
        "Only if the patient arrests",
        "If the patient is unstable or transport times are likely to be over 20 minutes",
        "Never, the EOC Clinician covers it" ], answer: 1,
      why: "Request clinical support if the patient is unstable or transport times are likely to be over 20 minutes." },
    { scope: "ao", q: "What is a Stroke Thrombolysis Service (STS)?", options: [
        "A metropolitan stroke ward",
        "A country hospital with CT capabilities that also offers a range of acute stroke intervention services",
        "An ambulance phone line" ], answer: 1,
      why: "That is how the protocol describes an STS." },
    { scope: "ao", q: "Which of these is a Comprehensive Stroke Unit rather than a Stroke Thrombolysis Service?", options: ["Whyalla Hospital", "Port Lincoln Hospital", "Royal Adelaide Hospital"], answer: 2,
      why: "The CSUs listed are Flinders Medical Centre, Royal Adelaide Hospital and Lyell McEwin Hospital." },
    { scope: "ar", q: "Which stroke assessment does the AR protocol use?", options: ["ROSIER", "FAST", "GCS only"], answer: 1,
      why: "CPP-039-AR: perform a FAST assessment: facial weakness, arm weakness, speech difficulty, time to act fast." },
    { scope: "ar", q: "What does the \"T\" in FAST stand for?", options: ["Temperature", "Time to act fast: initiate basic care and urgent transport", "Tablets"], answer: 1,
      why: "CPP-039-AR: time to act fast, initiate basic care and urgent transport." },
    { scope: "ar", q: "When does CPP-039-AR ask you to request clinical support?", options: ["Only if the patient is unstable", "For every suspected stroke", "Never"], answer: 1,
      why: "CPP-039-AR: basic care and life support, request clinical support, measure the BGL, perform a FAST assessment." },
    { scope: "ar", q: "Who decides the transport for an AR crew's stroke patient?", options: ["The crew: always the closest stroke unit", "The EOC Clinician, after a consult regarding treatment and transport", "The family"], answer: 1,
      why: "CPP-039-AR: consult the EOC Clinician regarding treatment and transport, who may advise transport and cancellation of clinical support, transport and RV with clinical support en route, or monitoring until clinical support arrives." },
    { scope: "ar", q: "You aren't sure whether it's a stroke or something else. What does the AR protocol say?", options: ["Don't transport", "Manage the patient as having a stroke until proven otherwise", "Wait to see if it gets better"], answer: 1,
      why: "CPP-039-AR principle: symptoms of stroke may be caused by other conditions such as epilepsy, migraine or low blood sugar. When there is doubt, manage as a stroke until proven otherwise." }
  ],

  practical: {
    title: "Practical: BGL, ROSIER and a one-minute ISBAR",
    intro: "Optional. Do this in pairs, at the station, in your own time. The lead instructor can swap in a different activity.",
    equipment: ["Glucometer and test strips (or a training device)", "Your approved ROSIER form or reference", "A phone, or just a partner to role-play the stroke coordinator"],
    steps: [
      { t: "Check the BGL", text: "Run through the BGL measurement on your partner or a training device. State aloud what you would do if it were below 3.5 mmol/L, including reassessing after treatment." },
      { scope: "ao", t: "Practise ROSIER", text: "Use your approved ROSIER reference. Take turns playing the patient and the assessing officer." },
      { scope: "ao", t: "Make the call", text: "Role-play notifying Code Stroke to the stroke coordinator using ISBAR. Include the Code Stroke eligibility criteria and your ETA. Keep it to about a minute." },
      { scope: "ar", t: "Practise FAST", text: "Take turns as the patient: smile, raise both arms, say a sentence. The assessing officer calls each part of FAST aloud." },
      { scope: "ar", t: "Make the call", text: "Role-play the EOC Clinician consult: what you found on FAST, the BGL, when the symptoms started, and that you are asking about treatment and transport." }
    ],
    good: ["BGL checked before anything else", "ROSIER completed and the result stated clearly", "The call covers identification, Code Stroke criteria and ETA in a logical order"],
    note: "Placeholder suggestions: the protocol does not list the ROSIER items, so this module doesn't either. Use your approved ROSIER reference."
  },

  podcast: {
    title: "The Resus Room: stroke episodes",
    summary: "The Resus Room is a UK emergency medicine podcast. Its 2019 archive has \"Stroke; Roadside to Resus\" (July 2019) and \"Stroke Management; Roadside to Resus\" (August 2019), covering prehospital and in-hospital thrombolysis and stroke management. Optional listening. It reflects UK practice from 2019, so where it differs from CPP-016-AO, follow the protocol.",
    link: "https://theresusroom.libsyn.com/2019",
    linkLabel: "Open The Resus Room 2019 episodes"
  },
  furtherLinks: [
    { label: "The Resus Room on Apple Podcasts", href: "https://podcasts.apple.com/ie/podcast/the-resus-room/id1090433226" },
    { scope: "ao", label: "ROSIER scale video clips (CHSS e-Learning, UK NHS)", href: "https://chsselearning.org.uk/?p=3004" }
  ],

  /* ---------- Ambulance Responder version (CPP-039-AR Stroke - AR v2.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [["CPP-016-AO", "CPP-039-AR"], ["CPP-009-AO", "CPP-031-AR"]],
    subtitle: "Ambulance Responder microlearning",
    headline: "FAST, the BGL, urgent transport and the EOC Clinician consult",
    lead: "Early assessment and intervention in stroke are associated with significant improvement in patient outcomes. This version covers the Ambulance Responder protocol: basic care, the BGL, the FAST assessment, requesting clinical support, and the EOC Clinician consult about treatment and transport.",
    minutes: 15,
    protocol: { code: "CPP-039-AR", name: "Stroke - AR", version: "v2.0 (4 January 2019)", exported: "31 August 2026" },
    relatedCodes: ["CPP-016-AO"],
    footerNotes: ["CPP-039-AR dates from January 2019; the AO protocol was updated in June 2026. Check the SAAS Clinical app for any newer AR version. ROSIER and the Code Stroke pathway are in the AO protocol only."],
    intro: [
      "Early assessment and intervention in stroke are associated with significant improvement in patient outcomes.",
      "The FAST stroke assessment system is a simple way of detecting signs of stroke: facial weakness, arm weakness, speech difficulty, and time to act fast.",
      "Symptoms of stroke may also be caused by other conditions such as epilepsy, migraine or low blood sugar. If the blood sugar is low it should be corrected, and the patient reassessed for signs of stroke. When there is doubt over the diagnosis, manage the patient as having a stroke until proven otherwise."
    ],
    session: {
      intro: "For a team-led session with Ambulance Responders. Allow about 20 minutes. Everyone works through the page on their own device, then discusses together.",
      steps: [
        { t: "Watch the intro video", time: "3 min", text: "It follows the AO protocol. Read the box under it for what changes for an AR, then read the key points together." },
        { t: "Work the scenarios", time: "5 min", text: "Open the stroke checker. Decide the answer as a group before pressing the button." },
        { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
        { t: "Optional practical", time: "5 min", text: "Pairs: FAST on each other, then role-play the EOC Clinician consult." }
      ]
    },
    practical: {
      title: "Practical: BGL, FAST and the call",
      intro: "Optional. Do this in pairs, at the station, in your own time. The lead instructor can swap in a different activity.",
      equipment: ["Glucometer and test strips (or a training device)", "A phone, or just a partner to role-play the EOC Clinician"],
      steps: [
        { t: "Check the BGL", text: "Run through the BGL measurement on your partner or a training device. State aloud what you would do if it were below 3.5 mmol/L, including reassessing for signs of stroke after treatment." },
        { t: "Practise FAST", text: "Take turns as the patient: smile, raise both arms, say a sentence. The assessing officer calls each part of FAST aloud." },
        { t: "Make the call", text: "Role-play the EOC Clinician consult: what you found on FAST, the BGL, when the symptoms started, and that you are asking about treatment and transport." }
      ],
      good: ["BGL checked before anything else", "Each part of FAST checked and said aloud", "The call has the onset time, the FAST findings and a clear question about treatment and transport"],
      note: "Suggested activities written for training. Check them with your lead instructor."
    },
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-016-AO): ROSIER, the 9-hour window and Code Stroke. Those are not in the AR protocol. For an AR (CPP-039-AR): basic care, request clinical support, measure the BGL (below 3.5, treat as per the hypoglycaemia protocol and reassess), perform a FAST assessment, initiate basic care and urgent transport, and consult the EOC Clinician regarding treatment and transport." }
  }
};

/* The AR version uses the same checker (evaluate() has its own AR pathway) with an AR quick check, intro and scenarios. */
window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  title: "Stroke checker",
  check: { q: "As an AR, what does FAST stand for?", a: "Facial weakness, Arm weakness, Speech difficulty, Time to act fast (initiate basic care and urgent transport)." },
  intro: "Answer the questions about your patient to see what CPP-039-AR says. It follows CPP-039-AR version 2.0.",
  scenarios: [
    { title: "Face, arm and speech", text: "BGL 6.2. The left side of the mouth droops, the left arm drifts down, the speech is slurred.", values: { bgl: 6.2, fast: true } },
    { title: "Check the sugar first", text: "BGL 2.8, slurred speech and a weak right arm.", values: { bgl: 2.8, fast: true } },
    { title: "Not sure", text: "BGL 5.9. Confused and \"not right\", but can smile, raise both arms and talk clearly.", values: { bgl: 5.9, fast: false } }
  ]
});
