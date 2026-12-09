/* Cardiac Arrest (Adult) - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the layout
   lives in ../shared/module.js. Sources: SAAS CPP-002-AO Cardiac Arrest (Adult) - AO (read in the SAAS Clinical app
   from the owner's screenshots, 29 Nov 2026: the exported PDF is blank and the app shows no version number) and
   CPP-028-AR Cardiac Arrest (Adult) - AR v2.0 (4 January 2019), exported 31.08.2026; CTL-021 Cardiac Arrest and
   Post-ROSC Aide Memoire V2.0; CTL-024 Cardiac Arrest Kit Dump; CPPRO-020 i-gel Supraglottic Airway v1.1 (effective
   28 April 2020), which lists Ambulance Responders in its application. Owner (29 Nov 2026): ARs use the i-gel in cardiac
   arrest (an AR course skill), although CPP-028-AR does not mention an SGA. Built 29 Nov 2026, AO and AR from the start.
   Nothing clinical here goes beyond those documents; points marked DSY are training notes for the owner's review. */
window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Cardiac arrest (adult)",
  subtitle: "Ambulance Officer microlearning",
  headline: "Compressions, the AED, the airway, the team, and the ten-minute consult",
  lead: "An adult in cardiac arrest needs good compressions and early defibrillation more than anything else. This module covers the AO protocol: confirming no signs of life, CPR at 110 a minute and 30:2, the AED, the BVM and the i-gel, leading the team with the SAAS aide-memoire, the consult after 10 minutes, return of signs of life, and stopping.",
  minutes: 20,

  protocol: {
    code: "CPP-002-AO", name: "Cardiac Arrest (Adult) - AO", version: "current app version (read 29 November 2026)", exported: "29 November 2026",
    also: [{ code: "CTL-021, CTL-024, CPPRO-020", name: "Cardiac Arrest and Post-ROSC Aide Memoire, Cardiac Arrest Kit Dump, i-gel Supraglottic Airway", version: "V2.0, current, v1.1 (28 April 2020)" }]
  },
  relatedCodes: ["CPP-002-AO"],
  footerNotes: ["CPP-002-AO was read in the SAAS Clinical app: its exported PDF is blank and the app does not show a version or review date. Check the app for changes.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 25 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "3 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The team", time: "5 min", text: "Look at the kit dump positions. Who would stand where in your crew, with a bystander helping?" },
      { t: "Work the scenarios", time: "7 min", text: "Open the cardiac arrest checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "5 min", text: "On a manikin: two-minute cycles with the AED trainer, swapping compressors at each analysis." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Cardiac arrest: what AOs need to know" },

  intro: [
    "CPR should be started if the patient has no signs of life: a combination of unresponsiveness and absent or abnormal breathing. Compressions start as soon as the absence of signs of life has been noted (CPP-002-AO).",
    "In a cardiac arrest, defibrillation of VF and VT (without signs of life) takes precedence over all other procedures other than CPR. After a shock, CPR starts again immediately.",
    "The complexity and number of tasks needs very effective teamwork with a clearly identified clinical lead. Plan and say out loud what happens next, so several things can happen at once during high quality resuscitation."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "No signs of life", check: { q: "Your patient is unresponsive and making occasional gasping breaths. Start CPR?", a: "Yes. No signs of life is unresponsiveness with absent OR abnormal breathing. Gasping is abnormal breathing." }, steps: [
      { t: "Basic care and life support", text: "Consider Advance Care Directives and the patient's end of life choices." },
      { t: "Start compressions at 110 a minute", text: "About 5 cm or a third of the chest depth, full recoil, minimal interruptions." },
      { t: "Confirm the arrest and request clinical support" },
      { t: "Apply the AED", text: "Stop CPR during analysis, as the AED directs." }
    ] },
    { title: "The AED", tone: "warn", items: [
      "Shock advised: if the scene is safe, deliver the shock",
      "After a shock, or no shock advised: immediately recommence CPR, 30:2",
      "Keep following the AED's instructions",
      "Swap compressors to keep compressions good, ideally every 2 minutes while the AED is analysing"
    ] },
    { scope: "ao", title: "Ventilation and the airway", items: [
      "Ventilate with the BVM, 30:2. BVM breaths need a short pause in compressions",
      "When possible, insert a supraglottic airway (the i-gel, CPPRO-020)",
      "Once the i-gel is in, there is no need to pause compressions to ventilate. The ratio stays 30:2",
      "Compressions are not interrupted for airway care"
    ] },
    { scope: "ar", title: "Ventilation and the airway", items: [
      "Immediately recommence CPR, 30:2, after each analysis (CPP-028-AR)",
      "BVM breaths need a short pause in compressions",
      "The i-gel (CPPRO-020): ARs use it in cardiac arrest (lead instructor, 29 Nov 2026: an AR course skill; CPPRO-020 lists ARs). CPP-028-AR itself does not mention an SGA",
      "Compressions are not interrupted for airway care"
    ] },
    { title: "Lead the team", items: [
      "When resources allow, establish an OHCA team leader and use the SAAS Cardiac Arrest Aide-Memoire (CTL-021)",
      "Plan and say out loud what happens next: actions happen at the same time, not one after another",
      "Bystanders can do compressions, fetch kit and look after the family, under your direction (DSY)"
    ] },
    { title: "After 10 minutes, or a change", tone: "warn", check: { q: "You have been resuscitating for 12 minutes with no signs of life. What now?", a: "Consult the EOC Clinician (resuscitation more than 10 minutes). To stop, you must consult the EOC Clinician." }, items: [
      "Resuscitation more than 10 minutes: consult the EOC Clinician",
      "To cease resuscitation: consult the EOC Clinician for advice",
      "Suspected hypothermia: follow the hypothermia (severe and unresponsive) protocol"
    ] },
    { scope: "ao", title: "Return of signs of life", tone: "good", items: [
      "Basic care",
      "Use the reverse (post-ROSC) side of the Cardiac Arrest Aide-Memoire (CTL-021)",
      "Consult the EOC Clinician",
      "Transport and notify the receiving facility",
      "If the arrest re-occurs, start the protocol again"
    ] },
    { scope: "ar", title: "Return of signs of life", tone: "good", items: [
      "Basic care",
      "Consult the EOC Clinician",
      "If the arrest re-occurs, start the protocol again",
      "The post-ROSC side of the Aide-Memoire (CTL-021) is available to ARs too: ventilate at 10 to 12 breaths a minute if needed, to a visible chest rise; prepare for transport; observations"
    ] },
    { title: "Team positions (CTL-024 Kit Dump)", tiles: true, steps: [
      { t: "Airway", text: "At the head, with the blue (airway) kit and suction." },
      { t: "CPR 1", text: "One side of the chest, near the monitor/AED and the oxygen." },
      { t: "CPR 2", text: "The other side: swaps with CPR 1 at each analysis." },
      { t: "Drugs", text: "Red kit and IO kit sit here, ready for paramedic support (DSY reading of CTL-024)." },
      { t: "Team leader", text: "At the feet, seeing everything, with the aide-memoire." }
    ] }
  ],

  tool: {
    check: { q: "The AED has just delivered a shock. What next?", a: "Immediately recommence CPR, 30:2, and keep following the AED's instructions." },
    title: "Cardiac arrest checker",
    intro: "Answer the questions about where you are in the resuscitation to see the next steps in CPP-002-AO.",
    fields: [
      { id: "sol", type: "choice", label: "Signs of life?", options: [
        { value: "none", label: "None: unresponsive, breathing absent or abnormal" },
        { value: "back", label: "Signs of life have returned" } ] },
      { id: "aed", type: "choice", label: "AED", options: [
        { value: "notyet", label: "Not on yet" },
        { value: "shock", label: "Shock advised" },
        { value: "noshock", label: "No shock advised, or shock delivered" } ] },
      { id: "mins", type: "number", label: "Minutes of resuscitation so far", step: "1", placeholder: "e.g. 6" },
      { id: "acd", type: "yesno", label: "Is there an Advance Care Directive or a known end of life choice?" },
      { id: "cold", type: "yesno", label: "Is hypothermia suspected?" },
      { id: "touch", type: "yesno", label: "Is anyone still touching the patient, or is the scene otherwise unsafe to shock?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", code = AR ? "CPP-028-AR" : "CPP-002-AO";
      var why = [], acts = [], alerts = [], tone = "warn", head;
      if (v.acd) alerts.push("Consider the Advance Care Directive and the patient's end of life choices (" + code + "). Tell the EOC Clinician.");
      if (v.cold) alerts.push("Hypothermia suspected: follow the " + (AR ? "CPP-032-AR" : "CPP-019-AO") + " Hypothermia (Severe and Unresponsive) protocol.");
      if (v.sol === "back") {
        why.push("Return of signs of life");
        acts.push("Basic care");
        if (!AR) acts.push("Use the reverse (post-ROSC) side of the Cardiac Arrest Aide-Memoire (CTL-021)");
        acts.push("Consult the EOC Clinician");
        if (!AR) acts.push("Transport and notify the receiving facility");
        acts.push("If cardiac arrest re-occurs, recommence the protocol");
        return { tone: "good", headline: "Signs of life: basic care and the consult", why: why, alerts: alerts, actions: acts };
      }
      why.push("No signs of life: unresponsive, breathing absent or abnormal");
      if (v.aed === "notyet") {
        head = "Start CPR, request support, apply the AED";
        acts.push("Basic care and life support", "Start compressions at 110 a minute", "Confirm cardiac arrest and request clinical support", "Apply the AED; stop CPR during analysis as the AED directs");
      } else if (v.aed === "shock") {
        head = v.touch ? "Shock advised: make the scene safe first" : "Shock advised: deliver the shock if safe";
        acts.push(v.touch ? "Make the scene safe (everyone clear), then deliver the shock" : "If the scene is safe, deliver the shock", "Then immediately recommence CPR, 30:2");
      } else {
        head = "Straight back to CPR";
        acts.push("Immediately recommence CPR, 30:2", "Continue to follow the AED's instructions");
      }
      if (v.aed !== "notyet") {
        if (AR) acts.push("Ventilate with the BVM (a short pause in compressions); the i-gel when possible (CPPRO-020, an AR course skill)");
        else acts.push("Ventilate with the BVM (30:2); when possible insert a supraglottic airway (i-gel)");
        acts.push("Swap compressors at each analysis to keep compressions good");
        if (!AR) acts.push("When resources allow, establish an OHCA team leader and use the Cardiac Arrest Aide-Memoire (CTL-021)");
      }
      var m = +v.mins;
      if (m > 10) { why.push(m + " minutes: resuscitation more than 10 minutes"); acts.push("Consult the EOC Clinician"); tone = "no"; head = "More than 10 minutes: consult the EOC Clinician"; }
      else if (m >= 0 && v.mins !== "" && v.mins !== undefined) why.push(m + " minutes so far: consult the EOC Clinician once it is more than 10 minutes");
      return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts, note: "To cease resuscitation, consult the EOC Clinician for advice (" + code + ")." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Just arrived", text: "A bystander is doing CPR. No AED on yet. 2 minutes in.", values: { sol: "none", aed: "notyet", mins: 2, acd: false, cold: false } },
      { title: "Shock advised", text: "The AED advises a shock. Everyone is clear.", values: { sol: "none", aed: "shock", mins: 5, acd: false, cold: false, touch: false } },
      { title: "Someone's touching", text: "Shock advised, but a bystander still has a hand on the patient's arm.", values: { sol: "none", aed: "shock", mins: 7, acd: false, cold: false, touch: true } },
      { title: "12 minutes, no shock", text: "Every analysis says no shock advised. 12 minutes in.", values: { sol: "none", aed: "noshock", mins: 12, acd: false, cold: false } },
      { title: "He's moving", text: "After the second shock he coughs, moves and starts breathing.", values: { sol: "back", aed: "noshock", mins: 9, acd: false, cold: false } },
      { title: "Pulled from the sea", text: "Found in cold water, no signs of life.", values: { sol: "none", aed: "notyet", mins: 1, acd: false, cold: true } },
      { title: "A directive", text: "The family hands you an Advance Care Directive. 4 minutes in.", values: { sol: "none", aed: "noshock", mins: 4, acd: true, cold: false } }
    ]
  },

  referenceTitle: "The airway, the aide-memoire and the team",
  reference: [
    { title: "i-gel supraglottic airway (CPPRO-020)", items: [
      "During CPR, as per the cardiac arrest protocol. The patient must be unconscious with no gag reflex",
      "Size by estimated weight: 3 (yellow) 30 to 60 kg, 4 (green) 50 to 90 kg, 5 (orange) 90 kg or more",
      "Lubricate the back, sides and front of the cuff. Sniffing position (neutral if spinal injury is possible). Cuff opening towards the chin; glide along the hard palate until definite resistance",
      "Check: adequate rise and fall of the chest, no excessive leak. If you can't ventilate, take it out straight away",
      "No more than 2 attempts, then back to basic airway manoeuvres. Suction immediately available. Tape cheek to cheek; re-check after every move",
      "Keep the resuscitator attached, with high-flow oxygen, while the i-gel is in"
    ] },
    { title: "Cardiac Arrest Aide-Memoire, BLS side (CTL-021)", items: [
      "Team identified; 360 degree access; pads placed, follow the AED; note charge and check times",
      "High performance CPR; metronome on 110 bpm; airway managed effectively; bilateral air entry and adequate chest rise",
      "BVM reservoir bag inflating; adequate O2 cylinder reserves; adequate resourcing; family supported",
      "Transcribe all clinical details onto the PCR and submit the aide-memoire"
    ] },
    { title: "Post-ROSC, BLS side (CTL-021)", items: [
      "Record the time of ROSC and any re-arrest",
      "Ventilate at 10 to 12 breaths a minute (if appropriate) to a visible chest rise",
      "Prepare for transport; metronome off, QRS volume on",
      "Observations: time, BP, pulse, RR, SpO2, temp, GCS, BGL, pupils",
      "Check O2 cylinder reserves; re-assess and optimise the airway; secondary survey; family supported; patient details gathered"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CTL-021 Cardiac Arrest and Post-ROSC Aide Memoire (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Cardiac%20Arrest%20and%20Post-ROSC%20Aide%20Memoire.pdf" },
    { label: "CTL-024 Cardiac Arrest Kit Dump (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Cardiac%20Arrest%20Kit%20Dump.pdf" },
    { label: "CPPRO-020 i-gel Supraglottic Airway (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-020%20i-gel%20Supraglottic%20Airway.pdf" }
  ],

  quiz: [
    { q: "What are \"no signs of life\" in the protocol's words?", options: ["No pulse", "Unresponsiveness and absent or abnormal breathing", "Blue lips"], answer: 1,
      why: "CPR should be commenced if the patient has no signs of life: a combination of unresponsiveness and absent or abnormal breathing." },
    { q: "At what rate does the protocol say to start compressions?", options: ["80 a minute", "110 a minute", "140 a minute"], answer: 1,
      why: "Start cardiac compressions at 110 per minute. Good quality compressions are 100 to 120 a minute." },
    { q: "How deep are good quality adult compressions?", options: ["About 2 cm", "About 5 cm, or a third of the chest depth, with full recoil", "As deep as possible"], answer: 1,
      why: "Approximately 5 cm or 1/3 the chest depth, allowing full recoil of the chest, with minimal interruptions." },
    { q: "When should compressors swap?", options: ["Only when they are exhausted", "Ideally every 2 minutes, while the AED is analysing", "Every 30 compressions"], answer: 1,
      why: "Changing operators to maintain good quality compressions is recommended, ideally every 2 minutes while the AED is analysing." },
    { q: "The AED advises a shock. What must be true before you press it?", options: ["Oxygen is on", "The scene is safe", "The i-gel is in"], answer: 1,
      why: "Shock advised by AED: if the scene is safe, deliver the shock." },
    { q: "What happens straight after a shock?", options: ["Check for a pulse for 10 seconds", "Immediately recommence CPR", "Wait for the AED to re-analyse"], answer: 1,
      why: "After defibrillation, recommence CPR immediately." },
    { q: "What takes precedence over everything except CPR?", options: ["The airway", "Defibrillation of VF and VT without signs of life", "The history"], answer: 1,
      why: "In a cardiac arrest, defibrillation of VF and VT (without signs of life) takes precedence over all other procedures other than CPR." },
    { q: "What is the compression to ventilation ratio?", options: ["15:2", "30:2", "Continuous compressions only"], answer: 1,
      why: "The compression to ventilation ratio is 30:2." },
    { scope: "ao", q: "Once an i-gel is in, what changes?", options: ["The ratio becomes 15:2", "No need to pause compressions to ventilate; the ratio stays 30:2", "Stop compressions"], answer: 1,
      why: "Once an advanced airway device (supraglottic airway) is inserted there is no need to pause compressions to ventilate. It does not alter the 30:2 ratio." },
    { q: "Which i-gel size suits a 70 kg adult?", options: ["Size 3 (yellow)", "Size 4 (green)", "Size 5 (orange)"], answer: 1,
      why: "CPPRO-020: size 4 (green) 50 to 90 kg." },
    { q: "How many i-gel insertion attempts may be made?", options: ["One", "Two, then back to basic airway manoeuvres", "As many as needed"], answer: 1,
      why: "CPPRO-020: a maximum of 2 insertions may be attempted. If it can't be inserted, revert to manual airway manoeuvres and devices such as an OPA." },
    { q: "Resuscitation has gone on for more than 10 minutes. What does the protocol say?", options: ["Stop", "Consult the EOC Clinician", "Keep going without telling anyone"], answer: 1,
      why: "Resuscitation more than 10 minutes: consult the EOC Clinician." },
    { q: "Who decides that resuscitation stops?", options: ["The crew", "Consult the EOC Clinician for advice", "The family"], answer: 1,
      why: "To cease resuscitation, consult with the EOC Clinician for advice." },
    { scope: "ao", q: "Signs of life return. What does CPP-002-AO list?", options: ["Stop everything and wait", "Basic care, the post-ROSC side of the aide-memoire, consult the EOC Clinician, transport and notify", "Give a second shock"], answer: 1,
      why: "Return of signs of life: basic care, use the reverse side of the SAAS Cardiac Arrest Aide-Memoire, consult the EOC Clinician, transport and notify the receiving facility. If arrest re-occurs, recommence the protocol." },
    { scope: "ar", q: "Signs of life return. What does CPP-028-AR list?", options: ["Basic care and consult the EOC Clinician; if arrest re-occurs, recommence the protocol", "Transport straight away without a call", "Give a second shock"], answer: 0,
      why: "CPP-028-AR: return of signs of life noted: basic care, consult the EOC Clinician. If cardiac arrest re-occurs, recommence protocol." },
    { scope: "ar", q: "Can an AR crew use the i-gel in cardiac arrest?", options: ["No, OPA only", "Yes: an AR course skill, and CPPRO-020 lists ARs", "Only on EOC Clinician advice"], answer: 1,
      why: "Lead instructor (29 Nov 2026): ARs use the i-gel in cardiac arrest. CPPRO-020 i-gel Supraglottic Airway lists Ambulance Responders in its application. CPP-028-AR itself does not mention an SGA." },
    { q: "What does the protocol ask you to consider at the start?", options: ["The patient's age", "Advance Care Directives and the patient's end of life choices", "The weather"], answer: 1,
      why: "Basic care and life support; consider Advance Care Directives and the patient's end of life choices." },
    { q: "Who should lead, when resources allow?", options: ["Whoever arrives first", "An identified OHCA team leader, using the SAAS Cardiac Arrest Aide-Memoire", "The bystander"], answer: 1,
      why: "When resources allow: establish an OHCA team leader and use the SAAS Cardiac Arrest Aide-Memoire. Effective teamwork needs a clearly identified clinical lead." }
  ],

  practical: {
    title: "Practical: two-minute cycles",
    intro: "Optional. Do this in a group of three, at the station, on a manikin with an AED trainer. The lead instructor can swap in a different activity.",
    equipment: ["A CPR manikin", "An AED trainer", "A BVM and a training i-gel (size 4) with lubricant", "A metronome app set to 110", "The aide-memoire (CTL-021)"],
    steps: [
      { t: "Take over", text: "A 'bystander' is doing compressions. Take over without a long pause, and say the plan out loud." },
      { t: "The AED", text: "Pads on, hands off for analysis, everyone clear for the shock, straight back on the chest." },
      { t: "Swap", text: "Swap compressors at every analysis. Count the hands-off time." },
      { t: "The airway", text: "BVM at 30:2, then the i-gel when possible: size, lubricate, insert, check chest rise, tape." },
      { t: "Lead", text: "The team leader works through the BLS side of the aide-memoire and makes the 10-minute call to the EOC Clinician." }
    ],
    good: ["CPR started within seconds of taking over", "Hands off only for analysis and the shock", "Swaps at each analysis", "The 10-minute consult made with the times"],
    note: "Suggested activities written for training. Never do compressions or insert an airway on a person. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Cardiac Arrest, Start With The End In Mind; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Cardiac Arrest, Start With The End In Mind; Roadside to Resus\" episode (May 2024, about 57 minutes) follows the cardiac arrest from the roadside to the resus room. Optional listening. It reflects UK practice, so where it differs from CPP-002-AO, follow the protocol.",
    link: "https://theresusroom.libsyn.com/cardiac-arrest-start-with-the-end-in-mind-roadside-to-resus",
    linkLabel: "Open the Resus Room cardiac arrest episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Excellence in Defibrillation (April 2026)", href: "https://theresusroom.libsyn.com/excellence-in-defibrillation-roadside-to-resus" },
    { label: "The Resus Room: Excellence in Facemask Ventilation (June 2026)", href: "https://theresusroom.libsyn.com/excellence-in-facemask-ventilation-roadside-to-resus" }
  ],

  /* ---------- Ambulance Responder version (CPP-028-AR Cardiac Arrest (Adult) - AR v2.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [["CPP-002-AO", "CPP-028-AR"], ["CPP-019-AO", "CPP-032-AR"]],
    subtitle: "Ambulance Responder microlearning",
    headline: "Compressions, the AED, the airway, the team, and the ten-minute consult",
    lead: "An adult in cardiac arrest needs good compressions and early defibrillation more than anything else. This version covers the Ambulance Responder protocol: no signs of life, CPR at 110 a minute and 30:2, the AED, the BVM and the i-gel, working as a team, the consult after 10 minutes, return of signs of life, and stopping.",
    protocol: { code: "CPP-028-AR", name: "Cardiac Arrest (Adult) - AR", version: "v2.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CTL-021, CTL-024, CPPRO-020", name: "Aide Memoire, Kit Dump, i-gel Supraglottic Airway", version: "V2.0, current, v1.1 (28 April 2020)" }] },
    relatedCodes: ["CPP-002-AO"],
    footerNotes: ["CPP-028-AR v2.0 dates from January 2019 and shows no review date. The i-gel is used by ARs as an AR course skill (lead instructor, 29 Nov 2026; CPPRO-020 lists ARs).",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    session: {
      intro: "For a team-led session with Ambulance Responders. Allow about 25 minutes. Everyone works through the page on their own device, then discusses together.",
      steps: [
        { t: "Watch the intro video", time: "3 min", text: "It follows the AO protocol. Read the box under it for what changes for an AR, then read the key points together." },
        { t: "The team", time: "5 min", text: "Look at the kit dump positions. Who would stand where in your crew, with a bystander helping?" },
        { t: "Work the scenarios", time: "7 min", text: "Open the cardiac arrest checker. Decide the answer as a group before pressing the button." },
        { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
        { t: "Optional practical", time: "5 min", text: "On a manikin: two-minute cycles with the AED trainer, swapping compressors at each analysis." }
      ]
    },
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-002-AO). CPR, the AED, the 30:2 ratio, the 10-minute consult and the consult to stop are the same for ARs (CPP-028-AR). ARs use the i-gel too (an AR course skill). When signs of life return, the AR protocol is basic care and the EOC Clinician consult." }
  }
};

window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  check: { q: "The AED has just delivered a shock. What next?", a: "Immediately recommence CPR, 30:2, and keep following the AED's instructions (CPP-028-AR)." },
  intro: "Answer the questions about where you are in the resuscitation to see the next steps in CPP-028-AR."
});
