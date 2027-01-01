/* Pregnancy and Birth - AO walk-through scenario (Emma, 29, near Elliston), with an Ambulance Responder version
   (?scope=ar) and three endings the facilitator chooses (?ending=a, b or c; without it all three show). Content only: the
   layout lives in /microlearning/shared/module.js. Built 1 Dec 2026 (story fixes 1 Jan 2027) with the pregnancy and birth module, on SAAS
   CPP-059-AO Pregnancy and Birth - AO v1.0 (22 January 2025), CPP-060-AR, CTL-128 Obstetric Aide-memoire v1.0 (the
   reverse side as transcribed in /tools/obstetric/), CTL-065 Pregnancy RDR Chart, CTL-061 APGAR, CPP-012-AO / CPP-035-AR
   Newborn Care. Owner's choices (1 Dec 2026): imminent birth at home near Elliston, booked at Port Lincoln about 2 hours
   away; Emma, 29, 39 weeks, second baby (first labour 6 hours), partner Ben; three endings (A uncomplicated birth,
   placenta, transport; B shoulder dystocia; C breech). The story, people, observations, APGAR scores, timings and EOC
   Clinician replies are a new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,                     // facilitator / student toggle; break points (see /microlearning/README.md)
  draft: false,
  title: "Pregnancy and Birth - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Emma, 29: 39 weeks, second baby, and she needs to push, near Elliston, 0355",
  lead: "A birth that won't wait, two hours from the booked hospital, for a two-person volunteer AO crew. The first half is the same every time: the call, is it imminent, setting up and the consult. Then the facilitator picks one of three endings: an uncomplicated birth, shoulder dystocia, or a breech. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 75,

  protocol: {
    code: "CPP-059-AO", name: "Pregnancy and Birth - AO", version: "1.0 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CTL-128, CTL-065, CTL-061", name: "Obstetric Aide-memoire, Pregnancy RDR Chart, APGAR Assessment", version: "v1.0, current" },
           { code: "CPP-012-AO", name: "Newborn Care and Resuscitation - AO", version: "current" }]
  },
  relatedCodes: ["CPP-059-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, APGAR scores, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-059-AO v1.0 (January 2025) shows no review date. The shoulder dystocia and breech steps come from the reverse of CTL-128 (as on the DSY obstetric companion)."],

  panels: [
    { title: "Overview", blocks: [
      { text: "In the early hours, a 29 year old woman, 39 weeks pregnant with her second baby, is in strong labour at home on a farm about 20 km from Elliston. Her partner rings 000. Her birth is booked at Port Lincoln Hospital, about 2 hours away. You are a two-person volunteer crew paged from home in Elliston, about 15 minutes away." },
      { box: { title: "Learning objectives", items: [
        "Take a focused obstetric history and decide whether birth is imminent (CTL-128)",
        "Consult the EOC Clinician, request clinical support, and set up the maternity kit and newborn resuscitation equipment",
        "Support a hands-off, birthing parent-centred birth: privacy, consent, their position, perineal guarding, the timing of the head",
        "Give post-delivery care: skin-to-skin, warmth, delayed cord clamping, the newborn's first minutes and APGAR",
        "Recognise shoulder dystocia or breech and follow CTL-128 and the EOC Clinician (the ending the facilitator chooses)",
        "Watch for postpartum haemorrhage, and transport both patients warm, with notification"
      ] } },
      { box: { title: "Required equipment", items: [
        "A birthing manikin (or a doll, a towel and a pelvis model) and a newborn manikin",
        "Maternity kit: combines, cord clamps, scissors, beanie, zip-lock bag; warm towels and blankets",
        "Newborn resuscitation kit (newborn BVM), oxygen, suction; NeoHelp suit and TransWarmer if carried",
        "Pregnancy RDR chart (CTL-065), the obstetric aide-memoire (CTL-128), a watch, ePCR tablet, phone"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 45 to 50 minutes; debrief 15 minutes",
        "Port Lincoln Hospital (booked): about 2 hours",
        "Paramedic support: a long way off (DSY). EOC Clinician by phone, with the SA Health Perinatal Advice Line",
        "MedSTAR Kids: through the EOC"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): with Emma: history, assessment, the birth, the newborn",
        "Driver (AO2): kit and warmth, obs, times, the EOC Clinician calls, Ben"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide the ending before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: an uncomplicated birth, the placenta, transport",
        "Ending B: the head is born, but the shoulders don't come (shoulder dystocia)",
        "Ending C: what you see isn't a head (breech)"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: pregnancy and birth", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The pregnancy and birth module has the detail." },
      { steps: [
        { t: "General principles", text: "Basic care; consult the EOC Clinician; request on-scene clinical support; the obstetric aide-memoire (CTL-128) and pregnancy RDR chart; pain relief as per CPP-013-AO (no opiates or ketamine); visual perineal assessments; temperature management; prepare for newborn resuscitation; transport with notification." },
        { t: "Imminent or not", text: "If birth is not imminent, prioritise transport and notification. If birth is imminent, remain on scene." },
        { t: "The birth", text: "Their chosen position; a warm combine on the perineum once crowning starts; gentle pressure on the crowning head with two fingers (never under 37 weeks); panting; note the time of the head; shoulders with the next contraction or within 60 seconds; support, don't pull." },
        { t: "When it isn't normal", text: "Not a head: breech, all-fours. Cord visible: knee-chest. Shoulders not born in 60 seconds: shoulder dystocia. CTL-128 and follow advice via the EOC Clinician." },
        { t: "After the birth", text: "Skin-to-skin, warmth, visual perineal assessment, obs, delayed cord clamping (more than 1 minute), the placenta by effort and gravity only, watch for bleeding." }
      ] },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Your calm is the most useful thing you bring. Speak quietly, explain before you touch, ask before you look",
        "Lay the kit out early, and warm the room and the towels before you need them",
        "Write the times: contractions, the head, the birth, the cord, the placenta"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "0355. You and your crew partner are paged from home in Elliston. Call sign EL181." },
      { box: { title: "MDT display", items: [
        "Priority 1, labour, 29 year old female, 39 weeks",
        "Farmhouse about 20 km from Elliston",
        "Second baby. Contractions strong and close together. Says she needs to push",
        "Caller: partner (Ben). Clinical support requested"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What does the MDT tell you?", "What will you ask first?", "What kit goes in with you?", "Who else do you need?"],
        expected: [
          "A second baby, at term, in strong labour: second labours are often faster. Birth may be imminent",
          "Gestation, how many babies, the orange book (antenatal record), any complications, the baby's movements, contractions (timing and strength) (CTL-128)",
          "The maternity kit, newborn resuscitation kit, oxygen and suction, warm blankets and towels (CPP-059-AO)",
          "Request on-scene clinical support for every delivery, imminent or not, and consult the EOC Clinician (CPP-059-AO)"
        ],
        teaching: ["The EOC Clinician can access the SA Health Perinatal Advice Line for expert obstetric and newborn advice", "Think about MedSTAR Kids early when you are this far from help"],
        realJob: "Turn the ambulance heater up on the way. You may need a warm room in a hurry.",
        decisions: [{ q: "Is on-scene clinical support needed if the birth is going normally?", options: ["No, only for complications", "Yes: request it for all imminent and non-imminent deliveries", "Only after the birth"], answer: 1,
          why: "On scene clinical support should be requested for all imminent and non-imminent deliveries, particularly if risk factors have been identified (CPP-059-AO)." }]
      } }
    ] },

    { title: "On arrival: is it imminent?", blocks: [
      { text: "0410. Ben meets you at the door. Emma is on her hands and knees on a mat in the lounge room, breathing hard through a contraction. \"It's coming. I need to push. I feel like I need to go to the toilet.\" Her orange book is on the table: 39 weeks and 2 days, no problems this pregnancy, one baby; her first labour took 6 hours. The baby moved normally today. Contractions every 2 minutes, strong. Her waters broke at about 0330, clear." },
      { breakpoint: { title: "Imminent?", type: "Decision making",
        prompts: ["Is birth imminent? What tells you?", "Stay or go?", "What do you set up, and where?", "How do you look, and what do you ask first?"],
        expected: [
          "Yes: contractions increasing in strength and frequency, an urge to push and to open her bowels (CTL-128)",
          "If birth is imminent, remain on scene (CPP-059-AO). Two hours from the booked hospital, a roadside birth is worse",
          "The maternity kit and the newborn resuscitation equipment close to Emma; warm the room and the towels (CPP-059-AO)",
          "Explain, and ask consent before any assessment. A visual perineal assessment during a contraction, with her permission (CPP-059-AO)"
        ],
        teaching: ["Obs between contractions, on the pregnancy RDR chart (CTL-065)", "Let her stay in the position she has chosen"],
        realJob: "Kneel down to her level. 'Hi Emma, I'm [name]. You're doing really well. Can I have a look when the next one comes?'",
        decisions: [{ q: "Birth looks imminent. What does CPP-059-AO say?", options: ["Load and go to Port Lincoln Hospital", "Remain on scene", "Wait for the paramedics before doing anything"], answer: 1,
          why: "If birth is not imminent, prioritise transport & notification. If birth is imminent remain on scene (CPP-059-AO)." }]
      } },
      { table: { title: "Emma's obs (between contractions)", table: { head: ["", "0413"], rows: [
        ["Pulse", "96"], ["BP", "118/72"], ["RR", "20"], ["SpO2", "99% (room air)"], ["Temp", "36.9"], ["GCS", "15"]
      ] } } }
    ] },

    { title: "The consult and setting up", blocks: [
      { text: "0414. AO2 calls the EOC Clinician while AO1 stays with Emma and Ben lays out towels by the heater." },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO2: \"29 year old, 39 weeks plus 2, second baby, no complications, one baby. Waters broke 0330, clear. Contractions every 2 minutes, urge to push. Obs normal on the pregnancy chart. We're 2 hours from Port Lincoln Hospital, where she's booked. Birth looks imminent; we're staying.\"",
        "The EOC Clinician (story): \"Agreed, stay. Clinical support is a long way off, so stay on the line with me, on speaker. I have the Perinatal Advice Line ready, and I'm letting MedSTAR Kids know. Tell me when the head is born, or straight away if anything isn't normal.\""
      ] } },
      { breakpoint: { title: "Ready for the birth", type: "Practical skill",
        prompts: ["Show your set-up: what's laid out, and where?", "What's ready for the baby?", "Who does what at the birth?", "What about pain relief?"],
        expected: [
          "Maternity kit open: combines, clamps and scissors, beanie, zip-lock bag. Warm towels and blankets. Gloves and eye protection (DSY)",
          "Newborn resuscitation kit and suction ready; a flat, warm surface; the NeoHelp suit and TransWarmer if carried (CPP-012-AO)",
          "AO1 with Emma for the birth; AO2 notes the times, the newborn, and the calls; Ben at Emma's head (DSY)",
          "As per CPP-013-AO: no opiates or ketamine (CPP-059-AO). Methoxyflurane is an option in the pain protocol; this birth may come before it helps (DSY)"
        ],
        teaching: ["Gain voluntary consent before any physical assessment or intervention", "Create an environment that promotes dignity and privacy"],
        realJob: "Get the kit out of its packet now. You won't have hands free in five minutes."
      } }
    ] },

    /* ---------- Ending A: an uncomplicated birth ---------- */
    { ending: "a", title: "Ending A: the birth", blocks: [
      { text: "0424. With the next contraction the head is crowning. Emma has turned onto her side, Ben behind her. AO1 holds a warm combine on the perineum." },
      { breakpoint: { title: "The head", type: "Practical skill",
        prompts: ["What do you do as the head crowns?", "What do you say to Emma?", "The head is born at 0426. Now what?", "What must you never do?"],
        expected: [
          "Warm combine on the perineum (perineal guarding); consider gentle pressure on the top of the head with the flat tips of at least two fingers (CPP-059-AO)",
          "Encourage panting as the head crowns; slow, controlled breathing; follow her own urge to push (CPP-059-AO)",
          "Note the time of the head (0426); wait for the next contraction; encourage active pushing. The shoulders should come with it, or within 60 seconds",
          "Pull on the head or body. Support the birth of the rest of the body (CPP-059-AO)"
        ],
        teaching: ["Restitution: once the head is born, the baby turns to face one of the birthing parent's thighs (CPP-059-AO definitions)", "Call the times out loud so AO2 can write them"],
        realJob: "'Little breaths, Emma, pant, pant, pant.' Then quiet. Let her body do it.",
        decisions: [{ q: "The head is born. The shoulders haven't come yet. What now?", options: ["Pull gently to help", "Note the time and wait for the next contraction", "Ask her to stop pushing for 5 minutes"], answer: 1,
          why: "Note time of birth of fetal head, then wait for next contraction. Shoulders should be born with the next contraction or within < 60 seconds (CPP-059-AO)." }]
      } },
      { text: "0427. With the next contraction the shoulders and body are born. A baby girl. She cries within seconds.", muted: true },
      { breakpoint: { title: "The first minutes", type: "Practical skill",
        prompts: ["What happens in the first minute?", "When and how is the cord clamped and cut?", "What's her APGAR at 1 minute?", "What about Emma?"],
        expected: [
          "Note the time of birth (0427). Dry, skin-to-skin on Emma's chest, remove wet towels, a beanie, warm blankets over both (CPP-059-AO, CPP-012-AO)",
          "No immediate concerns: delay cord cutting more than 1 minute; clamp in 3 places (10, 15 and 20 cm from the newborn); cut between the 2 clamps furthest from the newborn",
          "1 minute: score the APGAR (CTL-061). In this story 8 at 1 minute and 9 at 5 minutes (DSY)",
          "Visual perineal assessment for tears and bleeding; her obs; keep her warm (CPP-059-AO)"
        ],
        teaching: ["Newborn temperature (axilla) every 15 minutes (CPP-012-AO)", "Skin-to-skin helps the uterus contract, keeps the baby warm, and promotes bonding (CPP-059-AO definitions)"],
        realJob: "Ben may want to cut the cord. Show him where, between the two clamps furthest from the baby.",
        cards: [{ q: "Where do the cord clamps go?", a: "10, 15 and 20 cm from the newborn. Cut between the 2 clamps furthest from the newborn (CPP-059-AO)." }]
      } },
      { text: "0429. The cord is clamped in 3 places, and Ben cuts it between the 2 clamps furthest from the baby. 0446. Emma says she needs to push again. A small gush of blood that stops, and the cord lengthens. The placenta is born with her effort, and goes into the zip-lock bag. Blood loss looks about 250 mL (DSY). The bleeding has stopped.", muted: true },
      { breakpoint: { title: "The placenta, and watching for bleeding", type: "Decision making",
        prompts: ["What are the signs the placenta is coming?", "How is it delivered?", "What is too much bleeding?", "What do you check, and how often?"],
        expected: [
          "An urge to bear down; a trickle or gush of blood that stops; a full feeling in the vagina; the cord lengthening; the placenta visible (CTL-128)",
          "Birthing parent effort and gravity only; usually within 60 minutes. Encourage her to void her bladder. Bag the placenta for the hospital (CPP-059-AO)",
          "More than 500 mL, a continual trickle, or abnormal obs without external blood: postpartum haemorrhage, CPP-053-AO (CTL-128)",
          "Visual checks for bleeding and regular obs on the pregnancy RDR chart, all the way to hospital (CPP-059-AO)"
        ],
        teaching: ["Even after an uncomplicated birth, risks remain: a continual flow or trickle of blood is of concern", "Signs of shock (faster breathing, faster heart rate, low BP) mean a thorough assessment and escalation"],
        realJob: "Weigh up the pads by eye and say it out loud: 'About a cupful so far.' The next person to look will thank you.",
        decisions: [{ q: "The placenta hasn't come at 10 minutes. What do you do?", options: ["Pull gently on the cord", "Wait: effort and gravity only, usually within 60 minutes", "Press hard on the abdomen"], answer: 1,
          why: "Await spontaneous expulsion of the placenta by birthing parent effort and gravity only; placenta is usually birthed within 60 minutes post-delivery of the baby (CPP-059-AO)." }]
      } }
    ] },

    /* ---------- Ending B: shoulder dystocia ---------- */
    { ending: "b", title: "Ending B: the shoulders don't come", blocks: [
      { text: "0424. The head crowns. AO1 guards the perineum with a warm combine and encourages panting. 0426: the head is born. AO2 calls the time. The next contraction comes at 0427. Emma pushes. Nothing moves." },
      { breakpoint: { title: "Sixty seconds", type: "Decision making",
        prompts: ["What has happened?", "What do you say, out loud?", "What does CTL-128 list next?", "What must you not do?"],
        expected: [
          "Shoulders not born within 60 seconds of the head: suspect shoulder dystocia (CPP-059-AO, CTL-128)",
          "Verbally declare 'suspected shoulder dystocia'",
          "Note the time of the head; request immediate clinical support and MedSTAR Kids; consult the EOC Clinician (Perinatal Advice Line or Medical Practitioner support); a timekeeper announces 30-second intervals; discourage active pushing; prepare for newborn resuscitation (CTL-128)",
          "AOs must not perform manoeuvres unless directed by an EOC Clinician (CTL-128). Never pull on the head"
        ],
        teaching: ["AO2 becomes the timekeeper and the caller at the same time: phone on speaker", "Tell Emma and Ben what is happening in plain words"],
        realJob: "Say it loudly and clearly: 'Suspected shoulder dystocia.' Everyone needs to know the plan has changed.",
        decisions: [{ q: "60 seconds since the head, no shoulders. May the AO start the manoeuvres?", options: ["Yes, straight away", "Only if directed by an EOC Clinician", "Pull gently instead"], answer: 1,
          why: "CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician." }]
      } },
      { text: "0427:30. AO2 says it to the phone, still on speaker. The EOC Clinician (story), with the Perinatal Advice Line: \"Suspected shoulder dystocia, I hear you. Start McRoberts now: lay her flat on her back and bring her thighs up to her tummy. Your partner keeps time. Thirty seconds.\"" },
      { breakpoint: { title: "Under direction", type: "Practical skill",
        prompts: ["Show McRoberts as CTL-128 describes it.", "The EOC Clinician then directs suprapubic pressure. Who, where and how?", "What next, if nothing changes?", "What do you keep doing the whole time?"],
        expected: [
          "Patient flat on her back, thighs to abdomen (knees to nipples): Ben and AO2 each hold a leg (CTL-128)",
          "The second clinician, on the side of the birthing parent facing the back of the baby's head: sustained pressure with two hands just above the pubic bone (CTL-128)",
          "Add a slow, gentle 'CPR type' rocking motion; then the all-fours manoeuvre, always supporting the baby's head when changing position (CTL-128), as the EOC Clinician directs",
          "Time each step in 30-second blocks, out loud; discourage pushing between manoeuvres; never pull on the head; prepare for newborn resuscitation"
        ],
        teaching: ["Each manoeuvre runs for 30 seconds, as the timekeeper announces (CTL-128)", "Axial traction on the head is only if directed under consult by a Medical Practitioner (CTL-128)"],
        realJob: "Practise McRoberts on a willing colleague (clothed, on a mat). It's much harder to set up than it looks."
      } },
      { text: "0429. With suprapubic pressure added, the shoulders are born, then the body. A baby boy, floppy and pale. He isn't crying." },
      { breakpoint: { title: "A quiet baby", type: "Decision making",
        prompts: ["What does the newborn protocol say for the first 30 seconds?", "If he is apnoeic, white and floppy after 10 seconds of stimulation?", "What about Emma now?", "Who do you tell?"],
        expected: [
          "Note the time of birth; stimulate and keep him warm; open the airway: up to 30 seconds (CPP-012-AO)",
          "Don't continue stimulation for the full 30 seconds: start ventilation (IPPV), as per CPP-012-AO",
          "A long second stage: watch for postpartum haemorrhage; her obs; skin-to-skin as soon as he is well (DSY: from CTL-128's care after an obstetric emergency)",
          "The EOC Clinician, straight away: the birth time and how he is (CPP-012-AO: consider an early consult)"
        ],
        teaching: ["Prepare for newborn resuscitation before every birth, and especially after an emergency", "The newborn care and resuscitation module covers the next steps"],
        realJob: "Rub his back firmly with a warm towel while you open the airway. Talk to him."
      } },
      { text: "0429:10. Within 10 seconds of rubbing with a warm towel, he gasps, then cries. Pink by 0431. APGAR 5 at 1 minute, 8 at 5 minutes (DSY). Skin-to-skin on Emma. The EOC Clinician (story): \"Well done. Watch Emma's bleeding closely. MedSTAR Kids will advise on where you head.\"", muted: true }
    ] },

    /* ---------- Ending C: breech ---------- */
    { ending: "c", title: "Ending C: not a head", blocks: [
      { text: "0420. With Emma's consent, AO1 looks during a contraction. What is showing at the opening is soft and smooth, and there's a crease down the middle. It isn't a head: it's the baby's bottom. No feet are showing. The next contraction is already starting." },
      { breakpoint: { title: "Breech", type: "Decision making",
        prompts: ["What do you suspect, and what position?", "Is birth imminent?", "Can you rapidly extricate and transport?", "What does CTL-128 say about pushing and your hands?"],
        expected: [
          "The presenting part doesn't resemble a head: suspect breech. Immediately encourage the all-fours position (CPP-059-AO)",
          "Yes: the breech is externally visible. Request URGENT clinical support and notify MedSTAR Kids (CTL-128)",
          "Not footling. Two hours from hospital with the birth already happening: no. So the all-fours position, consult the EOC Clinician (CTL-128)",
          "Birthing parent effort only once the breech is visible; anticipate newborn resuscitation and postpartum haemorrhage if labour is prolonged (CTL-128). Hands off the baby (DSY)"
        ],
        teaching: ["If birth were not imminent: minimise scene time, rapid transport, semi-recumbent, monitor progress, encourage panting, not pushing (CTL-128)", "Footling breech: extricate and rapidly transport, consult (CTL-128)"],
        realJob: "Hands off the breech is the hardest part. Keep your hands ready, but still.",
        decisions: [{ q: "The breech is visible and you can't get to hospital in time. What position?", options: ["Flat on her back", "All-fours", "Knee-chest"], answer: 1,
          why: "If presenting part of fetus does not resemble a head, suspect breech presentation: immediately encourage the birthing parent into the all-fours position (CPP-059-AO, CTL-128)." }]
      } },
      { text: "0421. AO2 tells the EOC Clinician, still on speaker. The EOC Clinician (story): \"Suspected breech, birth imminent. All-fours, her effort only, hands off the baby. I've notified MedSTAR Kids and I have the Perinatal Advice Line with me. Have the newborn kit ready, and tell me the time of birth.\"" },
      { text: "0428. With Emma on all-fours, the legs, body and arms are born with her pushes, then the head with the next contraction. A baby girl, floppy, not crying.", muted: true },
      { breakpoint: { title: "After a breech", type: "Decision making",
        prompts: ["What first for the baby?", "When is the cord clamped?", "What about Emma?", "What do you tell the EOC Clinician?"],
        expected: [
          "Time of birth 0428; warm, stimulate, open the airway: up to 30 seconds, then ventilate if not breathing effectively (CPP-012-AO)",
          "Delayed cord clamping is for babies with no immediate concerns (CPP-059-AO). Ask the EOC Clinician if resuscitation is needed (DSY)",
          "Anticipate postpartum haemorrhage after a breech (CTL-128); her obs; visual checks; warmth",
          "The birth time, the baby's condition and response, Emma's bleeding and obs"
        ],
        teaching: ["Every breech birth: prepare for newborn resuscitation before it happens", "Note the times of each part of the birth if you can (DSY)"],
        realJob: "Two of you, two patients. Say out loud who is watching whom."
      } },
      { text: "0428:10. Within 10 seconds of a warm rub and a gentle head position, she breathes, then cries. APGAR 6 at 1 minute, 9 at 5 minutes (DSY). Skin-to-skin on Emma. The EOC Clinician (story): \"Good work. Keep them both warm. MedSTAR Kids will advise on where you head.\"", muted: true }
    ] },

    { title: "Transport and handover", blocks: [
      { table: { title: "Obs after the birth (DSY)", table: { head: ["", "Emma 0413", "Emma 0450"], rows: [
        ["Pulse", "96", "92"], ["BP", "118/72", "112/70"], ["RR", "20", "18"], ["SpO2", "99% (room air)", "99% (room air)"], ["GCS", "15", "15"]
      ] } } },
      { breakpoint: { title: "Moving two patients", type: "Decision making",
        prompts: ["Where to?", "How does Emma travel?", "How is the baby kept warm?", "What goes with them, and what do you hand over?"],
        expected: [
          "The booked birthing hospital where possible (discuss with the EOC Clinician if it's a long way); unstable patients to the closest ED. Follow the EOC Clinician and MedSTAR Kids advice (CPP-059-AO)",
          "Semi-recumbent or left lateral, more than 30 degrees, never flat on her back (CPP-059-AO)",
          "Warm ambulance to 25 degrees where possible; wrapped, beanie on; skin-to-skin where appropriate; temperature every 15 minutes (CPP-012-AO)",
          "The placenta in its bag, blood-stained items; ISBAR: times (waters, the head, the birth, the cord, the placenta), APGARs, blood loss, obs trends, any emergency and what was done"
        ],
        teaching: ["Early notification to the receiving facility, always", "Keep checking Emma's bleeding all the way"],
        realJob: "Two hours is a long drive with a newborn. Plan the warmth before you shut the doors."
      } },
      { ending: "a", table: { title: "ISBAR: an example for ending A (DSY)", table: { head: ["", "Example"], rows: [
        ["I", "\"I'm [name], Ambulance Officer from Elliston. This is Emma, 29, and her baby girl.\""],
        ["S", "\"Born at home at 0427, at 39 weeks and 2 days. Uncomplicated birth. Both are well.\""],
        ["B", "\"Second baby, booked with you. No problems this pregnancy. Waters broke at 0330, clear. No known allergies.\""],
        ["A", "\"Emma: pulse 96, now 92. BP 118/72, now 112/70. Blood loss about 250 mL, and the bleeding has stopped. Baby: cried straight away, APGAR 8 at 1 minute and 9 at 5 minutes.\""],
        ["R", "\"Head at 0426, birth 0427, cord clamped and cut 0429, placenta 0446, here in its bag. Skin-to-skin and warm all the way. EOC Clinician consulted from 0414. Please keep watching her bleeding.\""]
      ] } } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "When did you decide the birth was imminent, and what told you?",
        "How did you keep Emma's privacy and gain her consent?",
        "What did you have laid out before the head crowned? What was missing?",
        "Which ending did you have? What would you do differently in the other two?",
        "How did you watch for bleeding, and how would you have known it was too much?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Hands off: the minimum intervention that is safe; their position, their instincts",
        "Imminent: stay, set up, consult, request support. Not imminent: transport, semi-recumbent or left lateral",
        "Note the time of the head; shoulders within 60 seconds; never pull",
        "Not a head: all-fours. Cord: knee-chest. No shoulders: declare, call, manoeuvres only if directed",
        "Skin-to-skin, warm, clamp after more than a minute, placenta by effort and gravity",
        "More than 500 mL or a steady trickle: postpartum haemorrhage"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. A cord at the opening", text: "On your look, a loop of cord is visible. Suspect cord prolapse: immediately knee-chest position; extricate and urgently transport in exaggerated Sims position; request clinical support including MedSTAR Kids; minimise cord stimulus; consult (CTL-128)." } },
      { box: { title: "2. 34 weeks", text: "Emma is 34 weeks. Under 37 weeks: consult, request clinical support and activate MedSTAR Kids, prepare for newborn resuscitation, and do not apply pressure to the fetal head at any stage (CPP-059-AO)." } },
      { box: { title: "3. A steady trickle", text: "Twenty minutes after the placenta, the pads keep filling and her pulse is 118. More than 500 mL or a continual trickle: postpartum haemorrhage (CTL-128): CPP-053-AO, consult, request clinical support." } },
      { box: { title: "4. Not imminent", text: "Contractions every 6 minutes, no urge to push. Prioritise transport and notification; semi-recumbent or left lateral; keep watching for signs that it has become imminent (CPP-059-AO)." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (CPP-060-AR): these keys replace the AO ones ---------- */
  ar: {
    replace: [
      ["pain relief as per CPP-013-AO (no opiates or ketamine)", "pain relief as per CPP-036-AR"],
      ["As per CPP-013-AO: no opiates or ketamine (CPP-059-AO). Methoxyflurane is an option in the pain protocol; this birth may come before it helps (DSY)", "As per CPP-036-AR, the AR pain protocol. This birth may come before it helps (DSY)"],
      ["More than 500 mL, a continual trickle, or abnormal obs without external blood: postpartum haemorrhage, CPP-053-AO (CTL-128)", "More than 500 mL, a continual trickle, or abnormal obs without external blood: postpartum haemorrhage (CTL-128). Consult the EOC Clinician and request clinical support (CPP-060-AR)"],
      ["postpartum haemorrhage (CTL-128): CPP-053-AO, consult, request clinical support.", "postpartum haemorrhage (CTL-128): consult the EOC Clinician and request clinical support (CPP-060-AR)."],
      ["The booked birthing hospital where possible (discuss with the EOC Clinician if it's a long way); unstable patients to the closest ED. Follow the EOC Clinician and MedSTAR Kids advice (CPP-059-AO)", "Consult the EOC Clinician for transport options (CPP-060-AR): the booked birthing hospital where possible; unstable patients to the closest ED"],
      ["AOs must not perform manoeuvres unless directed by an EOC Clinician (CTL-128). Never pull on the head", "CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician (DSY: ARs likewise). Never pull on the head"],
      ["60 seconds since the head, no shoulders. May the AO start the manoeuvres?", "60 seconds since the head, no shoulders. May the crew start the manoeuvres?"],
      ["CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician.", "CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician (DSY: ARs likewise)."],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"],
      ["CPP-059-AO", "CPP-060-AR"], ["CPP-012-AO", "CPP-035-AR"], ["CPP-013-AO", "CPP-036-AR"]
    ],
    title: "Pregnancy and Birth - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "A birth that won't wait, two hours from the booked hospital, for a two-person volunteer AR crew. The first half is the same every time: the call, is it imminent, setting up and the consult. Then the facilitator picks one of three endings: an uncomplicated birth, shoulder dystocia, or a breech. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-060-AR", name: "Pregnancy and Birth - AR", version: "current (exported 31 August 2026)", exported: "31 August 2026",
      also: [{ code: "CTL-128, CTL-065, CTL-061", name: "Obstetric Aide-memoire, Pregnancy RDR Chart, APGAR Assessment", version: "v1.0, current" },
             { code: "CPP-035-AR", name: "Newborn Care and Resuscitation - AR", version: "current" }]
    },
    relatedCodes: ["CPP-059-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, APGAR scores, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "CPP-060-AR has the same labour and birth steps as the AO protocol; pain relief is as per CPP-036-AR, postpartum haemorrhage is a consult and a request for clinical support, and the EOC Clinician advises on transport."]
  }
};
