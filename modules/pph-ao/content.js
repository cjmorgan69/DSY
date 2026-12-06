/* Postpartum Haemorrhage - AO walk-through scenario (Megan, 34, Streaky Bay), with an Ambulance Responder version
   (?scope=ar) and three endings the facilitator chooses (?ending=a, b or c; without it all three show). Content only:
   the layout lives in /microlearning/shared/module.js. Built 6 Dec 2026 with the PPH module, on SAAS CPP-053-AO
   Primary Postpartum Haemorrhage - AO v5.2 (22 January 2025), CPPRO-023 Assessment and Management of the Fundus,
   CPP-059-AO / CPP-060-AR for the birth, and CTL-128. Owner's choices (6 Dec 2026): the crew is there for the birth,
   then the bleeding starts; Streaky Bay crew; carbetocin for AOs on EOC Clinician consult. DSY plan: three endings by
   cause and response (A Tone: massage works; B Trauma: firm fundus, bleeding tear, direct pressure; C severe: loss of
   radial pulse and altered GCS, rapid extrication and transport; the carbetocin step is a placeholder until the
   owner clarifies it, 7 Dec 2026). The story, people,
   observations, blood losses, timings and EOC Clinician replies are a new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,
  draft: false,
  title: "Postpartum Haemorrhage - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Megan, 34: a quick fourth birth in Streaky Bay, then the bleeding won't stop, 1510",
  lead: "A fast birth at home for a two-person volunteer AO crew, and twenty minutes later a postpartum haemorrhage. The first half is the same every time: the birth, the placenta, and spotting the bleeding. Then the facilitator picks the cause and how she responds: a soft fundus that firms with massage, a bleeding tear, or a severe bleed that needs you to go now. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 70,

  protocol: {
    code: "CPP-053-AO", name: "Primary Postpartum Haemorrhage - AO", version: "5.2 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CPPRO-023", name: "Assessment and Management of the Fundus", version: "1.0 (5 July 2019)" },
           { code: "CPP-059-AO", name: "Pregnancy and Birth - AO", version: "1.0 (22 January 2025)" }]
  },
  relatedCodes: ["CPP-053-AO", "CPP-059-AO"],
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, blood losses, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "Carbetocin for AOs on EOC Clinician consult is the lead instructor's ruling (6 Dec 2026); the SAAS app lists it for paramedics (DMO-040)."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A Saturday afternoon in Streaky Bay. A 34 year old woman, 38 weeks pregnant with her fourth baby, is in strong labour at home in town. Her last birth took under two hours. You are a two-person volunteer crew paged from home, about 6 minutes away. The baby arrives soon after you do and is well. Twenty minutes after the birth, Megan starts to bleed." },
      { box: { title: "Learning objectives", items: [
        "Watch for PPH after every birth: blood loss, a continual trickle, and the observations (CPP-053-AO, CTL-128)",
        "Find the fundus after the birth and know what firm feels like (CPPRO-023)",
        "Work through the four Ts: Tone, Trauma, Tissue, Thrombin",
        "Massage a soft fundus until it firms, then hands off; direct pressure on a bleeding tear",
        "Activate clinical support early and consult the EOC Clinician; carbetocin on consult",
        "Recognise severe haemorrhage (loss of radial pulses, altered GCS) and go now"
      ] } },
      { box: { title: "Required equipment", items: [
        "A birthing manikin with a soft uterus insert (or a doll, towels and a partner, clothed)",
        "Maternity kit, combines and pads, a zip-lock bag and biohazard bags",
        "Newborn kit: towels, beanie",
        "Obs kit, the Pregnancy RDR chart (CTL-065), ePCR tablet, phone"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 40 to 45 minutes; debrief 15 minutes",
        "Streaky Bay Hospital: about 5 minutes (DSY)",
        "Paramedic clinical support: a long way off (DSY). EOC Clinician by phone, who may involve a SAAS Medical Practitioner or the SA Perinatal Advice Line; MedSTAR if transport is delayed"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): the birth, then Megan: the fundus, the perineum, the blood loss",
        "Driver (AO2): kit, the newborn, the obs and the times, the calls"
      ] } },
      { box: { title: "Choose the ending (facilitator)", tone: "warn", text: "The first half is the same every time. Decide the ending before the night, or send students a link with the ending in it. Without one, all three show at the end.", items: [
        "Ending A: Tone. The fundus is soft; massage firms it and the bleeding settles",
        "Ending B: Trauma. The fundus is firm, but a perineal tear keeps bleeding: direct pressure",
        "Ending C: Severe. The fundus keeps going soft, she loses her radial pulse and becomes confused: go now"
      ] } },
      { links: [
        { label: "Ending A only", href: "?ending=a" },
        { label: "Ending B only", href: "?ending=b" },
        { label: "Ending C only", href: "?ending=c" },
        { label: "All three endings", href: "?ending=" }
      ] }
    ] },

    { title: "Pre-brief: postpartum haemorrhage", blocks: [
      { text: "About 10 minutes. Read this together before the scenario. The PPH module has the detail." },
      { steps: [
        { t: "What counts", text: "500 mL or more per vagina in the first 24 hours; a continual trickle; abnormal observations with little visible blood (CPP-053-AO, CTL-128)." },
        { t: "Watch the pulse", text: "A drop in BP is a very late and ominous sign. Use the pulse rate and peripheral perfusion." },
        { t: "The four Ts", text: "Tone 70%, Trauma 20%, Tissue 10%, Thrombin under 1%. Quick prehospital births with a physiological third stage raise the risk of a floppy uterus." },
        { t: "What AOs do", text: "Basic care and warmth; clinical support early; consult the EOC Clinician; the fundus (massage if soft, then hands off); the perineum (direct pressure); empty the bladder without standing her; skin to skin." },
        { t: "Severe", text: "Loss of radial pulses and altered GCS: consult if not already done, rapid extrication and transport." },
        { t: "Every case", text: "Transport and notify; every soaked item and the placenta (separate bag) go with her." }
      ] },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Two patients, two crew: say out loud who is watching whom",
        "Keep the soaked pads in one place so you can estimate the total",
        "Write the times down: birth, placenta, the first heavy loss, each consult"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "1510. You and your crew partner are paged from home in Streaky Bay. Call sign SB81." },
      { box: { title: "MDT display", items: [
        "Priority 1, labour, 34 year old female, 38 weeks",
        "House in Streaky Bay township",
        "Fourth baby, last birth under 2 hours. Contractions every 2 minutes",
        "Caller: partner (Rhys). Birth booked at Port Lincoln Hospital"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What might you face when you arrive?", "What do you take in?", "What could go wrong after the birth?", "Who does what?"],
        expected: [
          "A fourth baby with fast labours: the birth may be imminent (CPP-059-AO)",
          "The maternity kit, the newborn kit, extra combines and pads, the obs kit and the Pregnancy RDR chart",
          "PPH can follow any birth SAAS is involved in; quick births with a physiological third stage raise the risk of an atonic uterus (CPP-053-AO)",
          "AO1 with Megan; AO2 the kit, the newborn, the obs and the times (DSY)"
        ],
        teaching: ["Two thirds of women who have a PPH have no risk factors (CPP-053-AO)", "Ask for help early: clinical support is a long way off"],
        realJob: "Bring more pads and combines than you think you need.",
        decisions: [{ q: "Megan has no risk factors in her history. Can you stop worrying about PPH?", options: ["Yes", "No: two thirds of women with a PPH have no identifiable risk factors", "Only if the baby is small"], answer: 1,
          why: "It should be noted that two thirds of women who experience PPH have no identifiable risk factors (CPP-053-AO)." }]
      } }
    ] },

    { title: "The birth and the placenta", blocks: [
      { text: "1516. Rhys opens the door. Megan is on her knees in the lounge room, pushing. Her waters broke at 1500, clear. AO2 lays out the maternity kit and the newborn kit." },
      { text: "1524. A girl is born with the next contraction and cries straight away. AO2 dries her and places her skin to skin with a beanie on. APGAR 8 at 1 minute, 9 at 5 minutes (DSY). The cord is clamped and cut after more than a minute. AO1 finds the fundus: firm, just below the umbilicus. Hands off.", muted: true },
      { text: "1541. The placenta comes with Megan's effort and gravity, into the zip-lock bag. About 300 mL of blood on the pads so far (DSY).", muted: true },
      { breakpoint: { title: "After the placenta", type: "Decision making",
        prompts: ["What do you keep checking now?", "How do you check the fundus, and what should it feel like?", "Why not keep rubbing a firm fundus?", "What else helps?"],
        expected: [
          "Blood loss (observed or by clinical signs), the pads, the observations, the newborn's warmth (CPP-053-AO, CPP-059-AO)",
          "Explain and get consent; cupped hand about 2 cm above the umbilicus; firm, like a tennis ball (CPPRO-023)",
          "Massage can make a firm fundus become boggy and increase the risk of haemorrhage: minimal palpation, hands off (CPPRO-023)",
          "Encourage her to empty her bladder without standing or walking her; skin to skin and breastfeeding if she wants: oxytocin (CPP-053-AO)"
        ],
        teaching: ["Not all blood loss may be visible (CPP-053-AO)", "Keep every soaked pad together: they go to hospital for weighing"],
        realJob: "Say the running total out loud each time you change a pad.",
        decisions: [{ q: "The fundus is firm after the placenta. What now?", options: ["Massage it every few minutes", "Minimal palpation, hands off; recheck on reassessment", "Push down to empty the uterus"], answer: 1,
          why: "If the fundus is firm then minimal palpation and hands off (CPPRO-023)." }]
      } }
    ] },

    { title: "The bleeding", blocks: [
      { text: "1546. Megan says she feels a gush. The pads under her are soaked through and blood is pooling on the towel. AO2 estimates about 600 mL in total now (DSY). HR 112, BP 118/74, skin pale, RR 20, GCS 15 (DSY)." },
      { breakpoint: { title: "Is this PPH?", type: "Decision making",
        prompts: ["Is this PPH, and why?", "What do you do first?", "Who do you call, and what do you say?", "Which of the four Ts are you thinking about?"],
        expected: [
          "Yes: 500 mL or more after a vaginal birth; the pulse rising (CPP-053-AO, CTL-128)",
          "Keep her lying down and warm; the fundus; the labia and perineum; empty the bladder without standing her (CPP-053-AO)",
          "Activate clinical support early and consult the EOC Clinician, who may involve a SAAS Medical Practitioner or the SA Perinatal Advice Line",
          "Tone first (70%): check the fundus. Then Trauma (tears), Tissue (was the placenta complete?), Thrombin"
        ],
        teaching: ["A drop in BP is a very late and ominous sign: her BP is normal, her pulse isn't (CPP-053-AO)", "Fundal massage until contraction is felt, then hands off, and early clinical support or rapid transport, are the primary treatments"],
        realJob: "Say 'PPH' out loud. It gets everyone moving.",
        decisions: [{ q: "BP 118/74. Does a normal blood pressure mean she's fine?", options: ["Yes", "No: a drop in BP is a very late sign; watch the pulse rate and perfusion", "Only if she's talking"], answer: 1,
          why: "A drop in BP is a very late and ominous sign. A more accurate assessment of the circulation should be based on peripheral perfusion and pulse rate (CPP-053-AO)." }]
      } },
      { box: { title: "The EOC Clinician call (story)", items: [
        "AO2 at 1548: \"34 year old, birth at 1524, placenta 1541. About 600 mL lost, HR 112, pale. We think it's a PPH. We're 5 minutes from Streaky Bay Hospital. Can we have clinical support?\"",
        "The EOC Clinician (story): \"Agreed, PPH. I'm activating support and getting the Perinatal Advice Line. Check her fundus and her perineum now and tell me what you find.\""
      ] } }
    ] },

    /* ---------- Ending A: Tone ---------- */
    { ending: "a", title: "Ending A: a soft fundus", blocks: [
      { text: "1548. AO1 explains, gets consent, and cups a hand above the umbilicus. The fundus is soft and boggy, higher than before." },
      { scope: "ao", breakpoint: { title: "Massage", type: "Practical skill",
        prompts: ["Show the massage.", "When do you stop?", "It hurts her. What now?", "What do you tell the EOC Clinician?"],
        expected: [
          "Cupped hand; firm circular massage until the fundus firms under your hand (CPPRO-023)",
          "When contraction is felt: then hands off, minimal palpation except on reassessment",
          "Reassure; consider simple pain relief. Pain should not prevent massage when it's needed for PPH (CPPRO-023)",
          "Soft fundus, massage started, the loss and the obs; ask about transport"
        ],
        teaching: ["Most PPH is Tone (70%)", "Keep massaging on the way if it softens again: transport at a lower speed may help (CPPRO-023)"],
        realJob: "It takes firmer pressure than people expect. Warn her first.",
        decisions: [{ q: "The fundus has firmed under your hand. What now?", options: ["Keep massaging to be safe", "Hands off; reassess regularly", "Push down hard"], answer: 1,
          why: "Continue in a firm circular motion until the fundus firms under your hand, then hands off (CPPRO-023)." }]
      } },
      { scope: "ar", breakpoint: { title: "Tell the EOC Clinician", type: "Decision making",
        prompts: ["What do you tell the EOC Clinician?", "What do you do while you wait for advice?", "How do you keep her safe?"],
        expected: [
          "The loss, the rising pulse, a soft fundus (CPP-060-AR: consult the EOC Clinician, request clinical support)",
          "Keep her lying down and warm; keep reassessing; keep every soaked pad",
          "Don't stand or walk her; prepare for transport as advised"
        ],
        teaching: ["Fundal massage (CPPRO-023) lists AOs, paramedics and ICPs, not ARs", "A drop in BP is a very late sign"],
        realJob: "Short, clear numbers: the loss, the pulse, the time."
      } },
      { scope: "ao", text: "1550. The fundus firms. The bleeding slows to a little. HR 104. The EOC Clinician (story): \"Good. Hands off, recheck it often. Take her to Streaky Bay Hospital now; I've notified them. The baby goes with her, skin to skin if she's well enough.\"", muted: true },
      { scope: "ar", text: "1550. The EOC Clinician (story): \"Go now to Streaky Bay Hospital; I've notified them. Keep her flat and warm.\" At the hospital the midwife massages the fundus and it firms.", muted: true }
    ] },

    /* ---------- Ending B: Trauma ---------- */
    { ending: "b", title: "Ending B: a firm fundus, still bleeding", blocks: [
      { text: "1548. The fundus is firm, just below the umbilicus. But blood keeps trickling. With consent, AO1 looks at the labia and perineum: a tear on the left side is bleeding steadily." },
      { breakpoint: { title: "Trauma", type: "Practical skill",
        prompts: ["What do you do for the tear?", "What do you do with the firm fundus?", "What else do you check?", "What do you tell the EOC Clinician?"],
        expected: [
          "Explain and get consent; direct pressure on the bleeding tear with a combine (CPP-053-AO)",
          "Minimal palpation, hands off (CPPRO-023)",
          "Was the placenta complete? (Tissue). Any bleeding from elsewhere? (Thrombin). Keep checking the obs",
          "Firm fundus, a bleeding perineal tear, direct pressure on, the loss and the obs"
        ],
        teaching: ["Trauma causes about 20% of PPH", "A continual trickle is PPH even when the total is under 500 mL (CTL-128)"],
        realJob: "Hold the pressure. Don't keep lifting the combine to look.",
        decisions: [{ q: "Fundus firm, a perineal tear bleeding steadily. What now?", options: ["Massage the fundus harder", "Direct pressure on the tear", "Nothing: the fundus is firm"], answer: 1,
          why: "Control external haemorrhage from trauma/tears with direct pressure (CPP-053-AO)." }]
      } },
      { text: "1552. With pressure held, the bleeding slows. HR 106. The EOC Clinician (story): \"Keep the pressure on and go to Streaky Bay Hospital now; they're expecting you.\"", muted: true }
    ] },

    /* ---------- Ending C: severe ---------- */
    { ending: "c", title: "Ending C: going off", blocks: [
      { text: "1548. The fundus is soft. AO1 massages and it firms, then softens again within a minute. 1552: the bleeding hasn't stopped: about 1200 mL now (DSY). Megan is pale and sweaty and keeps asking where she is. HR 132, no radial pulse, BP 84/50, GCS 14 (DSY)." },
      { breakpoint: { title: "Severe haemorrhage", type: "Decision making",
        prompts: ["What has changed?", "What does the protocol say now?", "What about the baby?", "What can you keep doing on the way?"],
        expected: [
          "Loss of radial pulses and an altered GCS: severe haemorrhage",
          "If not already done, consult the EOC Clinician; commence rapid extrication and transport; notify the receiving facility (CPP-053-AO)",
          "Separation of the mother and newborn may be required for safe transport: discuss with the EOC Clinician (CPP-053-AO)",
          "Fundal massage until it firms, then hands off; transport at a lower speed may help you keep it up (CPPRO-023)"
        ],
        teaching: ["Her BP has dropped: that is very late and ominous (CPP-053-AO)", "Delayed transport: early clinical support and MedSTAR"],
        realJob: "Don't wait for the paramedics. Five minutes to hospital is your best treatment.",
        decisions: [{ q: "No radial pulse, GCS 14, hospital 5 minutes away. What now?", options: ["Wait on scene for clinical support", "Consult if not done, rapid extrication and transport", "Sit her up to walk to the ambulance"], answer: 1,
          why: "Severe haemorrhage with loss of radial pulses and altered GCS: if not already done, consult EOC Clinician; commence rapid extrication and transport (CPP-053-AO)." }]
      } },
      { scope: "ao", box: { title: "The EOC Clinician call (story)", items: [
        "AO2 at 1553: \"She's worse: 1200 mL, no radial, BP 84 on 50, GCS 14. The fundus keeps going soft.\"",
        "The EOC Clinician (story): \"Go now. I'll notify Streaky Bay Hospital. Rhys brings the baby in his car seat behind you.\"",
        "1556 mobile, AO1 massaging the fundus in the back. 1601 Streaky Bay Hospital."
      ] } },
      /* PLACEHOLDER (owner, 7 Dec 2026): the carbetocin step in this ending needs clarification. Until the lead
         instructor decides, the story has no carbetocin; this box marks where it would go (about 1554). */
      { scope: "ao", box: { title: "Placeholder: carbetocin in this ending", tone: "warn",
        text: "This step is being clarified by the lead instructor. For now, run this ending without carbetocin. Facilitators: don't add it until this note is replaced." } },
      { scope: "ar", box: { title: "The EOC Clinician call (story)", items: [
        "AR2 at 1553: \"She's worse: 1200 mL, no radial, BP 84 on 50, GCS 14.\"",
        "The EOC Clinician (story): \"Go now to Streaky Bay Hospital; I'll notify them. Keep her flat and warm. Rhys brings the baby in his car seat behind you.\"",
        "1556 mobile. 1601 Streaky Bay Hospital."
      ] } },
      { breakpoint: { title: "Handover", type: "Discussion",
        prompts: ["What goes with her?", "What do you hand over?", "How is the crew?"],
        expected: [
          "Every soaked pad and towel; the placenta in a separate biohazard bag (CPP-053-AO)",
          "Birth 1524, placenta 1541, the first heavy loss 1546, the estimated total, the obs and times, the fundus, what you did and when, each consult" ,
          "Debrief together after this one, and look after each other (DSY)"
        ],
        teaching: ["Write the times down as soon as you can"],
        realJob: "The pads tell the hospital more than your estimate does."
      } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "When did you first think 'PPH'? What told you?",
        "How did you estimate the blood loss? How close do you think you were?",
        "What did the fundus feel like, and what did you do about it?",
        "Which ending did you have? What would you do differently in the other two?",
        "Who was watching the baby while you were busy with Megan?",
        "How are you, and your crew partner, after this job? (DSY)"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "PPH: 500 mL or more, a continual trickle, or abnormal obs with little blood to see",
        "A falling BP is late: watch the pulse and the skin",
        "Tone first: find the fundus; soft, massage until firm, then hands off",
        "Bleeding tear: direct pressure",
        "Clinical support early and the EOC Clinician; carbetocin on consult",
        "No radial pulse and altered GCS: go now. Every soaked pad goes with her"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. Home the next day", text: "Megan was discharged from hospital at 10 hours and calls the next morning with heavy bleeding. Primary PPH covers the first 24 hours (CPP-053-AO)." } },
      { box: { title: "2. Quiet and pale", text: "Little blood on the pads, but HR 124 and cool skin. Suspect concealed bleeding (CTL-128): the fundus, the consult, transport." } },
      { box: { title: "3. Twins", text: "Heavy bleeding after the first baby, and the abdomen still feels big. No fundal massage until every baby is born (CPPRO-023): consult now." } },
      { box: { title: "4. A long way out", text: "A farmhouse 90 minutes from hospital. Delayed extrication or transport: early clinical support and MedSTAR (CPP-053-AO)." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (no AR PPH protocol: CPP-060-AR's PPH lines and basic care) ---------- */
  ar: {
    replace: [
      ["the birth, then Megan: the fundus, the perineum, the blood loss", "the birth, then Megan: the perineum, the blood loss, the obs"],
      ["Ending A: Tone. The fundus is soft; massage firms it and the bleeding settles", "Ending A: Tone. The uterus feels soft and high: consult and go"],
      ["Ending B: Trauma. The fundus is firm, but a perineal tear keeps bleeding: direct pressure", "Ending B: Trauma. A perineal tear keeps bleeding: direct pressure"],
      ["Ending C: Severe. The fundus keeps going soft, she loses", "Ending C: Severe. The bleeding doesn't stop, she loses"],
      ["Tone first (70%): check the fundus. Then Trauma", "Tone first (70%): a soft uterus (tell the EOC Clinician). Then Trauma"],
      ["(CTL-128): the fundus, the consult, transport.", "(CTL-128): the consult, transport."],
      ["No fundal massage until every baby is born (CPPRO-023): consult now.", "Consult now."],
      ["Ending A: a soft fundus", "Ending A: a soft uterus"],
      ["Ending B: a firm fundus, still bleeding", "Ending B: still bleeding"],
      ["Massage a soft fundus until it firms, then hands off; direct pressure on a bleeding tear", "Direct pressure on a bleeding tear; tell the EOC Clinician what you find (fundal massage is an AO step)"],
      ["Activate clinical support early and consult the EOC Clinician; carbetocin on consult", "Consult the EOC Clinician and request clinical support (CPP-060-AR)"],
      ["Find the fundus after the birth and know what firm feels like (CPPRO-023)", "Know what the fundus is and why it matters (CPPRO-023 is an AO, paramedic and ICP procedure)"],
      ["Basic care and warmth; clinical support early; consult the EOC Clinician; the fundus (massage if soft, then hands off); the perineum (direct pressure); empty the bladder without standing her; skin to skin.", "CPP-060-AR: consult the EOC Clinician and request clinical support. Basic care and warmth; direct pressure on a bleeding tear; empty the bladder without standing her; skin to skin."],
      ["What AOs do", "What ARs do"],
      ["Clinical support early and the EOC Clinician; carbetocin on consult", "Consult the EOC Clinician and request clinical support"],
      ["Tone first: find the fundus; soft, massage until firm, then hands off", "Tone is the commonest cause: tell the EOC Clinician if the fundus feels soft"],
      ["Explain and get consent; cupped hand about 2 cm above the umbilicus; firm, like a tennis ball (CPPRO-023)", "The fundus is checked by AOs and paramedics (CPPRO-023); you can tell the EOC Clinician if the abdomen feels soft and high"],
      ["How do you check the fundus, and what should it feel like?", "Who checks the fundus?"],
      ["Why not keep rubbing a firm fundus?", "Why does a full bladder matter?"],
      ["Massage can make a firm fundus become boggy and increase the risk of haemorrhage: minimal palpation, hands off (CPPRO-023)", "A full bladder can displace the fundus (CPPRO-023)"],
      ["AO1 finds the fundus: firm, just below the umbilicus. Hands off.", "Megan's abdomen feels firm below the umbilicus."],
      ["The fundus is firm after the placenta. What now?", "After the placenta, what do you keep checking?"],
      ["Massage it every few minutes", "Nothing: the birth is over"],
      ["Minimal palpation, hands off; recheck on reassessment", "Blood loss, the observations and the newborn's warmth"],
      ["Push down to empty the uterus", "Only the baby"],
      ["If the fundus is firm then minimal palpation and hands off (CPPRO-023).", "Birthing parent observations (continually reassess); keep both warm (CPP-060-AR)."],
      ["Keep her lying down and warm; the fundus; the labia and perineum; empty the bladder without standing her (CPP-053-AO)", "Keep her lying down and warm; consult the EOC Clinician and request clinical support (CPP-060-AR); direct pressure on any bleeding tear"],
      ["Activate clinical support early and consult the EOC Clinician, who may involve a SAAS Medical Practitioner or the SA Perinatal Advice Line", "Consult the EOC Clinician and request clinical support (CPP-060-AR)"],
      ["Fundal massage until contraction is felt, then hands off, and early clinical support or rapid transport, are the primary treatments", "Early clinical support or rapid transport are the main treatments an AR crew can give"],
      ["Check her fundus and her perineum now and tell me what you find.", "Tell me what you can see on the pads and the perineum."],
      ["1548. AO1 explains, gets consent, and cups a hand above the umbilicus. The fundus is soft and boggy, higher than before.", "1548. Megan's abdomen feels soft and higher than before."],
      ["1548. The fundus is firm, just below the umbilicus. But blood keeps trickling.", "1548. Blood keeps trickling."],
      ["What do you do with the firm fundus?", "Who do you tell?"],
      ["Minimal palpation, hands off (CPPRO-023)", "The EOC Clinician: the tear, the pressure, the loss and the obs (CPP-060-AR)"],
      ["Firm fundus, a bleeding perineal tear, direct pressure on, the loss and the obs", "A bleeding perineal tear, direct pressure on, the loss and the obs"],
      ["Fundus firm, a perineal tear bleeding steadily. What now?", "A perineal tear is bleeding steadily. What now?"],
      ["Massage the fundus harder", "Wait for the paramedics"],
      ["Nothing: the fundus is firm", "Sit her up"],
      ["1548. The fundus is soft. AO1 massages and it firms, then softens again within a minute. 1552:", "1548. The EOC Clinician has asked for clinical support. 1552:"],
      ["Fundal massage until it firms, then hands off; transport at a lower speed may help you keep it up (CPPRO-023)", "Keep her flat and warm; keep talking to her; keep the soaked pads with her"],
      ["the fundus, what you did and when, each consult", "what you did and when, each consult"],
      ["What did the fundus feel like, and what did you do about it?", "What did you tell the EOC Clinician, and when?"],
      ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"],
      ["CPP-059-AO", "CPP-060-AR"]
    ],
    title: "Postpartum Haemorrhage - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "A fast birth at home for a two-person volunteer AR crew, and twenty minutes later a postpartum haemorrhage. There is no AR PPH protocol: CPP-060-AR says consult the EOC Clinician and request clinical support. The facilitator picks the cause and how she responds: a soft uterus, a bleeding tear, or a severe bleed that needs you to go now. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
    protocol: {
      code: "CPP-060-AR", name: "Pregnancy and Birth - AR (Postpartum Haemorrhage)", version: "current", exported: "31 August 2026",
      also: [{ code: "CPP-053-AO", name: "Primary Postpartum Haemorrhage - AO (for recognition)", version: "5.2 (22 January 2025)" }]
    },
    relatedCodes: ["CPP-053-AO", "CPP-059-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, blood losses, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "No AR protocol for PPH. CPP-060-AR: consult the EOC Clinician and request clinical support. Fundal massage (CPPRO-023) and carbetocin are AO and paramedic steps."]
  }
};
