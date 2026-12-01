/* Newborn Care - AO walk-through scenario (Lucy, 31, and her baby, south of Arno Bay), with an Ambulance Responder
   version (?scope=ar) and three endings the facilitator chooses (?ending=a, b or c; without it all three show). Content
   only: the layout lives in /microlearning/shared/module.js. Built 2 Dec 2026 with the newborn care module, on SAAS
   CPP-012-AO Newborn Care and Resuscitation - AO v8.0 (22 January 2025), CPP-035-AR v3.0, CTL-061 APGAR, CTL-128
   (newborn side) and CPP-059-AO / CPP-060-AR for the birth. Owner's choices (2 Dec 2026): the crew is there for the
   birth and the baby is born flat; 39 weeks (term); south of Arno Bay, Port Neill crew. DSY plan: three endings by the
   baby's response (A breathes once the breaths work; B heart rate 60 to 100, IPPV with oxygen; C heart rate below 60,
   CPR 3:1 and urgent transport). The story, people, observations, heart rates, APGAR scores, timings and EOC Clinician
   replies are a new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,                     // facilitator / student toggle; break points (see /microlearning/README.md)
  draft: false,
  title: "Newborn Care - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Lucy, 31: her third baby arrives quickly, south of Arno Bay, and he doesn't breathe, 2140",
  lead: "A fast birth at a farmhouse, and a baby who is born flat, for a two-person volunteer AO crew. The first half is the same every time: the birth, the first 30 seconds, and breaths that move the chest. Then the facilitator picks how the baby responds: he breathes once the breaths work, his heart rate stays between 60 and 100, or it falls below 60. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 70,

  protocol: {
    code: "CPP-012-AO", name: "Newborn Care and Resuscitation - AO", version: "8.0 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CTL-061, CTL-128", name: "APGAR Assessment, Obstetric Aide-memoire", version: "current, v1.0" },
           { code: "CPP-059-AO", name: "Pregnancy and Birth - AO", version: "1.0 (22 January 2025)" }]
  },
  relatedCodes: ["CPP-012-AO", "CPP-059-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, heart rates, APGAR scores, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-012-AO v8.0 (January 2025) shows no review date."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A Tuesday night in winter. A 31 year old woman, 39 weeks pregnant with her third baby, is in fast labour at a farmhouse on the coast road south of Arno Bay. Her births are quick. You are a two-person volunteer crew paged from home in Port Neill, about 15 minutes away. The birth happens soon after you arrive, and the baby doesn't breathe." },
      { box: { title: "Learning objectives", items: [
        "Prepare for newborn resuscitation before every birth: warm room, kit laid out, a flat surface (CPP-059-AO, CPP-012-AO)",
        "Note the time of birth; dry, warm and stimulate; recognise a newborn who isn't breathing effectively",
        "Stop stimulating at 10 seconds if apnoeic, white and floppy, and start ventilating: 40 to 60 a minute, room air, chest rise",
        "Fix breaths that don't move the chest (MRSOPA)",
        "Check the heart rate and act on it: oxygen, IPPV with oxygen, or CPR 3:1 (the ending the facilitator chooses)",
        "Keep the newborn warm (NeoHelp suit, TransWarmer), seek help early, and transport to the right place"
      ] } },
      { box: { title: "Required equipment", items: [
        "A newborn manikin and a birthing manikin (or a doll and a towel)",
        "Newborn BVM with masks, suction, a size 1 i-gel (training stock), stethoscope",
        "Maternity kit, warm towels, a beanie, NeoHelp suit and TransWarmer if carried",
        "A stopwatch, ePCR tablet, phone"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 40 to 45 minutes; debrief 15 minutes",
        "Cleve Hospital: about 35 minutes (DSY). Port Lincoln Hospital (her booked birthing hospital): about an hour and a quarter (DSY)",
        "Paramedic crew from Port Lincoln: about an hour (DSY). EOC Clinician by phone; MedSTAR paediatric retrieval consultant 24/7 through the EOC"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): the birth, then the newborn: airway and breaths",
        "Driver (AO2): kit and warmth, times, the heart rate, the calls; then Lucy, with Mark's help"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide the ending before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: once the breaths move the chest, his heart rate is above 100 and he starts to breathe",
        "Ending B: heart rate 80: IPPV with oxygen, then he improves",
        "Ending C: heart rate 50: CPR 3:1 and urgent transport"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: newborn care and resuscitation", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The newborn care module has the detail." },
      { steps: [
        { t: "Breathing effectively or crying", text: "Routine care: time of birth, dry and warm, remove wet blankets, APGAR at 1 and 5 minutes, delayed cord clamping, temperature every 15 minutes." },
        { t: "Not breathing effectively or crying", text: "Up to 30 seconds: stimulate, keep warm, open the airway. Apnoeic, white and floppy after 10 seconds: stop stimulating; IPPV (consider an i-gel early)." },
        { t: "Still not breathing", text: "NeoHelp suit and TransWarmer (lined). Ventilate for 30 seconds: on the back, head neutral or slightly extended, 40 to 60 a minute, room air, chest rise." },
        { t: "Chest not rising", text: "MRSOPA: Mask, Reposition, Suction (only if compromised), Open mouth, Pressure (lock the valve, max 3 breaths), Airway (early i-gel, size 1)." },
        { t: "Still not breathing, no cry, or cyanosed", text: "Keep ventilating; heart rate (cord base, stethoscope, ECG). Above 100 and/or cyanosed: oxygen near the face. 60 to 100: IPPV with 100% oxygen. Below 60: CPR 3:1 with 100% oxygen." },
        { t: "Transport", text: "Unstable: the closest ED with early notification. Stable: an appropriate maternity facility. Ambulance warmed to 25 degrees." }
      ] },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Two patients, two crew: say out loud who is with whom, and ask for help early",
        "Call the times: birth, 30 seconds, 60 seconds, each heart rate. A stopwatch helps",
        "Practise the breath rate out loud: 'breathe, two, three'"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "2140. You and your crew partner are paged from home in Port Neill. Call sign PT181." },
      { box: { title: "MDT display", items: [
        "Priority 1, labour, 31 year old female, 39 weeks",
        "Farmhouse on the coast road south of Arno Bay",
        "Third baby, previous births fast. Contractions every 2 minutes",
        "Caller: partner (Mark). Clinical support requested"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What might you face when you arrive?", "What do you prepare for the baby before you go in?", "Who does what if the baby needs help?", "Who else do you want on the way?"],
        expected: [
          "A third baby with fast labours: the birth may already be happening. Prepare for newborn resuscitation (CPP-059-AO)",
          "Newborn BVM and masks, suction, stethoscope, warm towels and a beanie, the NeoHelp suit and TransWarmer if carried, a firm flat surface (CPP-012-AO)",
          "AO1 with the baby (airway and breaths); AO2 the times, warmth, heart rate and calls, then Lucy (DSY)",
          "On-scene clinical support and the EOC Clinician; the MedSTAR paediatric retrieval consultant is available 24/7 through the EOC (CPP-012-AO)"
        ],
        teaching: ["Seek help early: these cases are infrequent (CPP-012-AO)", "Heat the ambulance on the way (25 degrees for transport)"],
        realJob: "Get the newborn kit out of the bag and onto a towel the moment you walk in.",
        decisions: [{ q: "Which kit goes in with you for a birth?", options: ["Only the maternity kit", "The maternity kit and the newborn resuscitation equipment", "Nothing until you've looked"], answer: 1,
          why: "If the birth is imminent, contents of the maternity kit should be prepared close to the labouring birth parent, including newborn resuscitation equipment (CPP-059-AO)." }]
      } }
    ] },

    { title: "On arrival: the birth", blocks: [
      { text: "2155. Mark meets you at the door. Lucy is kneeling against the couch, pushing with a contraction. The head is crowning. Her waters broke 20 minutes ago; Mark says they were a bit green. The room is cool: the fire has burnt down. AO2 throws more wood on and lays out towels and the newborn kit on the floor beside her." },
      { text: "2158. With AO1 guarding the perineum, the head is born, then the body with the next contraction. A boy. He is blue and floppy, and he doesn't cry. Time of birth: 2158.", muted: true },
      { breakpoint: { title: "The first 30 seconds", type: "Decision making",
        prompts: ["What do you do straight away?", "What did the green waters tell you?", "At 10 seconds he is still apnoeic, white and floppy. Now what?", "Who does what?"],
        expected: [
          "Note the time of birth; dry, remove wet towels, keep warm; stimulate; open the airway (CPP-012-AO)",
          "Meconium: suction the mouth then the nose only if the airway is compromised by it (CPP-012-AO)",
          "Don't continue stimulation for the full 30 seconds: start IPPV (CPP-012-AO)",
          "AO1: the baby on a warm, flat surface, airway and breaths. AO2: the time, warmth, then the heart rate (DSY). Mark with Lucy"
        ],
        teaching: ["A newborn should breathe effectively within 30 seconds; otherwise intervention is required (CPP-012-AO)", "Effective ventilation with a focus on chest movement is the single most important intervention"],
        realJob: "Call the time out loud: 'Born at 2158.' Then everyone knows when 30 and 60 seconds are.",
        decisions: [{ q: "10 seconds of drying and rubbing, and he is apnoeic, white and floppy. What now?", options: ["Keep rubbing to 30 seconds", "Stop stimulating and start ventilating", "Give oxygen by mask"], answer: 1,
          why: "If apnoeic, white, floppy after 10 seconds stimulation: do not continue stimulations for the full 30 seconds; IPPV (CPP-012-AO)." }]
      } }
    ] },

    { title: "Breaths that move the chest", blocks: [
      { text: "2158:20. AO1 lays him on his back on a towel, head neutral, a folded cloth under his shoulders, and starts the newborn BVM on room air. The chest isn't moving. AO2 slips the NeoHelp suit around him and lines the TransWarmer under him." },
      { breakpoint: { title: "MRSOPA", type: "Practical skill",
        prompts: ["The chest isn't rising. Work through MRSOPA out loud.", "When do you use suction?", "When does the pressure step come in?", "What rate, and what gas?"],
        expected: [
          "Mask: right size, good seal. Reposition: neutral or slightly extended. Suction: mouth then nose, only if compromised. Open mouth: lift the jaw. Pressure: lock the blow-off valve, max 3 breaths. Airway: early i-gel, size 1 (2 to 5 kg) (CPP-012-AO)",
          "Only if the airway is compromised by meconium, blood or excess mucus (CPP-012-AO)",
          "If there is still no chest rise after the other steps: lock the valve for a maximum of 3 breaths, then release (CPP-012-AO)",
          "40 to 60 a minute; room air for the first 60 seconds, then 100% oxygen at 10 L/min if ventilations are still needed (CPP-012-AO)"
        ],
        teaching: ["NeoHelp suit and TransWarmer for any newborn needing resuscitation; the TransWarmer always lined (CPP-012-AO)", "Effective breaths come before everything else, including SpO2 (CPP-012-AO)"],
        realJob: "Most failed newborn breaths are a mask leak or the head position. Fix those first.",
        decisions: [{ q: "Which comes first when the chest isn't rising?", options: ["Lock the blow-off valve", "Check the mask seal and reposition the head", "Insert an i-gel straight away"], answer: 1,
          why: "MRSOPA: Mask adjustment (size and fit), Reposition head, then Suction (only if compromised), Open mouth, Pressure, Artificial airway (CPP-012-AO)." }]
      } },
      { text: "2159. A green plug of mucus at his mouth: AO1 suctions the mouth, then the nose, and refits a smaller mask with a firmer seal. Now the chest rises with each breath. 2159:20: one minute of ventilation: AO2 adds 100% oxygen at 10 L/min.", muted: true },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO2 at 2159: \"Term baby born at 2158, born flat, meconium in the waters. We're ventilating, chest rising now, oxygen on. Mum is well. We're 35 minutes from Cleve Hospital. We need help.\"",
        "The EOC Clinician (story): \"I'm getting the MedSTAR paediatric retrieval consultant on the line now. Tell me his heart rate as soon as you have it.\""
      ] } }
    ] },

    /* ---------- Ending A: he breathes ---------- */
    { ending: "a", title: "Ending A: heart rate above 100", blocks: [
      { text: "2159:40. AO2 feels the base of the umbilical cord: about 130 a minute. He grimaces, then gasps. By 2200 he is crying, pink centrally, his hands and feet still blue." },
      { breakpoint: { title: "Now what?", type: "Decision making",
        prompts: ["Breathing effectively and HR above 100: what does the protocol say?", "What are his APGARs?", "What about his temperature and a BGL?", "What about the cord, and Lucy?"],
        expected: [
          "Breathing effectively or crying and pulse 100 or more: routine care (CPP-012-AO). Keep watching: be ready to ventilate again",
          "1 minute: score it as it was (in this story 3); 5 minutes: 8 (DSY; CTL-061)",
          "Axillary temperature every 15 minutes; aim 36.5 to 37.5. A BGL (heel) is recommended after any resuscitation: 2.5 or less, hypoglycaemia protocol (CPP-012-AO)",
          "Cord care as per the protocol; skin-to-skin when he is stable. Lucy: the third stage and bleeding watch (CPP-059-AO), with Mark helping"
        ],
        teaching: ["A rising heart rate is the best sign that it's working (CPP-012-AO)", "Persistent cyanosis with a good heart rate: oxygen 10 L/min via tubing near the nose and mouth"],
        realJob: "The cry is the sound everyone has been waiting for. Keep your hands near him anyway."
      } },
      { text: "2215. Temperature 36.6 in the NeoHelp suit; BGL 3.2. The EOC Clinician (story), with MedSTAR Kids: \"He's stable. Transport both of them to Port Lincoln Hospital, her booked hospital, ambulance warm. I'll notify them.\"", muted: true }
    ] },

    /* ---------- Ending B: heart rate 60 to 100 ---------- */
    { ending: "b", title: "Ending B: heart rate 80", blocks: [
      { text: "2159:40. AO2 listens with the stethoscope: about 80 a minute. The chest is rising, but he isn't breathing for himself and he is still blue." },
      { breakpoint: { title: "IPPV with oxygen", type: "Decision making",
        prompts: ["HR 80: what does the protocol say?", "How do you know it's working?", "What do you tell the EOC Clinician?", "When can you stop ventilating?"],
        expected: [
          "HR 60 to 100: IPPV 40 to 60 a minute with 100% oxygen at 10 L/min; SpO2 on the right hand (pre-ductal) when resources allow (CPP-012-AO)",
          "A rising heart rate. SpO2 typically won't reach 90% until about 5 minutes after birth (CPP-012-AO)",
          "The heart rate and the trend, the breaths, the temperature measures, the meconium; ask for MedSTAR Kids advice",
          "Ventilatory support continues until his breathing is regular and vigorous (CPP-012-AO)"
        ],
        teaching: ["Reassess regularly, including axillary temperature (CPP-012-AO)", "Recheck the heart rate after every 30 seconds of good breaths (DSY)"],
        realJob: "Keep counting out loud. A tired ventilator gets slow; swap if you need to.",
        decisions: [{ q: "HR 80 with good chest rise. What now?", options: ["Start compressions", "IPPV 40 to 60 a minute with 100% oxygen at 10 L/min", "Stop and wrap him"], answer: 1,
          why: "HR 60 - 100: IPPV 40 - 60 per min; 100% oxygen (10 L/min); SpO2 monitoring (pre-ductal, right hand) (CPP-012-AO)." }]
      } },
      { text: "2200:30. HR 110. 2201: he gasps, then breathes on his own and starts to cry. SpO2 on his right hand 82% at 3 minutes (DSY). APGAR 2 at 1 minute, 7 at 5 minutes (DSY). The EOC Clinician (story), with MedSTAR Kids: \"Good. Keep him warm in the suit and on the mattress, check a BGL, and bring them both to Cleve Hospital; MedSTAR Kids will meet you there.\"", muted: true }
    ] },

    /* ---------- Ending C: heart rate below 60 ---------- */
    { ending: "c", title: "Ending C: heart rate 50", blocks: [
      { text: "2159:40. AO2 feels the base of the cord and then listens: about 50 a minute. He is pale and limp. The chest is rising with the breaths." },
      { breakpoint: { title: "Newborn CPR", type: "Practical skill",
        prompts: ["HR below 60: what does the protocol say?", "Show the technique.", "What changes with the breaths?", "What about transport and help?"],
        expected: [
          "Commence CPR: 3 compressions to 1 ventilation, with 100% oxygen at 10 L/min (CPP-012-AO)",
          "Two thumbs on the lower third of the sternum, hands encircling the chest; let the chest recoil fully; about 100 compressions a minute (CPP-012-AO)",
          "Pause for each ventilation, even with an i-gel in place (CPP-012-AO)",
          "Request early clinical support, continue treatment and transport urgently; unstable: the closest ED with early notification (CPP-012-AO)"
        ],
        teaching: ["'One-and-two-and-three-and-breathe': say it out loud to keep 3:1", "Recheck the heart rate regularly: the trend is the best guide (CPP-012-AO)"],
        realJob: "Two people for the baby. Mark can help Lucy; the EOC Clinician helps you.",
        decisions: [{ q: "HR 50 with good chest rise. What does CPP-012-AO say?", options: ["Keep ventilating only", "Commence CPR 3:1 with 100% oxygen", "Give oxygen near the face"], answer: 1,
          why: "HR < 60: commence CPR, 3:1 (compressions to ventilation), 2 thumbs, hands encircling chest, lower third sternum; pause for ventilations; 100% oxygen (10 L/min) (CPP-012-AO)." }]
      } },
      { text: "2201. After a minute of CPR, HR 70: compressions stop, IPPV with oxygen continues. 2203: HR 120, he gasps. The EOC Clinician (story), with MedSTAR Kids: \"Well done. He's unstable: go now to Cleve Hospital, keep ventilating as he needs, keep him warm. MedSTAR Kids is coming to Cleve Hospital.\"", muted: true },
      { breakpoint: { title: "Urgent transport", type: "Decision making",
        prompts: ["Who goes in the back, and who drives?", "How do you keep him warm?", "What about Lucy?", "What do you hand over at Cleve Hospital?"],
        expected: [
          "AO1 with the baby (breaths and heart rate); AO2 drives; Lucy and Mark travel too if it is safe (DSY: discuss with the EOC Clinician)",
          "NeoHelp suit and TransWarmer (lined); ambulance warmed to 25 degrees; temperature every 15 minutes (CPP-012-AO)",
          "She is a patient too: bleeding and obs; the EOC Clinician may arrange a second crew (DSY)",
          "Time of birth, born flat, meconium, MRSOPA, oxygen from 60 seconds, the heart rates and times, CPR start and stop, APGARs, temperatures, BGL"
        ],
        teaching: ["Unstable newborn: the geographically closest ED with early notification (CPP-012-AO)", "Write the times down as soon as you can"],
        realJob: "Debrief together after this one, and look after each other."
      } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "What was ready for the baby before the birth? What would you have wished for?",
        "How long from the birth to the first breath you gave? What slowed you?",
        "What fixed the chest rise? How did you know?",
        "Which ending did you have? What would you do differently in the other two?",
        "How did you look after Lucy at the same time?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Prepare for newborn resuscitation before every birth",
        "Time of birth, dry, warm, stimulate; apnoeic and floppy at 10 seconds: start breathing for them",
        "40 to 60 a minute, room air, watch the chest; no rise: MRSOPA",
        "After 60 seconds, 100% oxygen; then the heart rate decides: above 100, 60 to 100, below 60",
        "NeoHelp suit and TransWarmer for any newborn needing resuscitation; temperature every 15 minutes",
        "Seek help early; unstable: the closest ED"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. A good cry", text: "He cries at birth. Routine care: time of birth, dry and warm, skin-to-skin, APGAR at 1 and 5 minutes, delayed cord clamping, temperature every 15 minutes (CPP-012-AO)." } },
      { box: { title: "2. A cold room", text: "The heater is broken and his temperature is 36.2 at 15 minutes. TransWarmer (lined) is a clinical priority for a hypothermic newborn; check a BGL (CPP-012-AO)." } },
      { box: { title: "3. 32 weeks", text: "The baby is 8 weeks early. NeoHelp suit for all newborns under 37 weeks; SpO2 and BGL monitoring; MedSTAR Kids early (CPP-012-AO)." } },
      { box: { title: "4. Still no chest rise", text: "After the mask, head, suction and mouth steps, the chest still won't rise. Lock the blow-off valve for a maximum of 3 breaths; then consider an i-gel size 1 (CPP-012-AO)." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (CPP-035-AR v3.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [
      ["After the mask, head, suction and mouth steps, the chest still won't rise. Lock the blow-off valve for a maximum of 3 breaths; then consider an i-gel size 1 (CPP-012-AO).", "After the mask, head, mouth and suction checks, the chest still won't rise. Keep ventilating and consult the EOC Clinician (CPP-035-AR)."],
      ["Effective breaths come before everything else, including SpO2 (CPP-012-AO)", "Effective breaths come before everything else (CPP-012-AO)"],
      [" SpO2 on his right hand 82% at 3 minutes (DSY).", ""],
      ["NeoHelp suit for all newborns under 37 weeks; SpO2 and BGL monitoring; MedSTAR Kids early (CPP-012-AO).", "Consult the EOC Clinician early: NeoHelp suit and TransWarmer, BGL, transport (CPP-012-AO)."],
      ["Fix breaths that don't move the chest (MRSOPA)", "Fix breaths that don't move the chest: mask placement and seal, head position, an open mouth, suction only if needed (CPP-035-AR)"],
      ["Apnoeic, white and floppy after 10 seconds: stop stimulating; IPPV (consider an i-gel early).", "Apnoeic, white and floppy after 10 seconds: stop stimulating and ventilate."],
      ["NeoHelp suit and TransWarmer (lined). Ventilate for 30 seconds:", "Consult the EOC Clinician about the NeoHelp suit and TransWarmer (lined). Ventilate for 30 seconds:"],
      ["MRSOPA: Mask, Reposition, Suction (only if compromised), Open mouth, Pressure (lock the valve, max 3 breaths), Airway (early i-gel, size 1).", "Check mask placement and seal and the head position; make sure the mouth is open; suction only if the airway is compromised (CPP-035-AR)."],
      ["Keep ventilating; heart rate (cord base, stethoscope, ECG).", "Keep ventilating; consult the EOC Clinician; heart rate (cord base, stethoscope, ECG)."],
      ["Unstable: the closest ED with early notification. Stable: an appropriate maternity facility. Ambulance warmed to 25 degrees.", "Consult the EOC Clinician; if transport is advised, the closest ED with early notification (CPP-035-AR). Ambulance warmed to 25 degrees."],
      ["Newborn BVM with masks, suction, a size 1 i-gel (training stock), stethoscope", "Newborn BVM with masks, suction, stethoscope"],
      ["MRSOPA", "Chest not rising"],
      ["The chest isn't rising. Work through MRSOPA out loud.", "The chest isn't rising. Work through the checks out loud."],
      ["Mask: right size, good seal. Reposition: neutral or slightly extended. Suction: mouth then nose, only if compromised. Open mouth: lift the jaw. Pressure: lock the blow-off valve, max 3 breaths. Airway: early i-gel, size 1 (2 to 5 kg) (CPP-012-AO)", "Check the mask placement and seal; head neutral or slightly extended; make sure the mouth is open; suction only if the airway is compromised (CPP-035-AR)"],
      ["When does the pressure step come in?", "Still no chest rise after the checks?"],
      ["If there is still no chest rise after the other steps: lock the valve for a maximum of 3 breaths, then release (CPP-012-AO)", "Keep ventilating and consult the EOC Clinician (CPP-035-AR)"],
      ["NeoHelp suit and TransWarmer for any newborn needing resuscitation; the TransWarmer always lined (CPP-012-AO)", "NeoHelp suit and TransWarmer for all newborns requiring resuscitation, after consulting the EOC Clinician; the TransWarmer always lined (CPP-035-AR)"],
      ["Which comes first when the chest isn't rising?", "The chest isn't rising. What first?"],
      ["Lock the blow-off valve", "Squeeze harder and faster"],
      ["Insert an i-gel straight away", "Wait for the paramedics"],
      ["MRSOPA: Mask adjustment (size and fit), Reposition head, then Suction (only if compromised), Open mouth, Pressure, Artificial airway (CPP-012-AO).", "CPP-035-AR: check mask placement (including mask seal) and head position; ensure the mouth is open and suction if required (only if the airway is compromised)."],
      ["Pause for each ventilation, even with an i-gel in place (CPP-012-AO)", "Pause for each ventilation (CPP-035-AR)"],
      ["Request early clinical support, continue treatment and transport urgently; unstable: the closest ED with early notification (CPP-012-AO)", "Consult the EOC Clinician, continue treatment; if transport is advised, the closest ED with early notification (CPP-035-AR)"],
      ["NeoHelp suit and TransWarmer (lined); ambulance warmed to 25 degrees; temperature every 15 minutes (CPP-012-AO)", "NeoHelp suit and TransWarmer (lined), after consulting the EOC Clinician; ambulance warmed to 25 degrees; temperature every 15 minutes (CPP-035-AR)"],
      ["A BGL (heel) is recommended after any resuscitation: 2.5 or less, hypoglycaemia protocol (CPP-012-AO)", "A BGL is needed after any resuscitation; consult the EOC Clinician about treatment (CPP-035-AR)"],
      ["HR 60 to 100: IPPV 40 to 60 a minute with 100% oxygen at 10 L/min; SpO2 on the right hand (pre-ductal) when resources allow (CPP-012-AO)", "HR 60 to 100: IPPV 40 to 60 a minute with 100% oxygen at 10 L/min (CPP-035-AR)"],
      ["A rising heart rate. SpO2 typically won't reach 90% until about 5 minutes after birth (CPP-012-AO)", "A rising heart rate: the best sign of improvement (CPP-035-AR)"],
      ["HR 60 - 100: IPPV 40 - 60 per min; 100% oxygen (10 L/min); SpO2 monitoring (pre-ductal, right hand) (CPP-012-AO).", "HR 60 - 100: IPPV 40 - 60 per min; 100% oxygen (10 L/min) (CPP-035-AR)."],
      ["40 to 60 a minute, room air, watch the chest; no rise: MRSOPA", "40 to 60 a minute, room air, watch the chest; no rise: mask, head, mouth, then consult"],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"],
      ["CPP-012-AO", "CPP-035-AR"], ["CPP-059-AO", "CPP-060-AR"]
    ],
    title: "Newborn Care - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "A fast birth at a farmhouse, and a baby who is born flat, for a two-person volunteer AR crew. The first half is the same every time: the birth, the first 30 seconds, and breaths that move the chest. Then the facilitator picks how the baby responds: he breathes once the breaths work, his heart rate stays between 60 and 100, or it falls below 60. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-035-AR", name: "Newborn Care and Resuscitation - AR", version: "3.0 (22 January 2025)", exported: "31 August 2026",
      also: [{ code: "CTL-061", name: "APGAR Assessment", version: "current" },
             { code: "CPP-060-AR", name: "Pregnancy and Birth - AR", version: "current" }]
    },
    relatedCodes: ["CPP-012-AO", "CPP-059-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, heart rates, APGAR scores, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "CPP-035-AR v3.0 (January 2025): no valve-locking or i-gel steps for ARs; consult the EOC Clinician when breathing is still ineffective, about the NeoHelp suit and TransWarmer, and about transport."]
  }
};
