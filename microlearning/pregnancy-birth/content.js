/* Pregnancy and Birth - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the layout
   lives in ../shared/module.js. Sources: SAAS CPP-059-AO Pregnancy and Birth - AO v1.0 (22 January 2025) and CPP-060-AR
   Pregnancy and Birth - AR (exported 31.08.2026); CTL-128 Obstetric Aide-memoire v1.0 (22 January 2025; the reverse
   side from the owner's photo, as in /tools/obstetric/); CTL-065 Pregnancy RDR Chart; CPP-013-AO Pain Management (no
   opiates or ketamine in labour; ibuprofen can cause serious harm in pregnancy); CPP-012-AO / CPP-035-AR Newborn Care and
   Resuscitation for the newborn's first minutes. Built 1 Dec 2026, AO and AR from the start. Nothing clinical here goes
   beyond those documents; points marked DSY are training notes for the owner's review. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Pregnancy and birth",
  subtitle: "Ambulance Officer microlearning",
  headline: "Hands off, ready: imminent birth, the second and third stages, and when it isn't normal",
  lead: "Most births need very little from the crew, except to be calm, warm and ready. This module covers the AO protocol: is birth imminent, setting up, the birth itself, the newborn's first minutes, the placenta, the warning signs (breech, cord prolapse, shoulder dystocia, bleeding), and transport.",
  minutes: 25,

  protocol: {
    code: "CPP-059-AO", name: "Pregnancy and Birth - AO", version: "1.0 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CTL-128, CTL-065", name: "Obstetric Aide-memoire, Pregnancy RDR Chart", version: "v1.0 (22 January 2025), current" }]
  },
  relatedCodes: ["CPP-059-AO"],
  footerNotes: ["CPP-059-AO v1.0 (January 2025) shows no review date. Check the SAAS Clinical app for any newer version.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 30 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "3 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The maternity kit", time: "5 min", text: "Open a maternity kit (or a training one). Find the clamps, the combines, the zip-lock bag and the beanie." },
      { t: "Work the scenarios", time: "7 min", text: "Open the birth checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "8 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "7 min", text: "On a birthing manikin, if you have one: guard the perineum, support the head, then the body." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Pregnancy and birth: what AOs need to know" },

  intro: [
    "Hands off: give the birthing parent the minimum intervention that is compatible with optimal safety, and encourage them to follow their own instincts and push accordingly (CPP-059-AO).",
    "A birthing parent-centred approach underpins all care. Create dignity and privacy, and gain voluntary consent before any physical assessment or intervention.",
    "Even after an uncomplicated birth, risks remain. Stay vigilant for postpartum haemorrhage, and keep the newborn warm."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "General principles", steps: [
      { t: "Basic care and life support" },
      { t: "Consult the EOC Clinician, and request on-scene clinical support", text: "For all imminent and non-imminent births, particularly with risk factors. The EOC Clinician can access the SA Health Perinatal Advice Line." },
      { t: "Use the CTL-128 Obstetric aide-memoire and the Pregnancy RDR chart", text: "The pregnancy RDR chart is used from 20 weeks gestation to 6 weeks postpartum (CTL-065)." },
      { scope: "ao", t: "Pain relief as per CPP-013-AO", text: "Do not give opiates or ketamine." },
      { scope: "ar", t: "Pain relief as per CPP-036-AR" },
      { t: "Visual perineal assessments, temperature management, prepare for newborn resuscitation" },
      { t: "Transport to the receiving facility, with notification" }
    ] },
    { title: "Is birth imminent? (CTL-128)", tiles: true, steps: [
      { t: "Crowning", text: "The fetal head is crowning." },
      { t: "Contractions", text: "Increasing in strength and frequency." },
      { t: "Urge to push", text: "Or an urge to open the bowels." },
      { t: "Bulging perineum", text: "And signs of transition." },
      { t: "Not imminent?", text: "Prioritise transport and notification. Imminent: remain on scene." }
    ] },
    { title: "The birth (second stage)", check: { q: "The head is born. The shoulders haven't come yet. What do you do?", a: "Note the time of the head, then wait for the next contraction. The shoulders should be born with it, or within 60 seconds." }, steps: [
      { t: "Their chosen position", text: "Encourage the birthing parent into the birth position they choose, where appropriate." },
      { t: "Perineal guarding", text: "A warm (or dry) combine on the perineum once crowning starts; replace it as needed to keep it warm." },
      { t: "As the head crowns", text: "Consider gentle pressure with the flat tips of at least two fingers on top of the head. Under 37 weeks: no pressure at any stage. Encourage panting." },
      { t: "Note the time of the head", text: "Then wait for the next contraction. Encourage active pushing." },
      { t: "Shoulders", text: "With the next contraction, or within 60 seconds." },
      { t: "Support the body", text: "Do not pull on the head or body. Note the time of birth." }
    ] },
    { title: "When it isn't normal", tone: "warn", items: [
      "The presenting part doesn't look like a head: suspect breech. All-fours position; CTL-128; follow advice via the EOC Clinician",
      "The cord is visible: suspect cord prolapse. Knee-chest position; CTL-128; transport in exaggerated Sims position",
      "Shoulders not born within 60 seconds of the head: suspect shoulder dystocia. CTL-128: declare it, request clinical support and MedSTAR Kids, consult, discourage pushing",
      "AOs must not perform shoulder dystocia manoeuvres unless directed by an EOC Clinician (CTL-128)",
      "Under 37 weeks, or known complications: consult, request clinical support and activate MedSTAR Kids, prepare for newborn resuscitation"
    ] },
    { scope: "ao", title: "After the birth (third stage)", tone: "good", items: [
      "Skin-to-skin (remove wet clothing); keep the birthing parent and newborn warm",
      "Newborn care as per CPP-012-AO: dry, warm, APGAR at 1 and 5 minutes",
      "Delay cord cutting more than 1 minute; clamp in 3 places (10, 15 and 20 cm from the newborn); cut between the 2 clamps furthest from the newborn",
      "Visual perineal assessment; reassess the birthing parent's observations",
      "Placenta: birthing parent effort and gravity only, usually within 60 minutes. Encourage them to void their bladder. Bag the placenta for the hospital",
      "More than 500 mL, a continual trickle, or abnormal obs: postpartum haemorrhage (CPP-053-AO)"
    ] },
    { scope: "ar", title: "After the birth (third stage)", tone: "good", items: [
      "Skin-to-skin (remove wet clothing); keep the birthing parent and newborn warm",
      "Newborn care as per CPP-035-AR: dry, warm, APGAR at 1 and 5 minutes",
      "Delay cord cutting more than 1 minute; clamp in 3 places (10, 15 and 20 cm from the newborn); cut between the 2 clamps furthest from the newborn",
      "Visual perineal assessment; reassess the birthing parent's observations",
      "Placenta: birthing parent effort and gravity only, usually within 60 minutes. Encourage them to void their bladder. Bag the placenta for the hospital",
      "Postpartum haemorrhage, or abnormal obs with no external bleeding: consult the EOC Clinician and request clinical support (CPP-060-AR)"
    ] },
    { scope: "ao", title: "Transport", items: [
      "From 28 weeks, or in labour: semi-recumbent or left lateral (more than 30 degrees), never flat on the back",
      "To the booked birthing hospital where possible (discuss with the EOC Clinician if it's a long way)",
      "Unstable patients in labour who need urgent medical help: the geographically closest emergency department",
      "Transport the birthing parent and newborn, warm, with the placenta and any blood-stained items. Early notification, always"
    ] },
    { scope: "ar", title: "Transport", items: [
      "From 28 weeks, or in labour: semi-recumbent or left lateral (more than 30 degrees), never flat on the back",
      "Consult the EOC Clinician for transport options (CPP-060-AR): the booked birthing hospital where possible",
      "Unstable patients in labour who need urgent medical help: the geographically closest emergency department",
      "Transport the birthing parent and newborn, warm, with the placenta and any blood-stained items. Early notification, always"
    ] }
  ],

  tool: {
    check: { q: "Contractions every 2 minutes, an urge to push and a bulging perineum. Imminent?", a: "Yes: those are signs of imminent birth (CTL-128). Remain on scene, set up the maternity kit and newborn resuscitation equipment, and consult the EOC Clinician." },
    title: "Birth checker",
    intro: "Answer the questions about what you see to see the next steps in CPP-059-AO and CTL-128.",
    fields: [
      { id: "weeks", type: "number", label: "Weeks of gestation", step: "1", placeholder: "e.g. 39" },
      { id: "signs", type: "yesno", label: "Signs of imminent birth? (crowning, stronger and more frequent contractions, urge to push, bulging perineum)" },
      { id: "part", type: "choice", label: "What can you see?", options: [
        { value: "none", label: "Nothing yet" },
        { value: "head", label: "A head" },
        { value: "notHead", label: "Something that doesn't look like a head" },
        { value: "cord", label: "The cord" } ] },
      { id: "shoulders", type: "yesno", label: "Head born, and the shoulders not born within 60 seconds?", optional: true },
      { id: "born", type: "yesno", label: "Is the baby born?", optional: true },
      { id: "bleed", type: "yesno", label: "After the birth: more than 500 mL, a continual trickle, or abnormal obs?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", code = AR ? "CPP-060-AR" : "CPP-059-AO";
      var why = [], acts = [], alerts = [], tone = "warn", head;
      var w = +v.weeks;
      if (v.weeks !== "" && v.weeks !== undefined && w > 0 && w < 37) alerts.push("Under 37 weeks: consult the EOC Clinician, request clinical support and activate MedSTAR Kids, prepare for newborn resuscitation. Do not put pressure on the fetal head at any stage.");
      if (v.part === "cord") {
        return { tone: "no", headline: "Suspect cord prolapse", why: ["The cord is visible"], alerts: alerts,
          actions: ["Immediately encourage the knee-chest position", "Refer to CTL-128 and follow advice via the EOC Clinician", "Request immediate clinical support including MedSTAR Kids; prepare for newborn resuscitation", "Extricate and urgently transport in exaggerated Sims position; early notification"] };
      }
      if (v.part === "notHead") {
        return { tone: "no", headline: "Suspect breech presentation", why: ["The presenting part doesn't look like a head"], alerts: alerts,
          actions: ["Immediately encourage the all-fours position", "Refer to CTL-128 and follow advice via the EOC Clinician", "Request urgent clinical support and notify MedSTAR Kids", "Birthing parent effort only; anticipate newborn resuscitation"] };
      }
      if (v.shoulders) {
        return { tone: "no", headline: "Suspect shoulder dystocia", why: ["Shoulders not born within 60 seconds of the head"], alerts: alerts,
          actions: ["Verbally declare 'suspected shoulder dystocia'; note the time of the head", "Request immediate clinical support and MedSTAR Kids; consult the EOC Clinician", "A timekeeper announces 30-second intervals; discourage active pushing; prepare for newborn resuscitation", "Do not perform manoeuvres unless directed by the EOC Clinician (CTL-128)"] };
      }
      if (v.born) {
        why.push("The baby is born");
        acts.push("Note the time of birth; skin-to-skin; keep both warm", "Newborn care (" + (AR ? "CPP-035-AR" : "CPP-012-AO") + "): dry, warm, APGAR at 1 and 5 minutes",
          "Delay cord cutting more than 1 minute; clamp in 3 places (10, 15, 20 cm), cut between the 2 furthest from the newborn",
          "Visual perineal assessment and the birthing parent's obs; placenta by their effort and gravity only");
        if (v.bleed) { alerts.push(AR ? "Possible postpartum haemorrhage: consult the EOC Clinician and request clinical support (CPP-060-AR)." : "Possible postpartum haemorrhage: refer to CPP-053-AO; consult the EOC Clinician and request clinical support."); tone = "no"; head = "Born: now watch for bleeding"; }
        else { tone = "good"; head = "Born: warm, skin-to-skin, wait for the placenta"; }
        acts.push("Transport to the receiving facility with notification" + (AR ? " (consult the EOC Clinician for transport options)" : ""));
        return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts };
      }
      if (v.signs || v.part === "head") {
        why.push(v.part === "head" ? "The head is visible: birth is imminent" : "Signs of imminent birth");
        head = "Imminent: stay, set up, be ready";
        acts.push("Remain on scene; consult the EOC Clinician and request clinical support", "Prepare the maternity kit and newborn resuscitation equipment close by; warm the room",
          "Their chosen position; warm combine on the perineum once crowning starts", "Note the time of the head; shoulders with the next contraction or within 60 seconds; don't pull");
      } else {
        why.push("No signs of imminent birth");
        head = "Not imminent: transport";
        acts.push("Prioritise transport and notification", "Semi-recumbent or left lateral (more than 30 degrees)", AR ? "Consult the EOC Clinician for transport options" : "To the booked birthing hospital where possible", "Keep watching for signs of imminent birth");
        tone = "good";
      }
      return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts, note: "Consult the EOC Clinician and request on-scene clinical support (" + code + ")." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Early labour", text: "39 weeks, contractions every 8 minutes, no urge to push.", values: { weeks: 39, signs: false, part: "none" } },
      { title: "Urge to push", text: "39 weeks, contractions every 2 minutes, bulging perineum.", values: { weeks: 39, signs: true, part: "none" } },
      { title: "Too early", text: "34 weeks, urge to push, the head is visible.", values: { weeks: 34, signs: true, part: "head" } },
      { title: "Not a head", text: "38 weeks, you can see buttocks.", values: { weeks: 38, signs: true, part: "notHead" } },
      { title: "The cord", text: "40 weeks, a loop of cord at the vaginal opening.", values: { weeks: 40, signs: true, part: "cord" } },
      { title: "60 seconds", text: "The head was born a minute ago; the shoulders haven't come.", values: { weeks: 40, signs: true, part: "head", shoulders: true } },
      { title: "Born, bleeding", text: "The baby is born; a steady trickle of blood continues.", values: { weeks: 39, signs: true, part: "head", born: true, bleed: true } }
    ]
  },

  referenceTitle: "The aide-memoire, the placenta and the RDR chart",
  reference: [
    { title: "Labour and imminent deliveries (CTL-128)", items: [
      "G and P, gestation, number of fetuses, orange book (antenatal record), antenatal care and where",
      "Complications in this or previous pregnancies; fetal wellbeing (recent movements, position, placental location)",
      "Contractions: timing and strength",
      "Time of fetal head delivery; time of birth"
    ] },
    { title: "Signs of placental delivery (CTL-128)", items: [
      "Urge to bear down or push",
      "A trickle or gush of blood that stops straight away",
      "Full sensation in the vagina",
      "The umbilical cord lengthens",
      "The placenta becomes visible at the vagina"
    ] },
    { title: "Pregnancy RDR chart (CTL-065)", items: [
      "For pregnancy from 20 weeks gestation to 6 weeks postpartum",
      "Use it instead of the adult chart: the ranges allow for the changes of pregnancy",
      "GCS, pupils and pain score as for the adult chart"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CTL-128 Obstetric Aide-memoire (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Obstetric%20Aide-memoire.pdf" },
    { label: "CTL-065 Pregnancy RDR Chart (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Pregnancy%20RDR%20Chart.pdf" },
    { label: "DSY obstetric emergencies companion (CTL-128 flowcharts)", href: "/tools/obstetric/" }
  ],

  quiz: [
    { q: "What does 'hands off' mean in this protocol?", options: ["Don't touch the patient", "The minimum intervention compatible with optimal safety; they follow their own instincts and push", "Wait for the paramedics"], answer: 1,
      why: "Clinicians should provide the birthing parent with the minimum level of birth intervention that is compatible with optimal safety, and encourage them to follow their own bodily instincts and push accordingly." },
    { q: "When is on-scene clinical support requested?", options: ["Only if there are complications", "For all imminent and non-imminent deliveries, particularly with risk factors", "Never"], answer: 1,
      why: "On scene clinical support should be requested for all imminent and non-imminent deliveries, particularly if risk factors have been identified." },
    { q: "Which chart do you use for obs from 20 weeks gestation?", options: ["The adult RDR chart", "The Pregnancy RDR chart (CTL-065)", "The paediatric chart"], answer: 1,
      why: "Clinicians must use the pregnancy RDR chart when assessing a patient > 20 weeks gestation (CPP-059-AO); CTL-065 covers 20 weeks to 6 weeks postpartum." },
    { scope: "ao", q: "Which pain relief must NOT be given in labour?", options: ["Methoxyflurane", "Opiates or ketamine", "Paracetamol"], answer: 1,
      why: "CPP-059-AO: pain relief as per CPP-013-AO Pain Management; do not administer opiates or ketamine." },
    { q: "Birth is not imminent. What is the priority?", options: ["Stay on scene and wait", "Transport and notification", "Encourage pushing"], answer: 1,
      why: "If birth is not imminent, prioritise transport & notification. If birth is imminent remain on scene." },
    { q: "Which is a sign of imminent birth on CTL-128?", options: ["Waters breaking alone", "An urge to push or open the bowels, with a bulging perineum", "Back pain"], answer: 1,
      why: "CTL-128: fetal head crowning; contractions increase in strength and frequency; urge to push; urge to open bowels; bulging perineum; transition." },
    { q: "When do you put a warm combine on the perineum?", options: ["As soon as you arrive", "Once perineal stretching (crowning) starts", "After the birth"], answer: 1,
      why: "Gently apply warm (or dry) combine to the perineum once perineal stretching (crowning) commences; replace it as needed to keep it warm." },
    { q: "Under 37 weeks, what about pressure on the fetal head as it crowns?", options: ["Firm pressure", "Do not apply pressure at any stage", "Two fingers as usual"], answer: 1,
      why: "If < 37 weeks gestation, DO NOT apply pressure to fetal head at any stage." },
    { q: "The head is born. When should the shoulders be born?", options: ["Within 5 minutes", "With the next contraction, or within 60 seconds", "Straight away, by pulling"], answer: 1,
      why: "Shoulders should be born with the next contraction or within < 60 seconds. If not, suspect shoulder dystocia (CTL-128)." },
    { q: "May an AO do the shoulder dystocia manoeuvres on their own decision?", options: ["Yes", "No: only if directed by an EOC Clinician", "Only McRoberts"], answer: 1,
      why: "CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician." },
    { q: "The presenting part doesn't look like a head. What position?", options: ["Flat on her back", "All-fours", "Knee-chest"], answer: 1,
      why: "Suspect breech presentation: immediately encourage the birthing parent into the all-fours position; refer to CTL-128 and follow advice via the EOC Clinician." },
    { q: "You can see the cord. What position?", options: ["All-fours", "Knee-chest, then transport in exaggerated Sims position", "Semi-recumbent"], answer: 1,
      why: "Suspect cord prolapse: immediately encourage knee-chest position; refer to CTL-128; transport in exaggerated Sims position." },
    { q: "When is the cord cut, and where?", options: ["Straight away, anywhere", "After more than 1 minute; clamp at 10, 15 and 20 cm, cut between the 2 furthest from the newborn", "Never by the crew"], answer: 1,
      why: "Where no immediate concerns, delay cord cutting (> 1 min post-delivery); clamp cord in 3 places (10, 15 and 20 cm from the newborn); cut between the 2 clamps furthest away from the newborn." },
    { q: "How is the placenta delivered?", options: ["Pull gently on the cord", "Birthing parent effort and gravity only", "Push on the abdomen"], answer: 1,
      why: "Await spontaneous expulsion of the placenta by birthing parent effort and gravity only; it is usually birthed within 60 minutes." },
    { scope: "ao", q: "After the birth: a continual trickle of blood. What next?", options: ["Normal: ignore it", "Suspect postpartum haemorrhage: CPP-053-AO, consult, request clinical support", "Pull out the placenta"], answer: 1,
      why: "A continual flow or trickle of blood from the vagina is of concern (CPP-059-AO). CTL-128: > 500 mL blood loss, a continual trickle, or abnormal parameters without external blood: refer to PPH." },
    { scope: "ar", q: "After the birth: a continual trickle of blood. What does CPP-060-AR say?", options: ["Ignore it", "Consult the EOC Clinician and request clinical support", "Pull out the placenta"], answer: 1,
      why: "CPP-060-AR Postpartum Haemorrhage: consult EOC Clinician; request clinical support." },
    { q: "How does a pregnant patient over 28 weeks travel?", options: ["Flat on her back", "Semi-recumbent or left lateral, more than 30 degrees", "Sitting bolt upright only"], answer: 1,
      why: "Supine positions can cause compression of the vena cava and impede placental perfusion. Transport semi-recumbent or left lateral (> 30 degrees)." }
  ],

  practical: {
    title: "Practical: a calm birth",
    intro: "Optional. In pairs, at the station, with a birthing manikin if you have one (or a doll and a towel). The lead instructor can swap in a different activity.",
    equipment: ["A maternity kit (or a training one)", "A birthing manikin or a doll", "Combines and warm towels", "A beanie and blankets", "A watch"],
    steps: [
      { t: "Set up", text: "Lay out the maternity kit and the newborn resuscitation kit close by. Warm the room. Say who does what." },
      { t: "The head", text: "Warm combine on the perineum; gentle two-finger pressure as the head crowns; 'pant, pant'. Call out the time of the head." },
      { t: "The body", text: "Wait for the next contraction. Support, don't pull. Call out the time of birth." },
      { t: "After", text: "Skin-to-skin, dry and warm, APGAR at 1 minute. Count to more than a minute before clamping at 10, 15 and 20 cm." }
    ],
    good: ["Calm voice, privacy and consent", "Times called out", "No pulling", "Baby warm and skin-to-skin", "Cord clamped after more than a minute"],
    note: "Suggested activities written for training. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Maternal Emergencies; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Maternal Emergencies; Roadside to Resus\" episode (March 2021) covers emergencies around birth from the roadside to the resus room. Optional listening. It reflects UK practice, so where it differs from CPP-059-AO and CTL-128, follow the SAAS documents.",
    link: "https://theresusroom.libsyn.com/maternal-emergencies-roadside-to-resus",
    linkLabel: "Open the Resus Room maternal emergencies episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Newborn Life Support; Roadside to Resus (April 2021)", href: "https://theresusroom.libsyn.com/newborn-life-support-roadside-to-resus" }
  ],

  /* ---------- Ambulance Responder version (CPP-060-AR): these keys replace the AO ones ---------- */
  ar: {
    replace: [["AOs must not perform shoulder dystocia manoeuvres unless directed by an EOC Clinician (CTL-128)", "Do not perform shoulder dystocia manoeuvres unless directed by an EOC Clinician (CTL-128 says this for AOs; DSY: ARs likewise)"],
      ["May an AO do the shoulder dystocia manoeuvres on their own decision?", "May the crew do the shoulder dystocia manoeuvres on their own decision?"],
      ["CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician.", "CTL-128: AOs must not perform manoeuvres unless directed by an EOC Clinician (DSY: ARs, with a narrower scope, likewise)."],
      ["CPP-059-AO", "CPP-060-AR"], ["CPP-012-AO", "CPP-035-AR"], ["CPP-013-AO", "CPP-036-AR"], ["CPP-014-AO", "CPP-037-AR"]],
    subtitle: "Ambulance Responder microlearning",
    lead: "Most births need very little from the crew, except to be calm, warm and ready. This version covers the Ambulance Responder protocol: is birth imminent, setting up, the birth itself, the newborn's first minutes, the placenta, the warning signs, and the EOC Clinician consult for transport and bleeding.",
    protocol: { code: "CPP-060-AR", name: "Pregnancy and Birth - AR", version: "current (exported 31 August 2026)", exported: "31 August 2026",
      also: [{ code: "CTL-128, CTL-065", name: "Obstetric Aide-memoire, Pregnancy RDR Chart", version: "v1.0 (22 January 2025), current" }] },
    relatedCodes: ["CPP-059-AO"],
    footerNotes: ["CPP-060-AR: the labour and birth steps are the same as the AO protocol. The differences: pain relief as per CPP-036-AR; postpartum haemorrhage is consult the EOC Clinician and request clinical support; transport options via the EOC Clinician.",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-059-AO). The AR protocol (CPP-060-AR) has the same labour and birth steps. For bleeding after the birth, ARs consult the EOC Clinician and request clinical support, and the EOC Clinician advises on transport options." }
  }
};

window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  intro: "Answer the questions about what you see to see the next steps in CPP-060-AR and CTL-128."
});
