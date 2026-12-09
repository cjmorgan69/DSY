/* Cardiac Arrest (Children) - AO walk-through scenario (Archie, 2, the Cummins swimming pool), with an Ambulance
   Responder version (?scope=ar) and three endings the facilitator chooses (?ending=a, b or c; without it all three
   show). Content only: the layout lives in /microlearning/shared/module.js. Built 1 Dec 2026 with the children's cardiac
   arrest module, on SAAS CPP-043-AO Cardiac Arrest (Paediatric) - AO (read from the owner's app screenshots, no version
   shown), CPP-043-AR v1.0 (4 January 2019) and CPPRO-020 i-gel Supraglottic Airway v1.1. Owner's choices (1 Dec 2026): a
   toddler, 2, drowning at the Cummins swimming pool, a short distance from the hospital; the focus is the initial
   treatment and good CPR en route; three endings (A signs of life after good breaths, transport; B transport under CPR;
   C signs of life, then re-arrest in the ambulance). No i-gel for ARs in children (owner, 1 Dec 2026). The story, people, observations, timings, crew arrangements and EOC Clinician replies are a
   new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,                     // facilitator / student toggle; break points (see /microlearning/README.md)
  draft: false,
  title: "Cardiac Arrest (Children) - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Archie, 2: pulled from the toddler pool at the Cummins swimming pool, 1510",
  lead: "A toddler pulled from the water at the town pool, with a lifeguard doing CPR, for a two-person volunteer AO crew. The first half is the same every time: taking over, breaths that work, the AED and the early consult. Then the facilitator picks one of three endings: signs of life and transport, transport under CPR, or signs of life and then a re-arrest on the way. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 70,

  protocol: {
    code: "CPP-043-AO", name: "Cardiac Arrest (Paediatric) - AO", version: "current app version (read 1 December 2026)", exported: "1 December 2026",
    also: [{ code: "CPPRO-020", name: "i-gel Supraglottic Airway", version: "v1.1 (28 April 2020)" }]
  },
  relatedCodes: ["CPP-043-AO", "CPP-002-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings, crew arrangements and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-043-AO was read in the SAAS Clinical app from screenshots: its exported PDF is blank and the app shows no version or review date."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A hot Saturday afternoon at the Cummins swimming pool. A 2 year old boy slips into the toddler pool while his mother helps his sister. The lifeguard pulls him out and starts CPR, and the pool's AED is brought. You are a two-person volunteer crew paged from home in Cummins, about 5 minutes away. The hospital is only a few minutes from the pool." },
      { box: { title: "Learning objectives", items: [
        "Confirm no signs of life in a child and take over CPR from a lifeguard with the least possible pause",
        "Make the breaths work: suction, position, an OPA, the right mask, chest rise every time (CPP-043-AO: effective ventilation is essential)",
        "CPR 30:2 at about a third of the chest depth; the AED with front and back pads on a small child",
        "Insert an i-gel when possible, and keep pausing compressions for the breaths (CPPRO-020, CPP-043-AO)",
        "Seek early advice from the EOC Clinician while CPR is in progress",
        "Signs of life: stop CPR, basic care, consult, transport and notify. Or keep CPR good in a moving ambulance (the ending the facilitator chooses)"
      ] } },
      { box: { title: "Required equipment", items: [
        "A toddler manikin (wet, if you can) and an AED trainer with pads",
        "Response bag, oxygen, BVM with child masks, suction, OPAs, a size 2 i-gel (training stock) and lubricant",
        "A stretcher and space to practise CPR on it, ePCR tablet, phone, a watch"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 40 to 45 minutes; debrief 15 minutes",
        "Cummins Hospital: about 3 minutes from the pool",
        "Paramedic crew from Port Lincoln: a long way off. EOC Clinician: available by phone"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): team leader, the airway and the breaths, the AED decisions",
        "Driver (AO2): compressions with the lifeguard, the AED, the early EOC Clinician call, times, the driving"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide the ending before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: signs of life return after good breaths; transport to Cummins Hospital",
        "Ending B: no signs of life; transport under CPR",
        "Ending C: signs of life, then he arrests again in the ambulance"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: children's cardiac arrest", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The children's cardiac arrest module has the detail." },
      { steps: [
        { t: "Basic care", text: "Including an OPA." },
        { t: "If no signs of life", text: "Start CPR (30 compressions: 2 ventilations). Request clinical support. Apply the AED (consider anterior/posterior pad placement). Seek early advice from the EOC Clinician while CPR is in progress." },
        { t: "Shock advised by AED", text: "If the scene is safe, deliver the shock." },
        { t: "After a shock, or no shock advised", text: "Immediately recommence CPR. When possible insert an SGA. Continue to follow the instructions of the AED or the EOC Clinician." },
        { t: "Return of signs of life", text: "Stop CPR; basic care; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence the protocol." }
      ] },
      { box: { title: "From the principles", items: [
        "Most children's cardiac arrests start as respiratory arrests: effective ventilation during CPR is essential",
        "Compressions 100 to 120 a minute, about a third of the chest depth, full recoil",
        "A pause in compressions is needed for the breaths, with basic airway care and once an SGA is in",
        "Once started, a child's resuscitation should generally continue to hospital. To cease, consult the EOC Clinician"
      ] } },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Children's arrests are rare and frightening. Say the plan out loud; it steadies everyone, including you",
        "Note the times: found, CPR started, each analysis, every call",
        "Jobs with children stay with people. Look after each other afterwards"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "Saturday, 1512. You and your crew partner are paged from home in Cummins. Call sign CU81." },
      { box: { title: "MDT display", items: [
        "Priority 1, ? drowning, 2 year old male, not breathing",
        "Cummins swimming pool. Pulled from the toddler pool at about 1510",
        "Lifeguard doing CPR. Pool AED on the way",
        "Caller: pool manager. Clinical support requested"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What does the MDT tell you?", "What is the most likely cause, and what does that make the priority?", "What kit do you need in your hands at the gate?", "Who does what when you get there?"],
        expected: [
          "A toddler, pulled from water a few minutes ago, a lifeguard doing CPR, an AED coming: an early start",
          "Drowning: a breathing cause. Most children's arrests start as respiratory arrests, so effective ventilation is essential (CPP-043-AO)",
          "BVM with child masks, oxygen, suction, OPAs, a size 2 i-gel (10 to 25 kg, CPPRO-020), the AED with pads",
          "AO1 to the head: the airway and the breaths, team leader. AO2 swaps with the lifeguard on compressions and manages the AED (DSY)"
        ],
        teaching: ["Decide the team leader before you arrive: the AO protocol asks for a clearly identified clinical lead", "Think about the size of the child: about 12 kg at 2 years (DSY estimate)"],
        realJob: "Say it in the car: 'Breaths first, then everything else.' It keeps the job focused when you walk in.",
        decisions: [{ q: "What will make the biggest difference to Archie in the next few minutes?", options: ["Early defibrillation", "Effective breaths, with good CPR 30:2", "A fast transport with no CPR"], answer: 1,
          why: "Most paediatric cardiac arrests are initially respiratory arrests. It is essential to ensure effective ventilation during CPR (CPP-043-AO). Defibrillation is rarely required in children." }]
      } }
    ] },

    { title: "On arrival: taking over", blocks: [
      { text: "1517. Archie lies on the concrete beside the toddler pool, wet and blue. The lifeguard, Mia, 17, is doing CPR, giving mouth-to-mouth breaths. The pool's AED is on with two adult pads stuck side by side on his chest: it said 'No shock advised' a minute ago. His mother, Jess, is with the pool manager." },
      { breakpoint: { title: "Breaths that work", type: "Practical skill",
        prompts: ["Confirm the arrest: what are no signs of life in a child?", "Show the takeover.", "What do you do about the water in his mouth and airway?", "How do you know your breaths are working?"],
        expected: [
          "Unresponsive, and breathing absent or ineffective: no signs of life (CPP-043-AO). Confirm it quickly while CPR continues",
          "AO2 takes over compressions at the next cycle; Mia stays to swap. AO1 takes the head with the BVM and oxygen (DSY)",
          "Suction the mouth; basic care including an OPA (CPP-043-AO). Roll briefly to drain only if the airway is blocked (DSY)",
          "The chest rises with each breath; a mask that covers the mouth and nose; adjust the head position until it does (DSY)"
        ],
        teaching: ["30 compressions to 2 breaths, a short pause for the breaths", "About a third of the chest depth, 100 to 120 a minute, full recoil"],
        realJob: "If the chest isn't rising, nothing else you do will work. Fix the breaths first.",
        decisions: [{ q: "Archie is unresponsive with an occasional weak gasp. What does that mean?", options: ["He is breathing: stop CPR", "No signs of life: absent or ineffective breathing, so CPR continues", "Put him in the recovery position"], answer: 1,
          why: "CPR should be commenced if the patient has no signs of life: a combination of unresponsiveness and absent or ineffective breathing (CPP-043-AO)." }],
        cards: [{ q: "What is the compression to ventilation ratio for a child in the AO protocol?", a: "30 compressions to 2 ventilations (CPP-043-AO)." }]
      } }
    ] },

    { title: "The AED, the airway and the early call", blocks: [
      { text: "1518. The pads are both on the front of a small chest, almost touching. 1519: pads moved, one front and one back. AED: 'No shock advised.' CPR continues 30:2. The chest rises with the BVM." },
      { breakpoint: { title: "Pads, the i-gel and the call", type: "Decision making",
        prompts: ["Where should the pads go on a toddler?", "The pool AED has no children's pads. Is that a problem?", "When does the i-gel go in, what size, and what changes?", "When do you call the EOC Clinician, and what do you say?"],
        expected: [
          "Consider anterior/posterior pad placement: one on the front of the chest, one on the back (CPP-043-AO)",
          "Under 8 with no paediatric mode or pads, it is still reasonable to use the adult pads and energy (CPP-043-AO)",
          "After a shock or no shock advised: when possible insert an SGA. About 12 kg: size 2 (grey, 10 to 25 kg). Still pause compressions for the breaths (CPPRO-020, CPP-043-AO)",
          "Now, while CPR is in progress: seek early advice (CPP-043-AO). Age, drowning, found about 1510, lifeguard CPR, no shock advised, airway, how far the hospital is"
        ],
        teaching: ["Early request for clinical support and consult with the EOC Clinician is essential (CPP-043-AO)", "Defibrillation is rarely required in children"],
        realJob: "AO2 can make the call on speaker while the lifeguard does compressions: the call doesn't need to stop the CPR.",
        decisions: [{ q: "The i-gel is in. Do you now compress continuously through the breaths?", options: ["Yes, as in adults", "No: in children, pause compressions for the breaths, even with an SGA", "Stop compressions altogether"], answer: 1,
          why: "A pause in compressions is required before ventilation for both basic airway management and once an advanced airway device (supraglottic airway) has been inserted (CPP-043-AO)." }]
      } },
      { text: "1520. i-gel size 2 in; good chest rise. 1521: AO2 calls the EOC Clinician.", muted: true },
      { box: { title: "The early EOC Clinician call (story)", items: [
        "AO2: \"2 year old male, about 12 kilograms, drowning at the Cummins pool. Pulled out about 1510, lifeguard CPR straight away. No signs of life, no shock advised twice. i-gel in, good chest rise, CPR 30:2. Cummins Hospital is 3 minutes away.\"",
        "The EOC Clinician (story): \"Thanks. Keep the CPR and the breaths going. I'm letting Cummins Hospital know now, and paging Port Lincoln. Call me at the next analysis.\""
      ] } }
    ] },

    /* ---------- Ending A: signs of life, transport ---------- */
    { ending: "a", title: "Ending A: signs of life", blocks: [
      { text: "1523. After two more cycles of good breaths, Archie gags on the i-gel, coughs up water and moves his arms. He takes a breath, then another." },
      { breakpoint: { title: "Signs of life return", type: "Decision making",
        prompts: ["What does the protocol say to do now?", "What do you do with the i-gel?", "How do you protect his airway?", "Who travels, and where?"],
        expected: [
          "Stop CPR; basic care; consult the EOC Clinician; transport and notify the receiving facility (CPP-043-AO)",
          "He is gagging on it: remove it and go back to basic airway care, suction ready (CPPRO-020)",
          "On his side if he vomits, suction ready, oxygen, watch the breathing every moment (DSY: basic care)",
          "AO1 in the back with Archie; AO2 drives; Jess in the front seat, if she is able (DSY)"
        ],
        teaching: ["If cardiac arrest re-occurs, recommence the protocol: keep the pads on", "Re-check the breathing after every move"],
        realJob: "A child who has just come back can stop again. One person watches only the breathing until handover.",
        decisions: [{ q: "Signs of life return. What does CPP-043-AO list?", options: ["Keep compressing until hospital", "Stop CPR, basic care, consult the EOC Clinician, transport and notify", "Wait for the paramedics"], answer: 1,
          why: "Return of signs of life: stop CPR; basic care; consult EOC Clinician; transport and notify receiving facility. If arrest re-occurs, recommence protocol (CPP-043-AO)." }]
      } },
      { table: { title: "Observations", table: { head: ["", "1524", "1529 (Cummins Hospital)"], rows: [
        ["Pulse", "150", "138"], ["RR", "12, shallow", "24"], ["SpO2", "86% (high-flow O2)", "95%"], ["GCS", "6", "9"], ["Skin", "Pale, cold, wet", "Pale, cool, dried"]
      ] } } },
      { text: "1524. The EOC Clinician (story): \"Great work. Go now: Cummins Hospital is expecting him. Keep him warm and watch the breathing.\" 1526: mobile. 1529: Cummins Hospital.", muted: true },
      { breakpoint: { title: "The handover", type: "Practical skill",
        prompts: ["Give the ISBAR handover.", "What times matter?", "What else does the hospital need to know?", "Who looks after Jess?"],
        expected: [
          "I: Archie, 2, about 12 kg. S: drowning, no signs of life on our arrival. B: well before. A: CPR, no shocks, i-gel, signs of life 1523, obs trend. R: what he needs now (CTL-054 ISBAR)",
          "Found about 1510, lifeguard CPR from about 1510, our arrival 1517, each AED analysis, the i-gel 1520, signs of life 1523",
          "How long under water if known; how cold he is; vomiting; that the pads stay on (DSY)",
          "A staff member or family with her; she will want to know what happened (DSY)"
        ],
        teaching: ["Hand over the times, not just the story", "Keep the pads on until the hospital takes over"],
        realJob: "At a small hospital you may stay and help. Ask what they need."
      } }
    ] },

    /* ---------- Ending B: transport under CPR ---------- */
    { ending: "b", title: "Ending B: transport under CPR", blocks: [
      { text: "1523 and 1525: 'No shock advised.' No signs of life. Good chest rise with every breath. AO2 calls the EOC Clinician back." },
      { text: "The EOC Clinician (story): \"A child's resuscitation should generally continue to hospital. Transport under CPR to Cummins Hospital: they're ready for you. Take the lifeguard in the back to help if she's willing.\"" },
      { breakpoint: { title: "Moving him under CPR", type: "Practical skill",
        prompts: ["What does the protocol say about continuing to hospital?", "How do you get him from the pool deck to the ambulance without losing good CPR?", "Who is where in the back?", "What does the driver need to know?"],
        expected: [
          "If paediatric resuscitation is commenced, it should generally be continued to hospital. High-quality CPR gives reasonable support during a prolonged attempt (CPP-043-AO)",
          "Plan it out loud: CPR until the stretcher is beside him, a short pause to move, then CPR on the stretcher. The pads stay on (DSY)",
          "AO1 at the head: the breaths and the AED. Mia (trained in CPR) on compressions, swapping with AO1 if needed. AO2 drives (DSY: the EOC Clinician's suggestion in this story; check your local process)",
          "Smooth, not fast: the hospital is 3 minutes away. Tell the driver when the AED is about to analyse (DSY)"
        ],
        teaching: ["Everyone seated and belted where possible; brace on the stretcher if not (DSY)", "The continuous provision of high-quality CPR provides reasonable physiological support (CPP-043-AO)"],
        realJob: "A smooth 3 minutes beats a fast 2. Bad CPR in a lurching ambulance helps no one.",
        decisions: [{ q: "No signs of life after 10 minutes of CPR. What generally happens with a child?", options: ["Consult and stop on scene", "Continue the resuscitation to hospital", "Wait for Port Lincoln on scene"], answer: 1,
          why: "If paediatric resuscitation is commenced, it should generally be continued to hospital (CPP-043-AO). To cease resuscitation, consult with the EOC Clinician for advice." }]
      } },
      { text: "1527: mobile, CPR continuing. 1530: Cummins Hospital, CPR continuing as the team takes over.", muted: true },
      { breakpoint: { title: "Handing over mid-CPR", type: "Practical skill",
        prompts: ["How do you hand over without stopping CPR?", "What times do they need?", "What happens to Mia?", "What happens to you after?"],
        expected: [
          "One person talks, the others keep CPR going until the hospital team takes over at a swap (DSY)",
          "Found about 1510, CPR from about 1510, our arrival 1517, each analysis (no shocks), the i-gel 1520, the calls",
          "Thank her, and make sure someone looks after her: she is 17 and has done CPR on a child (DSY)",
          "A crew debrief, and the welfare support your team uses (DSY)"
        ],
        teaching: ["Hand over the airway with the i-gel in place and the chest rising", "Write the times down before you forget them"],
        realJob: "Look after the lifeguard. She will remember today for a long time."
      } }
    ] },

    /* ---------- Ending C: signs of life, then re-arrest ---------- */
    { ending: "c", title: "Ending C: signs of life, then a re-arrest", blocks: [
      { text: "1523. After good breaths, Archie gags on the i-gel, coughs up water and starts breathing. The crew stops CPR, removes the i-gel, gives basic care and oxygen. The EOC Clinician (story): \"Go now. Cummins Hospital is ready for you.\" 1526: mobile, AO1 in the back with Archie, the pads still on." },
      { text: "1528. Halfway there, Archie goes floppy. His breathing slows to a gasp, then stops. No signs of life." },
      { breakpoint: { title: "Re-arrest in the ambulance", type: "Decision making",
        prompts: ["What does the protocol say?", "What do you need from the driver, right now?", "What are the first three things you do?", "Pull over, or keep going?"],
        expected: [
          "If cardiac arrest re-occurs, recommence the protocol (CPP-043-AO)",
          "Call it loudly: 'He's arrested. Pull over safely.' AO2 stops and comes to help (DSY)",
          "Breaths with the BVM and oxygen, compressions 30:2, the AED (pads still on) analyses while the vehicle is stopped (DSY: an AED analyses best when still)",
          "The hospital is 2 minutes away. AO2 tells the EOC Clinician; then AO2 drives on while AO1 does CPR 30:2 alone, or the crew waits for help. The EOC Clinician advises (story): drive on (DSY: check your local process)"
        ],
        teaching: ["Keep the pads on after signs of life return, for exactly this", "One-person CPR in a moving vehicle: kneel or brace, 30:2, short pauses (DSY)"],
        realJob: "Practise saying 'Pull over, he's arrested' in a calm, loud voice. The driver needs to hear it the first time.",
        decisions: [{ q: "Archie arrests again in the ambulance. What does CPP-043-AO say?", options: ["Wait until hospital", "Recommence the protocol", "Call the EOC Clinician before doing anything"], answer: 1,
          why: "If cardiac arrest re-occurs, recommence protocol (CPP-043-AO)." }]
      } },
      { text: "1529: AED 'No shock advised', CPR 30:2. 1530: driving on, AO1 doing CPR. 1532: Cummins Hospital; signs of life return as the team takes over.", muted: true }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "When did the chest first rise with your breaths? What made the difference?",
        "Where did the pads go, and why?",
        "When did you call the EOC Clinician, and what did you say?",
        "How did the i-gel go? Did you keep pausing for the breaths?",
        "Which ending did you have? What would you do differently in the other two?",
        "How was CPR in the ambulance? What would make it better?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Children: breaths first. Effective ventilation is essential",
        "CPR 30:2, a third of the chest depth, 100 to 120 a minute",
        "Front and back pads on a small child; adult pads are reasonable if that's all there is",
        "i-gel by weight, and keep pausing for the breaths",
        "Early advice from the EOC Clinician; once started, generally continue to hospital",
        "Signs of life: stop CPR, basic care, consult, transport and notify. Re-arrest: start again"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. No lifeguard", text: "At a farm dam, Archie's father is doing mouth-to-mouth only. Coach him, take over, and plan who comes in the back with you (DSY)." } },
      { box: { title: "2. A baby", text: "A 10-month-old found face down in the bath. An infant is covered by the same protocol (28 days to 1 year). Which mask, which i-gel (size 1 is 2 to 5 kg: too small), which pads? (CPPRO-020, CPP-043-AO)" } },
      { box: { title: "3. A shock advised", text: "A 10 year old collapses at football. The AED advises a shock. Standard adult AEDs and pads suit children older than 8: if the scene is safe, deliver the shock, then CPR straight away (CPP-043-AO)." } },
      { box: { title: "4. Mum wants to come in the back", text: "Jess asks to ride with Archie during CPR. Who decides, and where does she sit? (DSY: check your local process)" } }
    ] }
  ],

  /* ---------- Ambulance Responder version (CPP-043-AR v1.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [
      ["Stop CPR; basic care; consult the EOC Clinician; transport and notify the receiving facility. If arrest re-occurs, recommence the protocol.", "Cease CPR; basic care; if not already done, consult the EOC Clinician. If cardiac arrest re-occurs, recommence the protocol (CPP-043-AR)."],
      ["Stop CPR; basic care; consult the EOC Clinician; transport and notify the receiving facility (CPP-043-AO)", "Cease CPR; basic care; if not already done, consult the EOC Clinician (CPP-043-AR). The EOC Clinician advises on transport"],
      ["Stop CPR, basic care, consult the EOC Clinician, transport and notify", "Cease CPR, basic care, consult the EOC Clinician if not already done"],
      ["Return of signs of life: stop CPR; basic care; consult EOC Clinician; transport and notify receiving facility. If arrest re-occurs, recommence protocol (CPP-043-AO).", "CPP-043-AR: return of signs of life: cease CPR; basic care; if not already done, consult EOC Clinician; if cardiac arrest re-occurs, recommence protocol."],
      ["Signs of life return. What does CPP-043-AO list?", "Signs of life return. What does CPP-043-AR list?"],
      ["Signs of life: stop CPR, basic care, consult, transport and notify. Re-arrest: start again", "Signs of life: cease CPR, basic care, consult the EOC Clinician. Re-arrest: start again"],
      ["Immediately recommence CPR. When possible insert an SGA. Continue to follow the instructions of the AED or the EOC Clinician.", "Immediately recommence CPR. Continue to follow the instructions of the AED or the EOC Clinician."],
      ["When does the i-gel go in, what size, and what changes?", "Which airway adjuncts do you use, and how do you give the breaths?"],
      ["After a shock or no shock advised: when possible insert an SGA. About 12 kg: size 2 (grey, 10 to 25 kg). Still pause compressions for the breaths (CPPRO-020, CPP-043-AO)", "Basic care including an OPA, BVM breaths with a short pause in compressions, 30:2 (CPP-043-AR). No i-gel for ARs in children (lead instructor, 1 Dec 2026)"],
      ["The i-gel is in. Do you now compress continuously through the breaths?", "You are giving BVM breaths. Do you compress through them?"],
      ["No: in children, pause compressions for the breaths, even with an SGA", "No: pause compressions for the breaths"],
      ["A pause in compressions is required before ventilation for both basic airway management and once an advanced airway device (supraglottic airway) has been inserted (CPP-043-AO).", "Ventilation via the bag-valve-mask during CPR requires a short pause in compressions. Paediatric CPR is 30 compressions followed by 2 ventilations (CPP-043-AR)."],
      ["Insert an i-gel when possible, and keep pausing compressions for the breaths (CPPRO-020, CPP-043-AO)", "BVM breaths with an OPA, pausing compressions for each pair of breaths (CPP-043-AR). No i-gel for ARs in children"],
      ["A pause in compressions is needed for the breaths, with basic airway care and once an SGA is in", "BVM breaths need a short pause in compressions"],
      ["Pads, the i-gel and the call", "Pads, the airway and the call"],
      ["OPAs, a size 2 i-gel (training stock) and lubricant", "OPAs"],
      ["OPAs, a size 2 i-gel (10 to 25 kg, CPPRO-020), the AED with pads", "OPAs, the AED with pads"],
      ["i-gel size 2 in; good chest rise.", "OPA in, good chest rise with the BVM."],
      ["i-gel in, good chest rise, CPR 30:2.", "OPA in, good chest rise with the BVM, CPR 30:2."],
      ["gags on the i-gel, coughs up water and moves his arms", "gags on the OPA, coughs up water and moves his arms"],
      ["What do you do with the i-gel?", "What do you do with the OPA?"],
      ["He is gagging on it: remove it and go back to basic airway care, suction ready (CPPRO-020)", "He is gagging on the OPA: remove it, basic airway care, suction ready"],
      ["A: CPR, no shocks, i-gel, signs of life", "A: CPR, no shocks, BVM and OPA, signs of life"],
      ["each AED analysis, the i-gel 1520, signs of life 1523", "each AED analysis, signs of life 1523"],
      ["each analysis (no shocks), the i-gel 1520, the calls", "each analysis (no shocks), the calls"],
      ["Hand over the airway with the i-gel in place and the chest rising", "Hand over the airway: BVM and OPA, the chest rising"],
      ["gags on the i-gel, coughs up water and starts breathing. The crew stops CPR, removes the i-gel,", "gags on the OPA, coughs up water and starts breathing. The crew stops CPR, removes the OPA,"],
      ["How did the i-gel go? Did you keep pausing for the breaths?", "How did the BVM and OPA go? Did you pause for the breaths?"],
      ["i-gel by weight, and keep pausing for the breaths", "BVM and OPA, a short pause for the breaths (no i-gel for ARs in children)"],
      ["Which mask, which i-gel (size 1 is 2 to 5 kg: too small), which pads? (CPPRO-020, CPP-043-AO)", "Which mask, which OPA, which pads? (CPP-043-AO)"],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"], ["AO protocol", "AR protocol"],
      ["CPP-043-AO", "CPP-043-AR"], ["CPP-002-AO", "CPP-028-AR"]
    ],
    title: "Cardiac Arrest (Children) - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "A toddler pulled from the water at the town pool, with a lifeguard doing CPR, for a two-person volunteer AR crew. The first half is the same every time: taking over, breaths that work, the AED and the early consult. Then the facilitator picks one of three endings: signs of life and transport, transport under CPR, or signs of life and then a re-arrest on the way. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-043-AR", name: "Cardiac Arrest (Paediatric) - AR", version: "1.0 (4 January 2019)", exported: "31 August 2026"
    },
    relatedCodes: ["CPP-043-AO", "CPP-002-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings, crew arrangements and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "CPP-043-AR v1.0 dates from January 2019 and shows no review date. No i-gel for ARs in children (lead instructor, 1 Dec 2026): basic care including an OPA, and BVM breaths."]
  }
};
