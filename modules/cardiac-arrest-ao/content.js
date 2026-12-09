/* Cardiac Arrest (Adult) - AO walk-through scenario (Ross, 66, Streaky Bay), with an Ambulance Responder version
   (?scope=ar) and three endings the facilitator chooses (?ending=a, b or c; without it all three show). Content only:
   the layout lives in /microlearning/shared/module.js. Built 29 Nov 2026 with the cardiac arrest module, on SAAS
   CPP-002-AO Cardiac Arrest (Adult) - AO (read in the SAAS Clinical app, no version shown) and CPP-028-AR Cardiac Arrest
   (Adult) - AR v2.0 (4 January 2019), CTL-021 Cardiac Arrest and Post-ROSC Aide Memoire V2.0, CTL-024 Cardiac Arrest Kit
   Dump, CPPRO-020 i-gel Supraglottic Airway v1.1. Owner's choices (29 Nov 2026): bystander CPR at Streaky Bay; three
   endings (paramedic support arrives and the crew keeps working with them; no clinical support and resuscitation stops
   after the consult; no clinical support, ROSC, transport with a second AO/AR crew); clinical support is the paramedic
   crew from Ceduna (about 50 minutes) or the Regional Team Leader, Dave, if he is in the district; ARs use the i-gel.
   CPR is shown at the level of the protocol steps. The story, people, observations, timings and EOC Clinician replies
   are a new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,                     // facilitator / student toggle; break points (see /microlearning/README.md)
  draft: false,
  title: "Cardiac Arrest (Adult) - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Ross, 66: collapsed on the green at the Streaky Bay bowls club, 1408",
  lead: "A witnessed adult cardiac arrest with bystander CPR, for a two-person volunteer AO crew. The first half is the same every time: taking over, the AED, the airway, the team and the consult. Then the facilitator picks one of three endings: the Regional Team Leader arrives, resuscitation stops, or signs of life return. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 75,

  protocol: {
    code: "CPP-002-AO", name: "Cardiac Arrest (Adult) - AO", version: "current app version (read 29 November 2026)", exported: "29 November 2026",
    also: [{ code: "CTL-021, CTL-024", name: "Cardiac Arrest and Post-ROSC Aide Memoire, Cardiac Arrest Kit Dump", version: "V2.0, current" },
           { code: "CPPRO-020", name: "i-gel Supraglottic Airway", version: "v1.1 (28 April 2020)" }]
  },
  relatedCodes: ["CPP-002-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-002-AO was read in the SAAS Clinical app: its exported PDF is blank and the app shows no version or review date."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A 66 year old man collapses while bowling at the Streaky Bay bowls club on a Saturday afternoon. Club members start CPR and use the club's AED. You are a two-person volunteer crew paged from home in Streaky Bay, about 8 minutes away." },
      { box: { title: "Learning objectives", items: [
        "Confirm no signs of life and take over CPR from a bystander with the least possible pause",
        "Use the AED: hands off for analysis, shock if safe, straight back to CPR (CPP-002-AO)",
        "Ventilate 30:2 with the BVM, then insert an i-gel when possible (CPPRO-020)",
        "Lead the team with the SAAS Cardiac Arrest Aide-Memoire (CTL-021) and use bystanders well",
        "Consult the EOC Clinician once resuscitation passes 10 minutes, and to stop",
        "Hand over to clinical support, or care for the family after a death, or give post-ROSC care and transport (the ending the facilitator chooses)"
      ] } },
      { box: { title: "Required equipment", items: [
        "CPR manikin (with an airway head if you have one) and an AED trainer",
        "Response bag, Corpuls3, oxygen, BVM with reservoir, suction, OPA, i-gel size 4 (training stock) and lubricant",
        "The SAAS Cardiac Arrest Aide-Memoire (CTL-021), a metronome app at 110, a watch",
        "Stretcher, blankets, ePCR tablet, phone"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 45 to 50 minutes; debrief 15 minutes",
        "Streaky Bay Hospital: about 5 minutes from the club",
        "Paramedic crew from Ceduna: about 50 minutes. The Regional Team Leader (Dave) may be in the district",
        "EOC Clinician: available by phone"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): team leader, the airway, the AED decisions, the EOC Clinician calls",
        "Driver (AO2): compressions with the bystanders, the AED, oxygen and kit, the clinical support request, times"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide the ending before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: the Regional Team Leader arrives and the crew keeps working with him",
        "Ending B: no clinical support nearby; after the consult, resuscitation stops",
        "Ending C: signs of life return; transport to hospital with a second crew"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: the cardiac arrest protocol", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The cardiac arrest module has the detail." },
      { steps: [
        { t: "Basic care and life support", text: "Consider Advance Care Directives and the patient's end of life choices." },
        { t: "No signs of life", text: "Start compressions at 110 a minute. Confirm cardiac arrest and request clinical support. Apply the AED; stop CPR during analysis as directed." },
        { t: "Shock advised", text: "If the scene is safe, deliver the shock." },
        { t: "After a shock, or no shock advised", text: "Immediately recommence CPR. Ventilate with the BVM (30:2). When possible insert an SGA. Keep following the AED." },
        { t: "When resources allow", text: "Establish an OHCA team leader and use the SAAS Cardiac Arrest Aide-Memoire." },
        { t: "Resuscitation more than 10 minutes", text: "Consult the EOC Clinician. To cease resuscitation, consult the EOC Clinician." },
        { t: "Return of signs of life", text: "Basic care; the reverse side of the aide-memoire; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence the protocol." }
      ] },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Say the plan out loud at each analysis: who swaps in, who does the airway, what happens next",
        "Bystanders can do good compressions with coaching. Use them, and swap them often",
        "Note the times: collapse, first CPR, every shock, the i-gel, every call. You will need them for the consult and the PCR"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "Saturday, 1411. You and your crew partner are paged from home in Streaky Bay. Call sign SB81." },
      { box: { title: "MDT display", items: [
        "Priority 1, cardiac arrest, 66 year old male",
        "Streaky Bay bowls club. Collapsed on the green at about 1408",
        "CPR in progress by bystanders. Club AED on the way",
        "Caller: club member. Clinical support requested"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What does the MDT tell you?", "What does a bystander, and an AED already there, change?", "Who does what at the door?", "Who might be clinical support today?"],
        expected: [
          "A witnessed collapse with early bystander CPR and an AED on the way: the best start this patient could have",
          "You take over a resuscitation already running. Plan the takeover so compressions barely stop",
          "AO1 to the head as team leader and airway; AO2 to the chest and the AED, swapping with the bystanders (DSY)",
          "The paramedic crew from Ceduna is about 50 minutes away. Ask whether the Regional Team Leader is in the district"
        ],
        teaching: ["Decide the team leader before you arrive (CPP-002-AO: a clearly identified clinical lead)", "Take the full kit: response bag, Corpuls3, oxygen, BVM and airway kit, suction"],
        realJob: "Say the plan out loud in the car. The first 60 seconds on scene go faster than you think.",
        decisions: [{ q: "What will make the biggest difference to Ross in the next few minutes?", options: ["Good compressions with few interruptions, and early defibrillation", "Getting him into the ambulance", "A full history"], answer: 0,
          why: "CPP-002-AO: defibrillation of VF and VT (without signs of life) takes precedence over all other procedures other than CPR, and compressions should have minimal interruptions." }]
      } }
    ] },

    { title: "On arrival: taking over", blocks: [
      { text: "1419. On the green, a man lies on his back with two club members kneeling beside him. One is doing compressions, red-faced and tiring. The club's AED is on his chest: \"It gave him a shock about 7 minutes ago,\" says the other. His wife, Carol, stands nearby with the club president." },
      { breakpoint: { title: "The takeover", type: "Practical skill",
        prompts: ["Is the scene safe?", "How do you confirm cardiac arrest without stopping CPR for long?", "Show the takeover from the bystander.", "Who talks to Carol?"],
        expected: [
          "Open space, no hazards; ask people to step back and give the team room",
          "Unresponsive, breathing absent or abnormal: no signs of life (CPP-002-AO). Confirm it quickly while the bystander keeps going",
          "AO2 kneels opposite, counts in, and takes over on the next compression at 110 a minute. Keep the club AED on for now (DSY)",
          "The club president, with Carol, out of the team's space; a crew member updates her when there is a moment (DSY)"
        ],
        teaching: ["Confirm the arrest and request clinical support (CPP-002-AO)", "Thank the bystanders, then give them a job: they may be your next compressors"],
        realJob: "\"Great job, keep going, I'll take over on your next 30.\" Calm words make a smooth takeover.",
        decisions: [{ q: "Ross is unresponsive and gasping now and then. What does that mean?", options: ["He's breathing: stop CPR", "No signs of life: gasping is abnormal breathing, so CPR continues", "Put him in the recovery position"], answer: 1,
          why: "No signs of life is a combination of unresponsiveness and absent or abnormal breathing (CPP-002-AO)." }],
        cards: [{ q: "When does the protocol say to swap compressors?", a: "Ideally every 2 minutes while the AED is analysing, to keep compressions good (CPP-002-AO)." }]
      } }
    ] },

    { title: "The AED and compressions", blocks: [
      { text: "1420. The AED says \"Analysing heart rhythm. Do not touch the patient.\" Then: \"Shock advised.\"" },
      { breakpoint: { title: "Shock advised", type: "Practical skill",
        prompts: ["Run the analysis: who says what?", "What must be true before the shock?", "What happens straight after?", "Who swaps in?"],
        expected: [
          "The team leader calls \"Hands off\" for the analysis; everyone clear",
          "The scene is safe: no one touching, oxygen away from the chest (CPP-002-AO: if the scene is safe, deliver the shock)",
          "Immediately recommence CPR, 30:2, and keep following the AED (CPP-002-AO)",
          "A fresh compressor swaps in at each analysis (ideally every 2 minutes)"
        ],
        teaching: ["Defibrillation of VF and VT takes precedence over everything except CPR", "Count the hands-off time: it should be seconds"],
        realJob: "\"Everyone clear. Oxygen away. Shocking.\" Then straight back on the chest without waiting to be told.",
        decisions: [{ q: "The shock has just been delivered. What now?", options: ["Check for a pulse for 10 seconds", "Immediately recommence CPR", "Wait for the AED to re-analyse"], answer: 1,
          why: "After defibrillation, recommence CPR immediately (CPP-002-AO)." }]
      } },
      { text: "1421. Shock delivered (the second; the first was from the club AED at about 1412). CPR restarted.", muted: true }
    ] },

    { title: "Breaths and the airway", blocks: [
      { breakpoint: { title: "BVM, then the i-gel", type: "Practical skill",
        prompts: ["Set up the BVM: what makes it work well?", "When does the i-gel go in, and what size?", "Talk through the insertion and the checks.", "What changes once it is in?"],
        expected: [
          "Oxygen on, reservoir bag inflating (CTL-021). 30:2, with a short pause in compressions for the breaths",
          "When possible, without stopping compressions for it (CPPRO-020). Ross is about 85 kg: size 4 (green, 50 to 90 kg)",
          "Lubricate the cuff, sniffing position, cuff opening towards the chin, glide along the hard palate to definite resistance. Check chest rise and no big leak; tape cheek to cheek. No more than 2 attempts",
          "No need to pause compressions to ventilate; the ratio stays 30:2 (CPP-002-AO)"
        ],
        teaching: ["Compressions are not interrupted to provide airway care", "Suction must be immediately available with an i-gel"],
        realJob: "Have the i-gel opened and lubricated before you need it. It goes in between breaths, not in a long pause.",
        decisions: [{ q: "The first i-gel attempt doesn't ventilate. What does CPPRO-020 say?", options: ["Keep trying until it works", "Remove it, back to the BVM and an OPA, and try once more at most", "Stop ventilating"], answer: 1,
          why: "CPPRO-020: if adequate ventilation cannot be achieved, remove the i-gel and use other techniques. A maximum of 2 insertions may be attempted, then revert to manual airway manoeuvres and the OPA." }]
      } },
      { text: "1424. i-gel size 4 in, good chest rise. Compressions continuous with breaths 30:2.", muted: true }
    ] },

    { title: "The team and the consult", blocks: [
      { text: "1425. AED: \"No shock advised.\" CPR continues. Carol says Ross has a heart condition and takes \"heart tablets\". She knows of no Advance Care Directive." },
      { breakpoint: { title: "Lead and consult", type: "Decision making",
        prompts: ["Who is leading, and what is on the aide-memoire's BLS side?", "How long has the resuscitation gone on?", "What do you tell the EOC Clinician?", "What about end of life choices?"],
        expected: [
          "AO1 leads at the head: team identified, 360 degree access, pads and the AED, charge and check times, high performance CPR, metronome at 110, airway, chest rise, BVM reservoir, oxygen, resourcing, family (CTL-021)",
          "Bystander CPR from about 1409: more than 10 minutes. Consult the EOC Clinician (CPP-002-AO)",
          "Age, witnessed collapse 1408, bystander CPR from 1409, shocks at 1412 and 1421, no shock at 1425, i-gel in, what clinical support is coming, and what you need",
          "Consider Advance Care Directives and end of life choices (CPP-002-AO): Carol knows of none"
        ],
        teaching: ["Swap compressors at every analysis, including the bystanders", "Write the times on your glove or the aide-memoire as you go"],
        realJob: "The leader keeps hands off the chest where possible: you can't see the whole picture from the compressions.",
        decisions: [{ q: "The resuscitation has gone past 10 minutes. What does the protocol say?", options: ["Stop", "Consult the EOC Clinician", "Load and go without a call"], answer: 1,
          why: "Resuscitation more than 10 minutes: consult the EOC Clinician (CPP-002-AO)." }]
      } },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO2: \"66 year old male, witnessed collapse at the Streaky Bay bowls club at 1408. Bystander CPR from 1409. Club AED shocked at 1412; we shocked at 1421; no shock advised at 1425. i-gel in, good chest rise. Heart history, no Advance Care Directive known. Requesting advice and clinical support.\""
      ] } }
    ] },

    /* ---------- Ending A: clinical support arrives ---------- */
    { ending: "a", title: "Ending A: the Regional Team Leader arrives", blocks: [
      { text: "The EOC Clinician (story): \"Thanks. Dave, the Regional Team Leader, is in Streaky Bay: he's on his way to you, about 8 minutes. The Ceduna crew is also coming, about 50 minutes. Keep going, and update me if anything changes.\"" },
      { text: "1434. Dave arrives with his kit. AED: \"No shock advised.\" CPR continues." },
      { breakpoint: { title: "Handing over the lead", type: "Practical skill",
        prompts: ["Give Dave a handover without stopping the resuscitation.", "Who leads now, and what do you keep doing?", "Where does his kit go?", "Who is with Carol?"],
        expected: [
          "A short ISBAR at the head: collapse time, bystander CPR, shock times, no shock since 1425, the i-gel, the consult, Carol",
          "Dave leads; the crew keeps compressions, the airway and the AED going under his direction",
          "Red kit and IO kit at the drugs position, monitor near the head (CTL-024)",
          "A crew member or the club president with Carol, updating her (DSY)"
        ],
        teaching: ["Clinical support adds to the team: your compressions and airway still matter most", "Keep swapping compressors at each analysis"],
        realJob: "Talk while you work: the handover happens over the top of good CPR, not instead of it.",
        decisions: [{ q: "Dave arrives. What happens to compressions while you hand over?", options: ["Stop so everyone can listen", "They continue: hand over over the top of CPR", "Swap to Dave"], answer: 1,
          why: "Compressions should have minimal interruptions (CPP-002-AO). Hand over while the resuscitation continues (DSY)." }]
      } },
      { table: { title: "ISBAR to Dave (CTL-054)", table: { head: ["", "Example"], rows: [
        ["I", "\"Ross, 66. I'm [name], AO, team leader until now.\""],
        ["S", "\"Witnessed arrest on the green at 1408. Bystander CPR from 1409.\""],
        ["B", "\"Heart history, 'heart tablets'. No Advance Care Directive known. Wife Carol is here.\""],
        ["A", "\"Club AED shocked at 1412; we shocked at 1421; no shock advised since 1425. i-gel size 4 at 1424, good chest rise. Compressions at 110.\""],
        ["R", "\"EOC Clinician consulted at 1426. Ceduna crew still more than half an hour away. Over to you.\""]
      ] } } },
      { text: "From here the resuscitation continues under Dave's lead. The facilitator can end the scenario here, or carry on with Dave's decisions (DSY).", muted: true }
    ] },

    /* ---------- Ending B: no clinical support, resuscitation stops ---------- */
    { ending: "b", title: "Ending B: stopping", blocks: [
      { text: "The EOC Clinician (story): \"Thanks. Dave is out of the district today, and the Ceduna crew is still more than half an hour away. Keep going, and call me again in 10 minutes, or sooner if anything changes.\"" },
      { table: { title: "What happens next", table: { head: ["Time", "AED", "Ross"], rows: [
        ["1427", "No shock advised", "No signs of life"], ["1429", "No shock advised", "No signs of life"], ["1431", "No shock advised", "No signs of life"], ["1435", "No shock advised", "No signs of life"]
      ] } } },
      { text: "1436. AO2 calls the EOC Clinician back: 28 minutes since the collapse, no signs of life, no shock advised since 1425. The EOC Clinician (story): \"Thank you. You've done everything you can. I'm advising you to cease resuscitation now. Note the time.\"" },
      { breakpoint: { title: "Stopping, and after", type: "Decision making",
        prompts: ["Who decides to stop?", "What do you do and note now?", "How do you tell Carol?", "What happens next at the club?"],
        expected: [
          "To cease resuscitation, consult the EOC Clinician for advice (CPP-002-AO). The crew does not decide alone",
          "Note the time; leave the airway and pads as the EOC Clinician advises; record the times on the aide-memoire and PCR (DSY: check your local process)",
          "Somewhere quiet, sitting down, plain words: \"I'm so sorry. Ross has died.\" Don't say \"passed away\" or \"we lost him\" alone (DSY)",
          "Follow the EOC Clinician's advice on the next steps. Cover Ross with dignity, keep the space private, and stay with Carol until support arrives (DSY)"
        ],
        teaching: ["Thank the bystanders: their CPR gave Ross his best chance", "A crew debrief, and the welfare support your team uses, matter after every death (DSY)"],
        realJob: "Say \"died\". It is kinder than a softer word that leaves the family unsure.",
        decisions: [{ q: "28 minutes, no signs of life, no shocks since 1425. Can the crew decide to stop?", options: ["Yes, after 20 minutes", "No: consult the EOC Clinician, who advises", "Only if the family asks"], answer: 1,
          why: "To cease resuscitation, consult with the EOC Clinician for advice (CPP-002-AO)." }]
      } }
    ] },

    /* ---------- Ending C: ROSC and transport with a second crew ---------- */
    { ending: "c", title: "Ending C: signs of life", blocks: [
      { text: "The EOC Clinician (story): \"Thanks. Dave is out of the district and the Ceduna crew is still more than half an hour away. Keep going. I'm paging a second Streaky Bay crew to help you.\"" },
      { text: "1427. AED: \"Shock advised.\" Shock delivered. CPR restarted. 1429: Ross coughs on the i-gel, moves his arm and starts breathing." },
      { breakpoint: { title: "Return of signs of life", type: "Decision making",
        prompts: ["What do you do with the i-gel now?", "What does the protocol list?", "What is on the post-ROSC side of the aide-memoire?", "What do you tell the EOC Clinician?"],
        expected: [
          "He is coughing on it: be ready to remove it and go back to basic airway care, suction ready (CPPRO-020: remove if the conscious level or gag reflex changes)",
          "Basic care; the reverse side of the aide-memoire; consult the EOC Clinician; transport and notify the receiving facility (CPP-002-AO)",
          "Time of ROSC; ventilate 10 to 12 breaths a minute if needed, to a visible chest rise; prepare for transport; metronome off; observations; oxygen reserves; airway; secondary survey; family (CTL-021)",
          "Time of ROSC 1429, what happened, the obs, and the plan with the second crew"
        ],
        teaching: ["If cardiac arrest re-occurs, recommence the protocol: leave the pads on", "Keep the AED on and the airway kit ready for the whole trip"],
        realJob: "ROSC is not the finish line. Re-arrest is common: keep the pads on and watch the breathing.",
        decisions: [{ q: "Signs of life return. What does CPP-002-AO list?", options: ["Stop and wait for the paramedics", "Basic care, the post-ROSC side of the aide-memoire, consult the EOC Clinician, transport and notify", "Another shock"], answer: 1,
          why: "Return of signs of life noted: basic care; use the reverse side of the SAAS Cardiac Arrest Aide-Memoire; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence protocol." }]
      } },
      { table: { title: "Post-ROSC obs", table: { head: ["", "1432", "1440 (en route)"], rows: [
        ["Pulse", "112", "104"], ["BP", "96/60", "104/66"], ["RR", "10, shallow", "14"], ["SpO2", "92% (high-flow)", "96%"], ["GCS", "6", "8"], ["BGL", "7.8", ""]
      ] } } },
      { text: "The EOC Clinician (story): \"Good work. Transport to Streaky Bay Hospital. The second crew will drive so both of you can stay in the back. I'll let the hospital know, and the Ceduna crew will meet you there.\"", muted: true },
      { breakpoint: { title: "Moving him and the trip", type: "Practical skill",
        prompts: ["How do you move him safely?", "Who is where in the ambulance?", "What is ready if he arrests again?", "What do you hand over at the hospital?"],
        expected: [
          "Stretcher to the green; minimal handling; airway and oxygen maintained; pads stay on",
          "The second crew drives; both of you in the back: airway and ventilation at the head, obs and the AED at the side (DSY)",
          "AED on, BVM and suction within reach: if arrest re-occurs, recommence the protocol (CPP-002-AO)",
          "ISBAR: collapse time, bystander CPR, three shocks, i-gel, ROSC at 1429, obs trend, the consult"
        ],
        teaching: ["Ventilate to a visible chest rise, 10 to 12 a minute if needed (CTL-021)", "Re-check the airway after every move"],
        realJob: "However short the trip, one of you watches nothing but the breathing.",
        cards: [{ q: "After ROSC, how fast do you ventilate if he needs it?", a: "10 to 12 breaths a minute (if appropriate), to a visible chest rise (CTL-021)." }]
      } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "How long were the hands off the chest at the takeover and at each shock?",
        "Who led, and how did everyone know?",
        "How did you use the bystanders, and how did you thank them?",
        "When did you make the 10-minute consult, and what did you say?",
        "How did the i-gel go? What would you prepare earlier next time?",
        "Which ending did you have? What would you do differently in the other two?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "No signs of life: unresponsive with absent or abnormal breathing. Compressions at 110, straight away",
        "The AED first: shock if safe, then straight back to CPR, 30:2",
        "BVM, then the i-gel when possible: no pauses for breaths once it's in",
        "A clear team leader and the SAAS aide-memoire",
        "More than 10 minutes: consult the EOC Clinician. Only stop on their advice",
        "Signs of life: basic care, the post-ROSC side, consult, transport; re-arrest means start again"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. A directive in the handbag", text: "Carol produces an Advance Care Directive saying Ross does not want CPR. Consider Advance Care Directives and the patient's end of life choices (CPP-002-AO): consult the EOC Clinician straight away, and keep going until they advise." } },
      { ending: "c", box: { title: "2. Re-arrest en route (Ending C)", text: "Two minutes from the hospital, Ross stops breathing and has no signs of life. If cardiac arrest re-occurs, recommence the protocol (CPP-002-AO): compressions, the AED, ventilation. The second crew pulls over safely to help." } },
      { box: { title: "3. A tired bystander", text: "The bystander's compressions are slow and shallow before you arrive. Coach them while you set up: 110 a minute, about 5 cm, full recoil. Take over at the next 30." } },
      { box: { title: "4. A wet green", text: "The sprinklers come on during the resuscitation. Is the scene safe to shock? Move Ross off the wet ground if you can, dry the chest, and make sure no one is touching him (DSY)." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (CPP-028-AR Cardiac Arrest (Adult) - AR v2.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [
      ["Basic care; the reverse side of the aide-memoire; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence the protocol.", "Basic care; consult the EOC Clinician. If arrest re-occurs, recommence the protocol. The post-ROSC side of the aide-memoire (CTL-021) is available to ARs too."],
      ["Basic care; the reverse side of the aide-memoire; consult the EOC Clinician; transport and notify the receiving facility (CPP-002-AO)", "Basic care and consult the EOC Clinician (CPP-028-AR); the EOC Clinician advises on transport. The post-ROSC side of the aide-memoire (CTL-021) helps"],
      ["Basic care, the post-ROSC side of the aide-memoire, consult the EOC Clinician, transport and notify", "Basic care and consult the EOC Clinician; if arrest re-occurs, recommence the protocol"],
      ["Return of signs of life noted: basic care; use the reverse side of the SAAS Cardiac Arrest Aide-Memoire; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence protocol.", "CPP-028-AR: return of signs of life noted: basic care; consult the EOC Clinician. If cardiac arrest re-occurs, recommence protocol."],
      ["Signs of life return. What does CPP-002-AO list?", "Signs of life return. What does CPP-028-AR list?"],
      ["Signs of life: basic care, the post-ROSC side, consult, transport; re-arrest means start again", "Signs of life: basic care and consult the EOC Clinician; re-arrest means start again"],
      ["When possible insert an SGA.", "The i-gel when possible (an AR course skill; CPPRO-020 lists ARs)."],
      ["When possible, without stopping compressions for it (CPPRO-020).", "When possible, without stopping compressions for it (CPPRO-020: an AR course skill, and the procedure lists ARs)."],
      ["No need to pause compressions to ventilate; the ratio stays 30:2 (CPP-002-AO)", "CPP-028-AR only describes BVM ventilation, with a short pause. The AO cardiac arrest protocol says that once an SGA is in there is no need to pause compressions to ventilate, and the ratio stays 30:2: follow your AR course training (lead instructor to confirm)"],
      ["When resources allow", "Leadership"],
      ["Establish an OHCA team leader and use the SAAS Cardiac Arrest Aide-Memoire.", "Effective teamwork with a clearly identified clinical lead (CPP-028-AR). The SAAS Cardiac Arrest Aide-Memoire (CTL-021) is available to ARs."],
      ["\"Ross, 66. I'm [name], AO, team leader until now.\"", "\"Ross, 66. I'm [name], AR, team leader until now.\""],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"],
      ["CPP-002-AO", "CPP-028-AR"], ["CPP-019-AO", "CPP-032-AR"]
    ],
    title: "Cardiac Arrest (Adult) - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "A witnessed adult cardiac arrest with bystander CPR, for a two-person volunteer AR crew. The first half is the same every time: taking over, the AED, the BVM and the i-gel, the team and the consult. Then the facilitator picks one of three endings: the Regional Team Leader arrives, resuscitation stops, or signs of life return. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-028-AR", name: "Cardiac Arrest (Adult) - AR", version: "v2.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CTL-021, CTL-024", name: "Cardiac Arrest and Post-ROSC Aide Memoire, Cardiac Arrest Kit Dump", version: "V2.0, current" },
             { code: "CPPRO-020", name: "i-gel Supraglottic Airway", version: "v1.1 (28 April 2020)" }]
    },
    relatedCodes: ["CPP-002-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "ARs use the i-gel in cardiac arrest (lead instructor, 29 Nov 2026: an AR course skill; CPPRO-020 lists ARs). CPP-028-AR v2.0 (2019) does not mention an SGA."]
  }
};
