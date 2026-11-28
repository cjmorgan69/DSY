/* Narcotic overdose - AO microlearning, with a short Ambulance Responder version (?scope=ar). Content only: the layout
   lives in ../shared/module.js. Sources: SAAS CPP-011-AO Narcotic Overdose - AO v4.0 (8 December 2016), CPP-004-AO
   Basic Care and Life Support - AO v4.0 (8 December 2016), CPP-025-AR Basic Care and Life Support - AR v2.0 (4 January
   2019), all exported 31.08.2026; CPPRO-011 Intramuscular Injection v1.0 (5 July 2017). Naloxone presentation
   (400 microg/1 mL), "use 3 mL syringe", the AO indication note and "repeat as directed by EOC Clinician" come from the
   SAAS Clinical app's medicine data (DMO-024, AO: Consult; no AR scope). There is no AR narcotic overdose protocol: the
   owner chose (28 Nov 2026) a short AR version built on CPP-025-AR. Built 28 Nov 2026. Nothing clinical here goes beyond
   those documents. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Narcotic overdose",
  subtitle: "Ambulance Officer microlearning",
  headline: "Breathing and the airway first, then IM naloxone on EOC Clinician advice",
  lead: "Narcotic overdose may come from recreational or prescribed medicines. This module covers the AO protocol: how breathing and the airway decide the path, IPPV, when to consult the EOC Clinician, IM naloxone, and transport to definitive care.",
  minutes: 15,

  protocol: {
    code: "CPP-011-AO", name: "Narcotic Overdose - AO", version: "v4.0 (8 December 2016)", exported: "31 August 2026",
    also: [{ code: "CPPRO-011", name: "Intramuscular Injection", version: "v1.0 (5 July 2017)" },
           { code: "CPP-004-AO", name: "Basic Care and Life Support - AO", version: "v4.0 (8 December 2016)" }]
  },
  footerNotes: ["The naloxone presentation (400 microg in 1 mL) and the 3 mL syringe come from the SAAS Clinical app. CPP-011-AO dates from 2016: check the SAAS Clinical app for any newer version."],

  session: {
    intro: "For a team-led session. Allow about 20 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "2 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "Work the scenarios", time: "6 min", text: "Open the overdose checker. Decide the answer as a group before pressing the button, then compare." },
      { t: "Naloxone", time: "3 min", text: "Read the naloxone tiles. Who has drawn up an IM injection from an ampoule lately?" },
      { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "5 min", text: "Pairs: IPPV on a manikin for two minutes each, and make the EOC Clinician call." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Narcotic overdose: what AOs need to know" },

  intro: [
    "Narcotic overdose may present from recreational and prescribed medication use.",
    "In adults, the aim is to re-establish airway control and effective ventilation by the use of oxygen and the minimum dose of naloxone. For children, doses are designed to cause complete reversal.",
    "Transport to definitive care is the desired end-point for both adults and children."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "Breathing and the airway decide the path", check: { q: "The patient is drowsy but breathing well, and coughs when you suction. Which path?", a: "Effective breathing, airway patent (intact gag and cough reflexes): basic care, consider clinical support, transport and notify the receiving facility." }, items: [
      "Effective breathing, airway patent: intact gag and cough reflexes",
      "Ineffective breathing, airway compromised: absent gag and cough reflexes",
      "Unresponsive and pulseless: start CPR as per the cardiac arrest protocols"
    ] },
    { title: "Effective breathing, airway patent", steps: [
      { t: "Basic care" },
      { t: "Consider clinical support" },
      { t: "Transport", text: "Provide transport and notify the receiving facility." }
    ] },
    { scope: "ao", title: "Ineffective breathing, airway compromised", tone: "warn", check: { q: "Ineffective breathing, absent gag reflex. Can you give naloxone straight away?", a: "Not without a consult. Basic care including IPPV, then consult the EOC Clinician, who may advise IM naloxone 400 microg." }, steps: [
      { t: "Pulseless?", text: "If unresponsive and pulseless, start CPR as per CPP-002-AO (adult) or CPP-043-AO (paediatric)." },
      { t: "Basic care including IPPV" },
      { t: "Consult the EOC Clinician", text: "Who may advise IM naloxone 400 microg, and repeat doses as directed." },
      { t: "Request clinical support" },
      { t: "Transport", text: "Provide transport and notify the receiving facility." }
    ], note: "Adults: the aim is airway control and effective ventilation with oxygen and the minimum dose of naloxone. Children: doses are designed to cause complete reversal." },
    { scope: "ao", title: "IM naloxone (SAAS Clinical app and CPPRO-011)", tiles: true, steps: [
      { t: "Consult first", text: "Only as the EOC Clinician advises. Repeat back the dose: 400 microg IM." },
      { t: "Check", text: "Medication checks: naloxone 400 microg in 1 mL, expiry, the dose, allergies." },
      { t: "Draw up", text: "1 mL into a 3 mL syringe (SAAS Clinical app), then the IM needle." },
      { t: "Inject", text: "Mid anterior-lateral thigh, 90 degrees, inject slowly, straight into the sharps container." },
      { t: "Keep ventilating", text: "IPPV continues while you wait: the aim is effective breathing, not a fully awake patient." },
      { t: "Record and repeat", text: "Dose, site and time. Repeat doses only as the EOC Clinician directs." }
    ] },

    /* ---------- Ambulance Responder key points (no AR overdose protocol: CPP-025-AR Basic Care) ---------- */
    { scope: "ar", title: "As an AR: ineffective breathing, airway compromised", tone: "warn", check: { q: "As an AR, can you give naloxone?", a: "No. Naloxone is not at AR level, and there is no AR narcotic overdose protocol. Airway, IPPV, CPR if needed, clinical support, and the EOC Clinician." }, steps: [
      { t: "Airway", text: "Manual procedures such as a jaw lift, suction and an oropharyngeal airway." },
      { t: "Breathing", text: "Oxygen by face mask or non-rebreather mask, or IPPV with a bag-valve-mask as required." },
      { t: "CPR", text: "If the patient becomes unresponsive with absent or abnormal breathing, commence resuscitation." },
      { t: "Request clinical support" },
      { t: "Consult the EOC Clinician", text: "For assessment and treatment advice, and the transport options." }
    ] },
    { scope: "ar", title: "The EOC Clinician's transport options (CPP-025-AR)", items: [
      "Transport and cancellation of clinical support",
      "Transport and RV with clinical support en route",
      "Monitoring the patient until clinical support arrives"
    ], note: "Clinical consultation with the EOC Clinician is required before transporting any patient (except inter-hospital transfers)." }
  ],

  tool: {
    check: { q: "Adult, GCS 6, breathing 4 a minute, snoring, no gag reflex, pulse present. What now?", a: "Ineffective breathing, airway compromised: basic care including IPPV, consult the EOC Clinician (who may advise IM naloxone 400 microg), request clinical support, transport and notify." },
    title: "Overdose checker",
    intro: "Answer the questions about your patient to see what CPP-011-AO says. It follows CPP-011-AO version 4.0.",
    fields: [
      { id: "state", type: "choice", label: "Breathing and the airway", options: [
        { value: "effective", label: "Effective breathing, airway patent (intact gag and cough reflexes)" },
        { value: "ineffective", label: "Ineffective breathing, airway compromised (absent gag and cough reflexes)" },
        { value: "arrest", label: "Unresponsive and pulseless" } ] },
      { id: "child", type: "yesno", label: "Is the patient a child?" },
      { scope: "ao", id: "given", type: "yesno", label: "Has naloxone already been given on EOC Clinician advice?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar";
      var cprRef = v.child ? "CPP-043-AO Cardiac Arrest (Paediatric)" : "CPP-002-AO Cardiac Arrest (Adult)";
      if (v.state === "effective") return { tone: "good", headline: "Effective breathing: basic care and transport", why: ["Effective breathing, airway patent (intact gag and cough reflexes)"],
        actions: AR ? ["Basic care", "Consider clinical support", "Consult the EOC Clinician regarding the transport options: transport and cancel clinical support, transport and RV en route, or monitoring until clinical support arrives"]
                    : ["Basic care", "Consider clinical support", "Provide transport and notify the receiving facility"],
        note: "Keep watching: if breathing becomes ineffective or the airway compromised, the path changes." };
      if (v.state === "arrest") return { tone: "bad", headline: "Unresponsive and pulseless: start CPR", why: ["Unresponsive and pulseless"],
        actions: AR ? ["Commence resuscitation (CPP-025-AR)", "Request clinical support and consult the EOC Clinician"]
                    : ["Start CPR as per " + cprRef, "Basic care including IPPV, consult the EOC Clinician, request clinical support (CPP-011-AO)"],
        note: "Follow the cardiac arrest protocol for your level." };
      if (AR) return { tone: "warn", headline: "Airway, IPPV, clinical support and the EOC Clinician", why: ["Ineffective breathing, airway compromised", "Naloxone is not at AR level; there is no AR narcotic overdose protocol"],
        actions: ["Airway: jaw lift, suction, oropharyngeal airway", "Oxygen, and IPPV with a bag-valve-mask as required", "Request clinical support", "Consult the EOC Clinician for treatment advice and the transport options"],
        note: "If the patient becomes unresponsive with absent or abnormal breathing, commence resuscitation (CPP-025-AR)." };
      var acts = ["If unresponsive and pulseless at any point: CPR as per " + cprRef, "Basic care including IPPV",
        v.given ? "Keep ventilating. Repeat doses of naloxone only as the EOC Clinician directs: update them" : "Consult the EOC Clinician, who may advise IM naloxone 400 microg",
        "Request clinical support", "Provide transport and notify the receiving facility"];
      return { tone: "warn", headline: v.given ? "Keep ventilating: repeat doses only as directed" : "IPPV, then consult the EOC Clinician about naloxone",
        why: ["Ineffective breathing, airway compromised (absent gag and cough reflexes)"], actions: acts,
        note: v.child ? "For children, naloxone doses are designed to cause complete reversal (CPP-011-AO). The app's IM dose is 400 microg for all ages." : "In adults the aim is airway control and effective ventilation with oxygen and the minimum dose of naloxone (CPP-011-AO)." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training from the protocol. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Snoring, breathing 4", text: "Adult, 74, prescribed opioids, GCS 6, breathing 4 a minute, snoring, no gag reflex, pulse present.", values: { state: "ineffective", child: false, given: false } },
      { title: "Drowsy but coughing", text: "Adult, 30, drowsy after taking extra pain tablets, breathing 14, coughs when suctioned.", values: { state: "effective", child: false } },
      { scope: "ao", title: "After one dose", text: "Adult, naloxone 400 microg given 5 minutes ago on advice. Breathing 6, still no gag reflex.", values: { state: "ineffective", child: false, given: true } },
      { title: "No pulse", text: "Adult found unresponsive beside a syringe. Not breathing, no pulse.", values: { state: "arrest", child: false } },
      { title: "A toddler", text: "A 2 year old found with a grandparent's tablets, breathing slowly and shallowly, floppy, no gag reflex.", values: { state: "ineffective", child: true, given: false } }
    ]
  },

  referenceTitle: "Naloxone and related procedures",
  reference: [
    { scope: "ao", title: "IM naloxone at a glance (CPP-011-AO and the SAAS Clinical app)", table: { head: ["", ""], rows: [
      ["When", "Ineffective breathing or the patient unable to maintain their own airway"],
      ["Authority", "AO: consult the EOC Clinician"],
      ["Dose", "400 microg IM (the app lists 400 microg for all ages)"],
      ["Presentation", "400 microg in 1 mL, undiluted; use a 3 mL syringe"],
      ["Repeat", "As directed by the EOC Clinician"]
    ] } },
    { scope: "ao", title: "Intramuscular injection (CPPRO-011)", items: [
      "Complete the medication checks, cross-checked with a second clinician wherever possible; check allergies",
      "The mid anterior-lateral thigh (vastus lateralis) is the preferred site, in adults and children",
      "Clean with an alcohol swab and let it dry; 90 degrees, about two thirds of the needle; inject slowly; no need to aspirate",
      "Withdraw quickly, straight into the sharps container: never recap or pass a needle",
      "Record the dose and time. If it was given under another clinician's authority, they sign for it"
    ] },
    { title: "Basic care: airway and breathing", items: [
      { scope: "ao", text: "Airway (CPP-004-AO): jaw lift, suction, oropharyngeal, nasopharyngeal or supraglottic airway" },
      { scope: "ar", text: "Airway (CPP-025-AR): jaw lift, suction and an oropharyngeal airway" },
      "Breathing: supplemental oxygen by face mask or non-rebreather mask, or IPPV with a bag-valve-mask as required",
      "BGL, particularly with an altered conscious state",
      "If the patient becomes unresponsive with absent or abnormal breathing, commence resuscitation"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app (naloxone)", href: "https://clinical.saambulance.sa.gov.au" },
    { scope: "ao", label: "CPPRO-011 Intramuscular Injection (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-011%20Intramuscular%20Injection.pdf" },
    { label: "Pain management module", href: "../pain/" }
  ],

  quiz: [
    { q: "Where may a narcotic overdose come from?", options: ["Only illegal drugs", "Recreational and prescribed medication use", "Only heroin"], answer: 1,
      why: "CPP-011-AO: narcotic overdose may present from recreational and prescribed medication use." },
    { q: "Which finding means the airway is patent?", options: ["Pinpoint pupils", "Intact gag and cough reflexes", "A slow pulse"], answer: 1,
      why: "CPP-011-AO: effective breathing, airway patent (intact gag and cough reflexes)." },
    { q: "Effective breathing and a patent airway. What does the protocol ask for?", options: ["Naloxone straight away", "Basic care, consider clinical support, transport and notify the receiving facility", "Nothing: leave them to sleep it off"], answer: 1,
      why: "CPP-011-AO: basic care, consider clinical support, provide transport and notify the receiving facility." },
    { q: "The patient is unresponsive and pulseless. What first?", options: ["Naloxone", "Start CPR as per the cardiac arrest protocol", "Look for the drugs"], answer: 1,
      why: "CPP-011-AO: if unresponsive and pulseless, start CPR as per the adult or paediatric cardiac arrest protocol." },
    { scope: "ao", q: "Ineffective breathing, no gag reflex. Which comes first?", options: ["IM naloxone without a consult", "Basic care including IPPV, then consult the EOC Clinician", "Sit them up and wait"], answer: 1,
      why: "CPP-011-AO: basic care including IPPV; consult the EOC Clinician, who may advise IM naloxone." },
    { scope: "ao", q: "What naloxone dose may the EOC Clinician advise for an AO to give?", options: ["400 microg IM", "40 microg IV", "2 mg IN"], answer: 0,
      why: "CPP-011-AO: the EOC Clinician may advise IM naloxone 400 microg, with repeat doses as directed." },
    { scope: "ao", q: "In an adult, what is the aim of naloxone?", options: ["A fully awake patient", "Airway control and effective ventilation, with oxygen and the minimum dose of naloxone", "To avoid transport"], answer: 1,
      why: "CPP-011-AO principle: in adults, re-establish airway control and effective ventilation by the use of oxygen and the minimum dose of naloxone." },
    { scope: "ao", q: "What about children?", options: ["Naloxone is never given", "Doses are designed to cause complete reversal", "Half the adult aim"], answer: 1,
      why: "CPP-011-AO principle: for paediatric patients, doses are designed to cause complete reversal." },
    { scope: "ao", q: "Naloxone comes as 400 microg in 1 mL. Which syringe does the app say to use?", options: ["1 mL", "3 mL", "10 mL"], answer: 1,
      why: "SAAS Clinical app (DMO-024), AO information: use a 3 mL syringe." },
    { scope: "ao", q: "After one dose, the breathing is still ineffective. Can you give another?", options: ["Yes, every 2 minutes", "Only as the EOC Clinician directs", "Never"], answer: 1,
      why: "CPP-011-AO: repeat doses as directed by the EOC Clinician." },
    { scope: "ao", q: "Where is the preferred IM site?", options: ["The deltoid", "The mid anterior-lateral thigh", "The buttock"], answer: 1,
      why: "CPPRO-011: the vastus lateralis (mid anterior-lateral thigh) is the preferred site." },
    { q: "What is the desired end-point for every narcotic overdose?", options: ["Waking up at home", "Transport to definitive care", "A police report"], answer: 1,
      why: "CPP-011-AO principle: transport to definitive care is the desired end-point for both adults and children." },
    { scope: "ar", q: "As an AR, can you give naloxone?", options: ["Yes, on EOC Clinician advice", "No: naloxone is not at AR level", "Yes, without a consult"], answer: 1,
      why: "The SAAS Clinical app lists naloxone for AOs (on consult) and above, not for ARs, and there is no AR narcotic overdose protocol." },
    { scope: "ar", q: "Which airway tools are in the AR basic care protocol?", options: ["Jaw lift, suction and an oropharyngeal airway", "A supraglottic airway", "A nasopharyngeal airway"], answer: 0,
      why: "CPP-025-AR: ensure an adequate airway using manual procedures such as a jaw lift, suction and an oropharyngeal airway." },
    { scope: "ar", q: "The breathing is ineffective. What can an AR use?", options: ["Only a face mask", "IPPV with a bag-valve-mask as required", "Nothing until clinical support arrives"], answer: 1,
      why: "CPP-025-AR: ensure adequate oxygenation with supplemental oxygen via face mask, non-rebreather mask or IPPV using a bag-valve-mask as required." },
    { scope: "ar", q: "Before transporting any patient, what does CPP-025-AR require?", options: ["Nothing", "A consult with the EOC Clinician", "A doctor's letter"], answer: 1,
      why: "CPP-025-AR: clinical consultation with the EOC Clinician is required before transport of any patient, excluding inter-hospital transfers." }
  ],

  practical: {
    title: "Practical: IPPV, naloxone and the call",
    intro: "Optional. Do this in pairs, at the station, in your own time. The lead instructor can swap in a different activity.",
    equipment: ["An airway manikin, BVM with reservoir, oxygen, suction, OPAs", "A training ampoule of water labelled TRAINING, a 3 mL syringe and IM needle, an injection pad (AO)", "A notepad"],
    steps: [
      { t: "Which path?", text: "Your partner reads a patient: breathing rate, snoring, gag and cough. Say which path the protocol takes." },
      { t: "IPPV", text: "Two minutes each of BVM ventilation on the manikin with an OPA: a good seal, a breath every few seconds, watch the chest rise." },
      { t: "Draw up (AO)", text: "1 mL of water into a 3 mL syringe with the medication checks said aloud, then inject the pad.", scope: "ao" },
      { t: "Make the call", text: "Role-play the EOC Clinician call: what was taken, breathing rate, SpO2, GCS, gag reflex, what you're doing, and what you're asking." }
    ],
    good: ["Path named correctly from the breathing and the reflexes", "Chest rises with each IPPV breath", "Medication checks said aloud, 3 mL syringe (AO)", "The call has the breathing, the reflexes and the question"],
    note: "Suggested activities written for training. Never give a medicine or insert an airway on a person. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Opioid Overdose; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Opioid Overdose; Roadside to Resus\" episode (April 2025, about 51 minutes) follows the patient from the roadside to the emergency department. Optional listening. It reflects UK practice, so where it differs from the SAAS protocol (for example IV or IN naloxone, which are not AO routes), follow the protocol.",
    link: "https://theresusroom.libsyn.com/opioid-overdose-roadside-to-resus",
    linkLabel: "Open the Resus Room opioid overdose episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Toxidromes; Roadside to Resus (September 2020)", href: "https://theresusroom.libsyn.com/toxidromes-roadside-to-resus" }
  ],

  /* ---------- Ambulance Responder version: no AR narcotic overdose protocol, so built on CPP-025-AR ---------- */
  ar: {
    replace: [["CPP-004-AO", "CPP-025-AR"]],
    subtitle: "Ambulance Responder microlearning",
    headline: "Breathing and the airway, IPPV, clinical support and the EOC Clinician",
    lead: "Narcotic overdose may come from recreational or prescribed medicines. There is no AR narcotic overdose protocol and no naloxone at AR level, so this version covers what an AR does from the basic care protocol: the airway, IPPV, CPR if needed, clinical support, and the EOC Clinician consult about treatment and transport.",
    minutes: 12,
    protocol: { code: "CPP-025-AR", name: "Basic Care and Life Support - AR", version: "v2.0 (4 January 2019)", exported: "31 August 2026" },
    relatedCodes: ["CPP-011-AO"],
    footerNotes: ["There is no AR narcotic overdose protocol. Naloxone is listed in the SAAS Clinical app for AOs (on consult) and above, not ARs. This version follows CPP-025-AR Basic Care and Life Support - AR (2019): check the SAAS Clinical app for any newer version."],
    session: {
      intro: "For a team-led session with Ambulance Responders. Allow about 15 minutes. Everyone works through the page on their own device, then discusses together.",
      steps: [
        { t: "Watch the intro video", time: "2 min", text: "It follows the AO protocol. Read the box under it for what changes for an AR, then read the key points together." },
        { t: "Work the scenarios", time: "4 min", text: "Open the overdose checker. Decide the answer as a group before pressing the button." },
        { t: "Knowledge check", time: "4 min", text: "Everyone does it alone. Discuss any question people got wrong." },
        { t: "Optional practical", time: "5 min", text: "Pairs: IPPV on a manikin for two minutes each, and make the EOC Clinician call." }
      ]
    },
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-011-AO). There is no AR narcotic overdose protocol, and naloxone is not at AR level. For an AR: the airway (jaw lift, suction, oropharyngeal airway), oxygen and IPPV with a bag-valve-mask, CPR if the patient becomes unresponsive with absent or abnormal breathing, request clinical support, and consult the EOC Clinician for treatment advice and transport (CPP-025-AR)." }
  }
};

/* The AR version uses the same checker (evaluate() has its own AR pathway) with an AR quick check and intro. */
window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  check: { q: "Adult, breathing 4 a minute, snoring, no gag reflex, pulse present. What does an AR crew do?", a: "Airway (jaw lift, suction, OPA), oxygen and IPPV with a BVM, request clinical support, and consult the EOC Clinician. No naloxone at AR level." },
  intro: "Answer the questions about your patient to see what an AR does under CPP-025-AR Basic Care and Life Support. There is no AR narcotic overdose protocol."
});
