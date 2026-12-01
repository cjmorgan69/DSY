/* Newborn Care and Resuscitation - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the
   layout lives in ../shared/module.js. Sources: SAAS CPP-012-AO Newborn Care and Resuscitation - AO v8.0 (22 January
   2025) and CPP-035-AR v3.0 (22 January 2025), both exported 31.08.2026; CTL-061 APGAR Assessment; CTL-128 Obstetric
   Aide-memoire (newborn care and targeted pre-ductal SpO2 table); CPPRO-020 i-gel (size 1, 2 to 5 kg). Built 2 Dec 2026,
   AO and AR from the start. CPP-035-AR's hypoglycaemia line reads "consult the EOC Clinician to discuss treatment if
   the BGL is >= 2.5 mmol/L", which looks like a typo for <= (it also says a normal BGL is > 2.5): flagged for the owner.
   Nothing clinical here goes beyond those documents; points marked DSY are training notes for the owner's review. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Newborn care and resuscitation",
  subtitle: "Ambulance Officer microlearning",
  headline: "Warm, dry, and breathing within 30 seconds: routine care, ventilation that works, and the heart rate",
  lead: "Most newborns breathe on their own and need only warmth and watching. A few need help, and the help that matters most is breathing for them. This module covers the AO protocol: routine care, APGAR, the cord, temperature, the first 30 seconds, ventilation and MRSOPA, the heart rate, newborn CPR, and transport.",
  minutes: 25,

  protocol: {
    code: "CPP-012-AO", name: "Newborn Care and Resuscitation - AO", version: "8.0 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CTL-061, CTL-128", name: "APGAR Assessment, Obstetric Aide-memoire (newborn side)", version: "current, v1.0" }]
  },
  relatedCodes: ["CPP-012-AO", "CPP-059-AO"],
  footerNotes: ["CPP-012-AO v8.0 (January 2025) shows no review date. Check the SAAS Clinical app for any newer version.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 30 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "3 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The kit", time: "5 min", text: "Find the newborn BVM and masks, the beanie, the NeoHelp suit and TransWarmer (if carried), and the cord clamps." },
      { t: "Work the scenarios", time: "7 min", text: "Open the newborn checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "8 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "7 min", text: "On a newborn manikin: 40 to 60 breaths a minute with chest rise, then MRSOPA." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Newborn care: what AOs need to know" },

  intro: [
    "Newborns should establish spontaneous, effective breathing within 30 seconds; otherwise intervention is required. If the newborn is vigorous (breathing effectively or crying), routine care is advised (CPP-012-AO).",
    "Effective ventilation, with a focus on chest movement, is the single most important intervention.",
    "Seek help early: these cases are infrequent. The MedSTAR paediatric retrieval consultant is available 24/7 through the EOC Clinician."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { scope: "ao", title: "Breathing or crying: routine care", tone: "good", steps: [
      { t: "Document the time of birth" },
      { t: "Dry and keep warm; remove wet blankets", text: "Under 28 weeks: don't dry the skin, straight into the NeoHelp suit." },
      { t: "APGAR at 1 and 5 minutes", text: "Appearance, Pulse, Grimace, Activity, Respiration (CTL-061)." },
      { t: "Cord", text: "No concerns: delay cutting more than 1 minute; clamp at 10, 15 and 20 cm; leave 2 clamps on the newborn's side." },
      { t: "Temperature (axilla) every 15 minutes", text: "Warm room, warm blankets, skin-to-skin, a beanie. NeoHelp if under 37 weeks or under 2500 g; TransWarmer for any newborn 36.4 or below (lined)." }
    ] },
    { scope: "ar", title: "Breathing or crying: routine care", tone: "good", steps: [
      { t: "Document the time of birth" },
      { t: "Dry and keep warm; remove wet blankets", text: "Under 28 weeks: don't dry the skin." },
      { t: "APGAR at 1 and 5 minutes", text: "Appearance, Pulse, Grimace, Activity, Respiration (CTL-061)." },
      { t: "Cord", text: "No concerns: delay cutting more than 1 minute; clamp at 10, 15 and 20 cm; leave 2 clamps on the newborn's side." },
      { t: "Temperature (axilla) every 15 minutes", text: "Warm room, warm blankets, skin-to-skin, a beanie. Consult the EOC Clinician about the NeoHelp suit and TransWarmer." }
    ] },
    { title: "Not breathing or crying: the first 30 seconds", tone: "warn", check: { q: "The baby is white, floppy and not breathing after 10 seconds of drying and rubbing. Keep stimulating for the full 30 seconds?", a: "No. If apnoeic, white and floppy after 10 seconds of stimulation, don't continue for the full 30 seconds: start ventilation." }, items: [
      "Document the time of birth; stimulate and keep warm; open the airway: up to 30 seconds",
      "Apnoeic, white and floppy after 10 seconds of stimulation: stop stimulating and start ventilating",
      "Still not breathing effectively or crying: NeoHelp suit and TransWarmer (lined)",
      "Ventilate for 30 seconds: on the back, head neutral or slightly extended (a towel under the shoulders may help), 40 to 60 a minute, room air, watch the chest rise"
    ] },
    { scope: "ao", title: "Chest not rising? MRSOPA", tiles: true, steps: [
      { t: "M: Mask", text: "Adjust size and fit; check the seal." },
      { t: "R: Reposition", text: "Head neutral or slightly extended." },
      { t: "S: Suction", text: "Mouth then nose, only if the airway is compromised." },
      { t: "O: Open mouth", text: "Lift the jaw forward." },
      { t: "P: Pressure", text: "No chest rise: lock the blow-off valve, max 3 breaths, then release." },
      { t: "A: Airway", text: "Early i-gel if still ineffective (size 1, 2 to 5 kg)." }
    ] },
    { scope: "ar", title: "Chest not rising?", tiles: true, steps: [
      { t: "Mask", text: "Check placement and the seal." },
      { t: "Head", text: "Neutral or slightly extended." },
      { t: "Mouth", text: "Make sure it's open." },
      { t: "Suction", text: "Only if the airway is compromised." },
      { t: "Consult", text: "Still ineffective: keep ventilating and consult the EOC Clinician." }
    ] },
    { title: "The heart rate decides", check: { q: "Heart rate 80, still not breathing well after the corrective steps. What now?", a: "HR 60 to 100: IPPV 40 to 60 a minute with 100% oxygen at 10 L/min." }, items: [
      "Feel the base of the umbilical cord, listen with a stethoscope, or ECG (if 28 weeks or more)",
      "HR above 100 and/or persistent cyanosis: oxygen 10 L/min via mask and tubing near the nose and mouth",
      "HR 60 to 100: IPPV 40 to 60 a minute with 100% oxygen at 10 L/min",
      "HR below 60: CPR 3:1 (compressions to ventilation), two thumbs with hands encircling the chest, lower third of the sternum, pause for breaths, 100% oxygen at 10 L/min",
      "Air only for the first 60 seconds of ventilation; after that, add 100% oxygen at 10 L/min"
    ] },
    { scope: "ao", title: "Watch the trend, and transport", items: [
      "A rising or falling heart rate is the best sign of improvement or deterioration",
      "SpO2 on the right hand (pre-ductal) when resources allow; it typically doesn't reach 90% until about 5 minutes after birth",
      "BGL (heel) if indicated, e.g. after resuscitation or a temperature 36.4 or below: 2.5 or less, manage as per the hypoglycaemia protocol",
      "Unstable: the closest ED with early notification. Stable: an appropriate maternity facility; consult the EOC Clinician for long trips. Ambulance warmed to 25 degrees"
    ] },
    { scope: "ar", title: "Watch the trend, and transport", items: [
      "A rising or falling heart rate is the best sign of improvement or deterioration",
      "BGL if the newborn is preterm, hypothermic or needed resuscitation: consult the EOC Clinician about treatment (a normal BGL in the first 4 hours is above 2.5)",
      "Transport: consult the EOC Clinician. If transport is advised, the geographically closest ED, with early notification",
      "Ambulance warmed to 25 degrees where possible"
    ] }
  ],

  tool: {
    check: { q: "Born 1 minute ago, crying, pink centrally, moving all limbs. What care?", a: "Routine care: time of birth, dry and warm, skin-to-skin, a beanie, APGAR at 1 and 5 minutes, delayed cord clamping, temperature every 15 minutes." },
    title: "Newborn checker",
    intro: "Answer the questions about the baby to see the next steps in CPP-012-AO.",
    fields: [
      { id: "breathing", type: "choice", label: "Breathing effectively or crying?", options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No, and it's within the first 30 seconds" },
        { value: "floppy", label: "No: apnoeic, white and floppy after 10 seconds of stimulation" },
        { value: "vent", label: "No, we are ventilating" } ] },
      { id: "chest", type: "yesno", label: "If ventilating: is the chest rising?", optional: true },
      { id: "hr", type: "number", label: "Heart rate (if counted)", step: "1", placeholder: "e.g. 80" },
      { id: "secs", type: "number", label: "Seconds of ventilation so far", step: "1", placeholder: "e.g. 45" },
      { id: "temp", type: "number", label: "Temperature (axilla), if taken", step: "0.1", placeholder: "e.g. 36.6" }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", acts = [], why = [], alerts = [], tone = "warn", head;
      var t = parseFloat(v.temp);
      if (!isNaN(t) && t <= 36.4) alerts.push(AR ? "Hypothermic (36.4 or below): consult the EOC Clinician about the TransWarmer mattress (lined) and NeoHelp suit; BGL; warm the ambulance to 25 degrees." : "Hypothermic (36.4 or below): TransWarmer mattress (lined) is a clinical priority; check a BGL (2.5 or less: hypoglycaemia protocol).");
      if (v.breathing === "yes") {
        return { tone: "good", headline: "Routine care", why: ["Breathing effectively or crying"], alerts: alerts,
          actions: ["Document the time of birth; dry and keep warm; remove wet blankets", "APGAR at 1 and 5 minutes", "Cord: delay cutting more than 1 minute; clamp at 10, 15 and 20 cm", "Temperature (axilla) every 15 minutes; skin-to-skin; beanie"] };
      }
      if (v.breathing === "no") {
        return { tone: "warn", headline: "Stimulate, warm, open the airway: up to 30 seconds", why: ["Not breathing effectively or crying"], alerts: alerts,
          actions: ["Document the time of birth", "Stimulate and keep warm; open the airway", "If apnoeic, white and floppy after 10 seconds: stop stimulating and ventilate", "Still not breathing at 30 seconds: ventilate for 30 seconds, 40 to 60 a minute, room air"] };
      }
      if (v.breathing === "floppy") {
        return { tone: "no", headline: "Ventilate now", why: ["Apnoeic, white and floppy after 10 seconds of stimulation"], alerts: alerts,
          actions: ["Don't continue stimulation for the full 30 seconds", "On the back, head neutral or slightly extended; 40 to 60 breaths a minute, room air; watch the chest rise", AR ? "Consult the EOC Clinician about the NeoHelp suit and TransWarmer" : "NeoHelp suit and TransWarmer (lined)" + (AR ? "" : "; consider an i-gel early (size 1)")] };
      }
      why.push("Ventilating");
      if (v.chest === false) {
        head = "Fix the breaths first";
        acts.push(AR ? "Check mask placement and seal, head position; make sure the mouth is open; suction only if the airway is compromised" : "MRSOPA: Mask, Reposition, Suction (only if compromised), Open mouth, Pressure (lock the valve, max 3 breaths), Airway (early i-gel, size 1)");
        if (AR) acts.push("Still ineffective: keep ventilating and consult the EOC Clinician");
        return { tone: "no", headline: head, why: why.concat(["The chest isn't rising"]), alerts: alerts, actions: acts };
      }
      var s = +v.secs;
      if (v.secs !== "" && v.secs !== undefined && s >= 60) acts.push("Ventilation past 60 seconds: add 100% oxygen at 10 L/min");
      else acts.push("Room air for the first 60 seconds of ventilation");
      var hr = +v.hr;
      if (v.hr === "" || v.hr === undefined || isNaN(hr) || hr <= 0) {
        head = "Keep ventilating, and count the heart rate";
        acts.unshift("Count the heart rate: the base of the umbilical cord, a stethoscope, or ECG (28 weeks or more)");
        if (AR) acts.push("Consult the EOC Clinician");
      } else if (hr < 60) {
        tone = "no"; head = "HR below 60: CPR 3:1";
        why.push("Heart rate " + hr);
        acts.length = 0;
        acts.push("Commence CPR: 3 compressions to 1 ventilation, about 100 a minute", "Two thumbs on the lower third of the sternum, hands encircling the chest; full recoil", "Pause for the ventilations; 100% oxygen at 10 L/min", "Request early clinical support; continue treatment; urgent transport");
      } else if (hr <= 100) {
        head = "HR 60 to 100: IPPV with oxygen";
        why.push("Heart rate " + hr);
        acts.length = 0;
        acts.push("IPPV 40 to 60 a minute", "100% oxygen at 10 L/min", AR ? "Consult the EOC Clinician" : "SpO2 on the right hand (pre-ductal)", "Reassess: is the heart rate rising?");
      } else {
        tone = "good"; head = "HR above 100: support, and watch";
        why.push("Heart rate " + hr);
        acts.push("If breathing is still ineffective, keep ventilating", "Persistent cyanosis: oxygen 10 L/min via mask and tubing near the nose and mouth", "Breathing effectively or crying, and pulse 100 or more: routine care");
      }
      return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts, note: "Effective ventilation, with a focus on chest movement, is the single most important intervention (" + (AR ? "CPP-035-AR" : "CPP-012-AO") + ")." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "A good cry", text: "Crying straight away, pink centrally.", values: { breathing: "yes" } },
      { title: "Quiet at 10 seconds", text: "Floppy, white and not breathing after 10 seconds of rubbing.", values: { breathing: "floppy" } },
      { title: "No chest rise", text: "You're ventilating, but the chest isn't moving.", values: { breathing: "vent", chest: false, secs: 20 } },
      { title: "HR 80", text: "Chest rising, 70 seconds of ventilation, heart rate 80.", values: { breathing: "vent", chest: true, hr: 80, secs: 70 } },
      { title: "HR 50", text: "Chest rising, 90 seconds of ventilation, heart rate 50.", values: { breathing: "vent", chest: true, hr: 50, secs: 90 } },
      { title: "Cold baby", text: "Crying, but the axillary temperature is 36.1.", values: { breathing: "yes", temp: 36.1 } }
    ]
  },

  referenceTitle: "APGAR, SpO2 targets and the warming kit",
  reference: [
    { title: "APGAR (CTL-061): score at 1 and 5 minutes", table: { head: ["", "0", "1", "2"], rows: [
      ["Appearance", "Blue, pale", "Blue extremities", "Pink"],
      ["Pulse", "Absent", "Below 100", "100 or more"],
      ["Grimace", "No response", "Grimaces", "Crying, good response"],
      ["Activity", "Limp", "Some flexion", "Active motion"],
      ["Respirations", "Absent", "Slow, irregular", "Strong cry"]
    ] } },
    { scope: "ao", title: "Targeted pre-ductal SpO2 after birth (CTL-128)", items: [
      "1 minute: 60 to 70%. 2 minutes: 65 to 85%. 3 minutes: 70 to 90%",
      "4 minutes: 75 to 90%. 5 minutes: 80 to 90%. 10 minutes: 85 to 95%",
      "On the right hand. Don't let SpO2 interrupt effective ventilation (CPP-012-AO)"
    ] },
    { title: "Warming (CPP-012-AO)", items: [
      "Aim for 36.5 to 37.5 degrees; temperature every 15 minutes, digital thermometer in the armpit only",
      "Passive warming for every newborn: blankets, a warm room, skin-to-skin, a beanie",
      "NeoHelp suit: under 37 weeks, low birth weight, or needing resuscitation",
      "TransWarmer mattress: with the NeoHelp suit for any hypothermic, preterm, low birth weight or resuscitated newborn; always lined; remove above 37.5"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CTL-061 APGAR Assessment (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/APGAR%20Assessment.pdf" },
    { label: "CTL-119 Neonatal Resus Flowchart (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Neonatal%20Resus%20Flowchart.pdf" }
  ],

  quiz: [
    { q: "Within how long should a newborn establish effective breathing?", options: ["5 minutes", "30 seconds", "2 minutes"], answer: 1,
      why: "Newborns should establish spontaneous effective respirations within 30 seconds, otherwise intervention is required." },
    { q: "What is the single most important intervention for a compromised newborn?", options: ["Chest compressions", "Effective ventilation, with a focus on chest movement", "Oxygen by mask"], answer: 1,
      why: "Effective ventilation, and therefore oxygenation, with a focus on chest movement is the single most important intervention." },
    { q: "When is the APGAR scored?", options: ["At birth only", "At 1 and 5 minutes", "Every 15 minutes"], answer: 1,
      why: "Assess and document the newborn's APGAR score at 1 and 5 minutes (CPP-012-AO, CTL-061)." },
    { q: "Apnoeic, white and floppy after 10 seconds of stimulation. What then?", options: ["Keep stimulating for 30 seconds", "Stop stimulating and start ventilation", "Wrap and wait"], answer: 1,
      why: "If apnoeic, white, floppy after 10 seconds stimulation: do not continue stimulations for the full 30 seconds; IPPV." },
    { q: "What rate do you ventilate a newborn?", options: ["12 to 20 a minute", "40 to 60 a minute", "100 a minute"], answer: 1,
      why: "Ventilate for 30 seconds: 40 - 60 per min, careful attention to chest rise and fall, use room air." },
    { q: "Air or oxygen for the first ventilations?", options: ["100% oxygen from the start", "Room air for the first 60 seconds, then add 100% oxygen at 10 L/min if still needed", "Oxygen only if blue"], answer: 1,
      why: "Ventilations should be performed using air only for the first 60 seconds. After 60 seconds, if still required, add 100% oxygen at 10 L/min." },
    { scope: "ao", q: "What does the P in MRSOPA mean?", options: ["Pulse check", "Pressure: lock the blow-off valve for max 3 breaths if no chest rise", "Position the mother"], answer: 1,
      why: "Pressure increased if no chest rise: lock BVM blow off valve, max 3 breaths, then release lock." },
    { scope: "ao", q: "Which i-gel suits a newborn?", options: ["Size 1 (2 to 5 kg)", "Size 2", "No i-gel in newborns"], answer: 0,
      why: "Early i-gel if ventilations are still ineffective (suitable for newborn weight 2 kg - 5 kg): size 1." },
    { scope: "ar", q: "The chest still isn't rising after you've checked the mask, head and mouth. What does CPP-035-AR say?", options: ["Stop and wait", "Continue ventilation attempts and consult the EOC Clinician", "Give compressions"], answer: 1,
      why: "Breathing still ineffective, no cry or persistent cyanosis: continue ventilation attempts if ineffective breathing; consult EOC Clinician." },
    { q: "Where can you feel a newborn's heart rate?", options: ["The radial pulse", "The base of the umbilical cord (or a stethoscope)", "The neck"], answer: 1,
      why: "Assess newborn heart rate by feeling pulsations at the base of the umbilical cord, auscultating with a stethoscope, or ECG (if 28 weeks or more)." },
    { q: "Heart rate 80 and not breathing well. What does the protocol say?", options: ["CPR 3:1", "IPPV 40 to 60 a minute with 100% oxygen at 10 L/min", "Routine care"], answer: 1,
      why: "HR 60 - 100: IPPV 40 - 60 per min, 100% oxygen (10 L/min)." },
    { q: "When do you start newborn CPR?", options: ["HR below 100", "HR below 60", "No breathing at 30 seconds"], answer: 1,
      why: "HR < 60: commence CPR, 3:1 (compressions to ventilation)." },
    { q: "What is the newborn CPR ratio and technique?", options: ["30:2, two fingers", "3:1, two thumbs with hands encircling the chest, lower third of the sternum", "15:2, one hand"], answer: 1,
      why: "3:1 (compressions to ventilation), 2 thumbs, hands encircling chest, lower third sternum; pause for ventilations; 100% oxygen." },
    { q: "How is a newborn's temperature taken, and how often?", options: ["In the ear, once", "Digital thermometer in the armpit, every 15 minutes", "On the forehead, every hour"], answer: 1,
      why: "Newborn temperatures must be recorded every 15 minutes and can only be taken with a digital thermometer placed under the armpit (per axilla)." },
    { scope: "ao", q: "When must the NeoHelp suit be used?", options: ["Every newborn", "Under 37 weeks, low birth weight, or needing resuscitation", "Only in winter"], answer: 1,
      why: "The NeoHelp suit must be used for all newborns < 37 weeks gestation, low birth weight, or requiring resuscitation." },
    { scope: "ar", q: "Who do you consult about the NeoHelp suit and TransWarmer?", options: ["Nobody: use them always", "The EOC Clinician", "The parents"], answer: 1,
      why: "CPP-035-AR: consult the EOC Clinician to discuss use of the NeoHelp suit and TransWarmer mattress." },
    { scope: "ao", q: "When does SpO2 typically reach 90% after birth?", options: ["Straight away", "About 5 minutes after birth", "After an hour"], answer: 1,
      why: "SpO2 typically will not reach 90% until approximately 5 mins after birth." },
    { scope: "ao", q: "The newborn is unstable. Where to?", options: ["The booked maternity hospital, however far", "The geographically closest ED, with early notification", "Home"], answer: 1,
      why: "If unstable, transport to geographically closest Emergency Department with early notification." },
    { scope: "ar", q: "Where does an AR crew transport the newborn?", options: ["Always the booked hospital", "Consult the EOC Clinician; if transport is advised, the closest ED with early notification", "Wait for the paramedics"], answer: 1,
      why: "CPP-035-AR: consult with EOC Clinician for advice; if transport is advised it should be to the geographically closest Emergency Department with early notification." }
  ],

  practical: {
    title: "Practical: breaths that move the chest",
    intro: "Optional. In pairs, at the station, on a newborn manikin. The lead instructor can swap in a different activity.",
    equipment: ["A newborn manikin", "Newborn BVM with masks", "A towel for under the shoulders", "A beanie and warm towels", "A stopwatch"],
    steps: [
      { t: "Warm and stimulate", text: "Dry, remove the wet towel, beanie on, rub the back. Call the time." },
      { t: "Position", text: "On the back, head neutral, a folded towel under the shoulders." },
      { t: "Ventilate", text: "40 to 60 a minute (say 'breathe, two, three'), room air, watch the chest rise." },
      { t: "Fix it", text: "Your partner blocks the mask seal. Find the problem with MRSOPA (AO) or the mask, head and mouth checks (AR)." },
      { t: "Heart rate", text: "Feel the base of the cord on the manikin and say what you'll do for 120, 80 and 50." }
    ],
    good: ["Time of birth called", "Warm first", "40 to 60 a minute with chest rise", "Problem found and fixed", "Right action for each heart rate"],
    note: "Suggested activities written for training. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Newborn Life Support; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Newborn Life Support; Roadside to Resus\" episode (April 2021) covers the newborn who doesn't breathe, from the scene to hospital. Optional listening. It reflects UK practice, so where it differs from CPP-012-AO, follow the protocol.",
    link: "https://theresusroom.libsyn.com/newborn-life-support-roadside-to-resus",
    linkLabel: "Open the Resus Room newborn life support episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Maternal Emergencies; Roadside to Resus (March 2021)", href: "https://theresusroom.libsyn.com/maternal-emergencies-roadside-to-resus" }
  ],

  /* ---------- Ambulance Responder version (CPP-035-AR v3.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [["CPP-012-AO", "CPP-035-AR"], ["CPP-059-AO", "CPP-060-AR"]],
    subtitle: "Ambulance Responder microlearning",
    lead: "Most newborns breathe on their own and need only warmth and watching. A few need help, and the help that matters most is breathing for them. This version covers the Ambulance Responder protocol: routine care, APGAR, the cord, temperature, the first 30 seconds, ventilation, the heart rate, newborn CPR, and the EOC Clinician consult.",
    protocol: { code: "CPP-035-AR", name: "Newborn Care and Resuscitation - AR", version: "3.0 (22 January 2025)", exported: "31 August 2026",
      also: [{ code: "CTL-061", name: "APGAR Assessment", version: "current" }] },
    relatedCodes: ["CPP-012-AO", "CPP-059-AO"],
    footerNotes: ["CPP-035-AR v3.0 (January 2025). Its hypoglycaemia line says to consult if the BGL is '>= 2.5 mmol/L'; with 'a normal BGL is > 2.5' in the same paragraph, this is probably meant to be 2.5 or less. Consult the EOC Clinician about any BGL (lead instructor to confirm).",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-012-AO). The AR protocol (CPP-035-AR) is the same for routine care, the first 30 seconds, ventilation, the heart rate and CPR 3:1. ARs check the mask, head position and open mouth (no valve-locking or i-gel), consult the EOC Clinician when breathing is still ineffective, consult about the NeoHelp suit and TransWarmer, and transport on the EOC Clinician's advice." }
  }
};

window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  intro: "Answer the questions about the baby to see the next steps in CPP-035-AR."
});
