/* Not Starting CPR - AO walk-through scenario (Keith, 79, Wudinna), with an Ambulance Responder version (?scope=ar) and
   three endings the facilitator chooses (?ending=a, b or c; without it all three show). Content only: the layout lives in
   /microlearning/shared/module.js. Built 1 Dec 2026 with the not-starting-CPR module, on SAAS CPP-020-AO Non-Initiation
   of CPR - AO v3.0 (8 December 2016) and CPP-040-AR v2.0 (4 January 2019); CTL-067 Consent; CTL-059 Declaration of Life
   Extinct; the cardiac arrest protocols CPP-002-AO / CPP-028-AR for ending C. Owner's choices (1 Dec 2026): Wudinna,
   found in the morning by his wife, who sleeps in a separate room; one call, three endings (A obvious signs of death,
   B a valid ACD, C doubt so CPR starts); the AO crew consults the EOC Clinician and does not declare life extinct; the
   crew requests SAPOL, SAPOL take over after speaking with the crew, contact the GP about a cause of death and organise
   the funeral director with the family. The story, people, observations, timings and EOC Clinician replies are a new
   training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,                     // facilitator / student toggle; break points (see /microlearning/README.md)
  draft: false,
  title: "Not Starting CPR - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Keith, 79: found unresponsive in bed by his wife, Wudinna, 0655",
  lead: "An early morning call to a man found unresponsive in bed, for a two-person volunteer AO crew. The first half is the same every time: the call, the first look and the questions to ask. Then the facilitator picks what the crew finds: obvious signs of death, an Advance Care Directive, or no reason not to start. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 60,

  protocol: {
    code: "CPP-020-AO", name: "Non-Initiation of CPR (Cardiopulmonary Resuscitation) - AO", version: "3.0 (8 December 2016)", exported: "31 August 2026",
    also: [{ code: "CTL-067, CTL-059", name: "Consent to Medical Treatment and Healthcare, Declaration of Life Extinct (Statement for PCR)", version: "current" },
           { code: "CPP-002-AO", name: "Cardiac Arrest (Adult) - AO (ending C)", version: "current app version" }]
  },
  relatedCodes: ["CPP-020-AO", "CPP-002-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-020-AO v3.0 dates from December 2016 and shows no review date. The consult for AOs, no declaration of life extinct, and the SAPOL process are the lead instructor's local process (1 Dec 2026)."],

  panels: [
    { title: "Overview", blocks: [
      { text: "Just before 7 am, a 79 year old man's wife finds him unresponsive in his bed in Wudinna. They sleep in separate rooms. You are a two-person volunteer crew paged from home in Wudinna, about 5 minutes away." },
      { box: { title: "Learning objectives", items: [
        "Confirm cardiac arrest and decide quickly whether CPR should start",
        "Name the situations where CPR may not be appropriate (CPP-020-AO): the patient's wishes, obvious signs of death, no signs of life for more than 30 minutes with no CPR, resourcing and safety",
        "Check an Advance Care Directive and who can speak for the patient (CTL-067)",
        "When in doubt, start CPR (CPP-002-AO) and consult (DSY)",
        "Consult the EOC Clinician; do not declare life extinct; record what you found (lead instructor)",
        "Request SAPOL, care for the family, and hand over the scene to the police"
      ] } },
      { box: { title: "Required equipment", items: [
        "A CPR manikin in a bed (or on a mattress on the floor) and an AED trainer",
        "Response bag, oxygen, BVM with reservoir, suction, OPA, i-gel (training stock)",
        "A sample Advance Care Directive (ending B) and pictures of rigor and lividity cards (ending A), if you have them",
        "ePCR tablet, phone, a watch"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 35 to 40 minutes; debrief 15 minutes",
        "Paramedic support: a long way off. The EOC Clinician is available by phone",
        "Wudinna police: request through the EOC"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): the assessment, the decision, the EOC Clinician call",
        "Driver (AO2): kit, the AED, times, Joan, the SAPOL request"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide what the crew finds before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: obvious signs of death (rigor mortis, lividity); last seen the night before",
        "Ending B: Keith has terminal cancer and an Advance Care Directive refusing resuscitation",
        "Ending C: last seen 30 minutes ago, warm, no papers: CPR starts"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: not starting CPR", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The not-starting-CPR module has the detail." },
      { steps: [
        { t: "Patient wishes", text: "An ACD requesting no resuscitation (or a previous valid instrument); the patient has made their wishes known; or a person able to consent makes the patient's wishes known." },
        { t: "Obvious signs of death", text: "Rigor mortis (caution with lightning strike, drowning or hypothermia); clear and unmistakable dependent lividity; injuries incompatible with life." },
        { t: "No signs of life with no resuscitation", text: "Pulseless, not breathing, fixed dilated pupils, and unresponsive for more than 30 minutes with no CPR before SAAS arrival." },
        { t: "Resourcing and safety", text: "CPR would put the crew at significant risk from environmental hazards; or triage at an emergency has directed resources elsewhere." },
        { t: "Then", text: "If CPR is not started, consult the EOC Clinician (lead instructor for AOs; CPP-040-AR for ARs). The crew does not declare life extinct." }
      ] },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "If you are not sure, start CPR and consult. You can stop on the EOC Clinician's advice; you can't go back",
        "Write the times down: when last seen well, when found, when you arrived, what you found, every call",
        "The family will remember the words you use. Plan them"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "0659. You and your crew partner are paged from home in Wudinna. Call sign WU181." },
      { box: { title: "MDT display", items: [
        "Priority 1, ? cardiac arrest, 79 year old male",
        "Private house, Wudinna. Found unresponsive in bed by his wife at about 0655",
        "Caller: wife, Joan. Says he is cold and she thinks he has died. Not doing CPR",
        "Clinical support requested"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What does the MDT tell you, and what doesn't it?", "What will you take in?", "What questions will you ask Joan first?", "Who does what at the door?"],
        expected: [
          "A possible death, but nothing is certain until you assess him. The caller's 'cold' is a clue, not a finding",
          "The response bag, oxygen and BVM, suction and the AED: be ready to start CPR (DSY)",
          "When did you last see him well? Has anyone done CPR? Is he unwell? Does he have an Advance Care Directive or any wishes about resuscitation?",
          "AO1 straight to Keith to assess; AO2 with the kit, then with Joan and the questions, noting times (DSY)"
        ],
        teaching: ["Every arrest starts as a resuscitation until you find a reason not to", "Think about the four groups in CPP-020-AO on the way"],
        realJob: "Agree in the car who goes to the patient and who goes to the family. It saves a minute at the door.",
        decisions: [{ q: "The caller says he is cold and has died. What do you take inside?", options: ["Nothing: it sounds like a death", "Everything you need to start CPR", "Only the PCR tablet"], answer: 1,
          why: "Until you have assessed the patient and found a reason in CPP-020-AO, be ready to resuscitate (DSY teaching)." }]
      } }
    ] },

    { title: "On arrival: the first look", blocks: [
      { text: "0704. Joan, 76, meets you at the door in her dressing gown. \"He's in the back bedroom. We sleep apart because of his snoring. I took him his cup of tea and he wouldn't wake up.\" Keith lies on his back in bed. He does not respond to voice or pain. He is not breathing and has no carotid pulse." },
      { breakpoint: { title: "Arrest, and the questions", type: "Decision making",
        prompts: ["What have you found so far?", "What do you look for before you decide about CPR?", "What do you ask Joan?", "How long can this take?"],
        expected: [
          "Unresponsive, not breathing, no pulse: cardiac arrest. Now decide, quickly, whether CPR should start",
          "Obvious signs of death: rigor mortis, clear dependent lividity, injuries incompatible with life. Pupils. Skin temperature (CPP-020-AO; temperature is DSY)",
          "When she last saw him well; whether anyone did CPR; his health; any ACD, advance care plan or wishes about resuscitation, and who his substitute decision maker is",
          "Seconds, not minutes. If there is no clear reason, start CPR (DSY)"
        ],
        teaching: ["Look under the blankets: lividity shows on the parts lowest down (the back, if he is on his back)", "Ask Joan open questions, kindly, but get the times"],
        realJob: "Speak to the patient as you assess him. Joan is watching how you treat him.",
        decisions: [{ q: "Keith has no pulse and is not breathing. Is that enough to not start CPR?", options: ["Yes", "No: you need one of the protocol's situations, otherwise start CPR", "Yes, if he is over 75"], answer: 1,
          why: "Cardiac arrest alone is a reason to start CPR. CPP-020-AO lists the situations where CPR may not be appropriate." }]
      } }
    ] },

    /* ---------- Ending A: obvious signs of death ---------- */
    { ending: "a", title: "Ending A: obvious signs of death", blocks: [
      { text: "Joan: \"He went to bed about quarter past ten last night. He was fine.\" Keith's skin is cold. His jaw and elbows are stiff. With AO2's help you gently roll him: his back and the backs of his arms are a deep purple-red where the blood has pooled. Pupils fixed and dilated. No one has done CPR." },
      { breakpoint: { title: "Is this an obvious death?", type: "Decision making",
        prompts: ["Which situations in CPP-020-AO do you have?", "Is there any reason for caution?", "Do you start CPR?", "What do you do next?"],
        expected: [
          "Obvious signs of death: rigor mortis, and clear and unmistakable dependent lividity (CPP-020-AO). He was last seen well about 9 hours ago",
          "Caution applies to rigor in lightning strike, drowning or hypothermia: none here",
          "No. CPR is not an appropriate clinical intervention here",
          "Consult the EOC Clinician; do not declare life extinct; record the findings and times; ask for SAPOL to attend (lead instructor)"
        ],
        teaching: ["Record what you saw, in plain words: where the stiffness was, where the lividity was, the skin temperature, the pupils", "Note the time you made your findings"],
        realJob: "Don't rush the words to Joan, but don't leave her guessing either: she already thinks he has died.",
        decisions: [{ q: "Rigor in the jaw and elbows, and clear lividity on his back. What does CPP-020-AO say?", options: ["Start CPR anyway", "Obvious signs of death: CPR may not be appropriate", "Wait 30 minutes"], answer: 1,
          why: "Obvious signs of death: rigor mortis is present; clear and unmistakable dependent lividity (CPP-020-AO)." }]
      } },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO1: \"79 year old male, found in bed by his wife at 0655, last seen well at 2215. On our arrival at 0704: unresponsive, apnoeic, pulseless, pupils fixed and dilated, cold, rigor in the jaw and elbows, clear dependent lividity on the back. No CPR started. No ACD known. Requesting advice, and SAPOL to attend.\"",
        "The EOC Clinician (story): \"Thank you. I agree: obvious signs of death, no resuscitation. I'll ask for Wudinna police. Please stay with his wife until they arrive, and record your findings.\""
      ] } }
    ] },

    /* ---------- Ending B: an Advance Care Directive ---------- */
    { ending: "b", title: "Ending B: his wishes", blocks: [
      { text: "Joan: \"He's got lung cancer. The palliative care nurse comes on Tuesdays. I heard him coughing at about six, then it went quiet.\" Keith is warm. No stiffness, no lividity. She hands you a folder from the kitchen: his Advance Care Directive. It appoints Joan as his Substitute Decision-Maker and says, in his words, that he does not want CPR or to go to hospital to die." },
      { breakpoint: { title: "The Advance Care Directive", type: "Decision making",
        prompts: ["Which situation in CPP-020-AO is this?", "What do you check in the document?", "What is Joan's role?", "What if you were unsure it was his, or that it applied?"],
        expected: [
          "Patient wishes: the patient has an ACD requesting no resuscitation; and a person able to provide consent (his SDM) makes his wishes known (CPP-020-AO, CTL-067)",
          "That it is Keith's, that it is signed, and that its instructions cover this: no resuscitation (DSY: read it, don't just accept it)",
          "She is his Substitute Decision-Maker under the ACD. Relevant refusals of health care in an ACD are binding (CTL-067)",
          "Start CPR and consult the EOC Clinician straight away (DSY)"
        ],
        teaching: ["Respect the patient's end of life wishes in the terminal phase of a terminal illness, or with a documented ACD (CPP-020-AO)", "Keep the ACD with the patient for SAPOL and the GP to see (DSY)"],
        realJob: "Read the directive out loud with Joan. It shows her you are doing what Keith asked.",
        decisions: [{ q: "Joan shows you Keith's signed ACD refusing CPR. What now?", options: ["Start CPR until the paramedics come", "Do not start CPR; consult the EOC Clinician", "Ask a neighbour to confirm"], answer: 1,
          why: "The patient has an ACD requesting no resuscitation (CPP-020-AO). The AO crew then consults the EOC Clinician (lead instructor)." }],
        cards: [{ q: "Who can make the patient's wishes known, other than the patient?", a: "A person able to provide consent: a substitute decision maker, prescribed relative or person responsible (CPP-020-AO, CTL-067)." }]
      } },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO1: \"79 year old male with lung cancer under palliative care, found in bed by his wife at 0655, coughing heard at about 0600. On our arrival at 0704: unresponsive, apnoeic, pulseless, warm, no rigor or lividity. He has a signed ACD refusing CPR; his wife is his SDM. No CPR started. Requesting advice, and SAPOL to attend.\"",
        "The EOC Clinician (story): \"Thank you. You've done the right thing respecting his directive. I'll ask for the police. Please stay with Joan, and keep the directive with him.\""
      ] } }
    ] },

    /* ---------- Ending C: in doubt, CPR starts ---------- */
    { ending: "c", title: "Ending C: no reason not to start", blocks: [
      { text: "Joan: \"He got up to the toilet at half past six. I heard him go back to bed.\" Keith is warm. No stiffness, no lividity, no injuries. He takes tablets for his heart. Joan knows of no directive: \"We never talked about it.\"" },
      { breakpoint: { title: "Start CPR", type: "Practical skill",
        prompts: ["Is any situation in CPP-020-AO present?", "What do you do, and how fast?", "Where do you do it?", "Who looks after Joan?"],
        expected: [
          "No: last seen 34 minutes ago but he may have arrested much later; no obvious signs of death; no ACD or known wishes",
          "Start CPR now: compressions at 110, request clinical support, the AED on (CPP-002-AO)",
          "Off the soft bed onto the floor, or a board under him, so compressions work (DSY)",
          "AO2 sets up the AED and BVM; Joan sits in the kitchen with a neighbour if one is there, and someone updates her (DSY)"
        ],
        teaching: ["The 30-minute situation needs unresponsive for MORE than 30 minutes with no CPR: you can't be sure of that here", "When in doubt, start: you can consult to stop (DSY)"],
        realJob: "Moving him to the floor is hard in a small bedroom. Drag the mattress if you have to.",
        decisions: [{ q: "Last seen 34 minutes ago, warm, no ACD. Does the 30-minute situation apply?", options: ["Yes: don't start", "No: you can't tell he has been unresponsive more than 30 minutes; start CPR", "Only if his pupils are dilated"], answer: 1,
          why: "The situation needs pulseless, not breathing, fixed dilated pupils AND unresponsive more than 30 minutes with no CPR (CPP-020-AO). He was heard at 0630; you can't tell when he arrested." }]
      } },
      { text: "0705: CPR started on the floor. 0706: AED on: \"No shock advised.\" CPR continues 30:2 with the BVM. 0708, 0710, 0712, 0714: no shock advised. No signs of life." },
      { breakpoint: { title: "The consult", type: "Decision making",
        prompts: ["When do you call?", "What do you tell the EOC Clinician?", "Who decides to stop?", "If they advise stopping, what then?"],
        expected: [
          "Resuscitation more than 10 minutes: consult the EOC Clinician (CPP-002-AO); here at about 0715",
          "Age, last seen 0630, found 0655, no CPR before you, CPR from 0705, no shock advised throughout, no signs of life, heart history, no ACD",
          "To cease resuscitation, consult the EOC Clinician for advice (CPP-002-AO). The crew doesn't decide alone",
          "Note the time, record it all, tell Joan, and ask for SAPOL to attend (lead instructor)"
        ],
        teaching: ["Starting CPR in doubt was the right call, even if it ends the same way", "Times on your glove: found, CPR started, each analysis, the call"],
        realJob: "Joan may ask \"Did he suffer?\" or \"Should I have found him sooner?\" Be honest and kind; you don't have to have every answer.",
        decisions: [{ q: "15 minutes of CPR, no shocks, no signs of life. Can the crew stop?", options: ["Yes, after 10 minutes", "Only on the EOC Clinician's advice", "Never without a paramedic"], answer: 1,
          why: "To cease resuscitation, consult with the EOC Clinician for advice (CPP-002-AO)." }]
      } },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO1 at 0715: \"79 year old male, unwitnessed arrest at home. Last seen at 0630, found at 0655, no CPR before us. CPR from 0705. No shock advised at any analysis, no signs of life. Cardiac history, no ACD known.\"",
        "The EOC Clinician (story), at 0720: \"Thank you. I'm advising you to cease resuscitation. Note the time. I'll ask for the police to attend. Please stay with his wife.\""
      ] } }
    ] },

    { title: "Telling Joan", blocks: [
      { breakpoint: { title: "The words", type: "Practical skill",
        prompts: ["Where, and who?", "What do you say?", "What do you leave out?", "What does Joan need now?"],
        expected: [
          "Somewhere she can sit down, with one of you staying with her (DSY)",
          "Her name, then plain words: \"Joan, I'm so sorry. Keith has died.\" Then stop and let her respond (DSY)",
          "Soft words alone (\"passed\", \"gone\", \"we lost him\") that leave her unsure; guesses about the cause (DSY)",
          "Someone with her: family or a neighbour she wants called; to know what happens next (the police, the GP, the funeral director); time with Keith (DSY)"
        ],
        teaching: ["\"Died\" is the kindest word: it can't be misunderstood (DSY)", "Ask whether she would like to sit with him before the police arrive (DSY)"],
        realJob: "Silence is fine. Sit with it."
      } }
    ] },

    { title: "SAPOL and the record", blocks: [
      { text: "A Wudinna police officer arrives. Joan's daughter is on her way from Kyancutta." },
      { breakpoint: { title: "Handing over to SAPOL", type: "Decision making",
        prompts: ["What do you tell the officer?", "What happens next, and who does it?", "When can you leave?", "What goes in the PCR?"],
        expected: [
          "Who Keith is, who found him and when, when he was last seen well, what you found and when, any ACD, any CPR, the EOC Clinician's advice (DSY)",
          "SAPOL take over the scene after speaking with the crew; they contact the GP to see whether a cause of death will be given, then organise the funeral director with the family (lead instructor)",
          "Once SAPOL have taken over and Joan is not alone (DSY: check your local process)",
          "Times (last seen, found, page, arrival, findings, CPR and analyses if any, consult, SAPOL arrival); findings; the ACD; the advice. No declaration of life extinct by the crew (lead instructor)"
        ],
        teaching: ["Leave equipment that was used in place if SAPOL ask you to (DSY: check your local process)", "Look after each other after the job: a short crew debrief (DSY)"],
        realJob: "The officer may not have been to many deaths. A clear, calm handover helps them and Joan.",
        decisions: [{ q: "Who contacts the GP about a cause of death?", options: ["The crew, before leaving", "SAPOL", "Joan, the next day"], answer: 1,
          why: "Local process (lead instructor, 1 Dec 2026): SAPOL contact the GP to see whether a cause of death will be given, then organise the funeral director with the family." }]
      } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "How quickly did you decide whether to start CPR, and what did you base it on?",
        "Which situation in CPP-020-AO applied, if any? Which questions to Joan mattered most?",
        "What would you have done if the ACD had been unsigned, or for a different illness?",
        "What did you tell the EOC Clinician, and in what order?",
        "What words did you use with Joan? How did they land?",
        "Which ending did you have? What would you do differently in the other two?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Every arrest is a resuscitation until you find a reason in CPP-020-AO not to start",
        "The four groups: the patient's wishes, obvious signs of death, more than 30 minutes with no CPR, resourcing and safety",
        "Caution with rigor after lightning, drowning or hypothermia",
        "In doubt: start CPR and consult",
        "Not starting: consult the EOC Clinician; don't declare life extinct; record what you found",
        "SAPOL take over, contact the GP and arrange the funeral director with the family"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. A neighbour's opinion", text: "A neighbour says \"he'd never want this\". There is no ACD and Joan isn't sure. A neighbour is not a person able to consent (CTL-067): start CPR and consult the EOC Clinician." } },
      { box: { title: "2. An old, unsigned form", text: "Joan finds an unsigned ACD form. Is it a valid instrument? If you are unsure, start CPR and consult the EOC Clinician straight away (DSY)." } },
      { box: { title: "3. Found in the farm dam", text: "Keith is found in a cold dam, stiff. Rigor mortis calls for caution after drowning or hypothermia (CPP-020-AO): look for the other signs, and if in doubt start CPR and consult." } },
      { box: { title: "4. The daughter arrives", text: "During CPR (ending C) Keith's daughter arrives and says he had told her he never wanted CPR. Who can make his wishes known? Consult the EOC Clinician (CTL-067)." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (CPP-040-AR v2.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [
      ["If CPR is not started, consult the EOC Clinician (lead instructor for AOs; CPP-040-AR for ARs).", "If CPR is not initiated, consult the EOC Clinician for advice (CPP-040-AR)."],
      ["The AO crew then consults the EOC Clinician (lead instructor).", "If CPR is not initiated, consult the EOC Clinician for advice (CPP-040-AR)."],
      ["Consult the EOC Clinician; do not declare life extinct; record what you found (lead instructor)", "Consult the EOC Clinician (CPP-040-AR); do not declare life extinct; record what you found (lead instructor)"],
      ["Consult the EOC Clinician; do not declare life extinct; record the findings and times; ask for SAPOL to attend (lead instructor)", "Consult the EOC Clinician (CPP-040-AR); do not declare life extinct; record the findings and times; ask for SAPOL to attend (lead instructor)"],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"],
      ["CPP-020-AO", "CPP-040-AR"], ["CPP-002-AO", "CPP-028-AR"]
    ],
    title: "Not Starting CPR - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "An early morning call to a man found unresponsive in bed, for a two-person volunteer AR crew. The first half is the same every time: the call, the first look and the questions to ask. Then the facilitator picks what the crew finds: obvious signs of death, an Advance Care Directive, or no reason not to start. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-040-AR", name: "Non-Initiation of CPR (Cardiopulmonary Resuscitation) - AR", version: "2.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CTL-067, CTL-059", name: "Consent to Medical Treatment and Healthcare, Declaration of Life Extinct (Statement for PCR)", version: "current" },
             { code: "CPP-028-AR", name: "Cardiac Arrest (Adult) - AR (ending C)", version: "v2.0 (4 January 2019)" }]
    },
    relatedCodes: ["CPP-020-AO", "CPP-002-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "CPP-040-AR v2.0 dates from January 2019 and shows no review date. Its list matches the AO protocol, plus: if CPR is not initiated, consult the EOC Clinician. No declaration of life extinct, and the SAPOL process, are the lead instructor's local process (1 Dec 2026)."]
  }
};
