/* Cardiac Arrest (Paediatric) - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the
   layout lives in ../shared/module.js. Sources: SAAS CPP-043-AO Cardiac Arrest (Paediatric) - AO, read from the owner's
   SAAS Clinical app screenshots (1 Dec 2026: the exported PDF is blank and the app shows no version number);
   CPP-043-AR Cardiac Arrest (Paediatric) - AR v1.0 (4 January 2019), exported 31.08.2026; CPPRO-020 i-gel Supraglottic
   Airway v1.1 (28 April 2020: size 2 grey 10 to 25 kg, size 1 pink 2 to 5 kg). Owner (29 Nov 2026): ARs use the i-gel
   in cardiac arrest (an AR course skill); applied here to children too, for the owner to confirm. Built 1 Dec 2026, AO
   and AR from the start. Nothing clinical here goes beyond those documents; points marked DSY are training notes for
   the owner's review. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Cardiac arrest (children)",
  subtitle: "Ambulance Officer microlearning",
  headline: "Breaths first: effective ventilation, CPR 30:2, the AED and early advice",
  lead: "Most children's cardiac arrests start as a breathing problem, so good breaths matter as much as good compressions. This module covers the AO protocol for neonates, infants and children up to 14: no signs of life, CPR 30:2, the AED and pad placement, the SGA, the early EOC Clinician consult, return of signs of life, and why a child's resuscitation generally continues to hospital.",
  minutes: 20,

  protocol: {
    code: "CPP-043-AO", name: "Cardiac Arrest (Paediatric) - AO", version: "current app version (read 1 December 2026)", exported: "1 December 2026",
    also: [{ code: "CPPRO-020", name: "i-gel Supraglottic Airway", version: "v1.1 (28 April 2020)" }]
  },
  relatedCodes: ["CPP-043-AO", "CPP-002-AO"],
  footerNotes: ["CPP-043-AO was read in the SAAS Clinical app from screenshots: its exported PDF is blank and the app does not show a version or review date. Check the app for changes.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 25 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "3 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The kit", time: "5 min", text: "Find the child BVM mask sizes, the size 2 i-gel and the AED pads in your own kit. Where would the pads go on a toddler?" },
      { t: "Work the scenarios", time: "7 min", text: "Open the checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "5 min", text: "On a child manikin: 30:2 with a child BVM, then front and back pads." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Cardiac arrest in children: what AOs need to know" },

  intro: [
    "In this protocol, paediatric means neonates (from 2 hours up to 28 days), infants (28 days up to 1 year) and all other children from 1 to 14 years (CPP-043-AO).",
    "CPR should be started if the child has no signs of life: a combination of unresponsiveness and absent or ineffective breathing.",
    "Most children's cardiac arrests are respiratory arrests first, which progress to cardiac arrest. It is essential to make sure ventilation is effective during CPR."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "No signs of life", check: { q: "A 2-year-old pulled from water is unresponsive and making a weak gasp every few seconds. Start CPR?", a: "Yes. No signs of life is unresponsiveness with absent OR ineffective breathing." }, steps: [
      { t: "Basic care, including an OPA" },
      { t: "Start CPR: 30 compressions to 2 ventilations" },
      { t: "Request clinical support" },
      { t: "Apply the AED", text: "Consider anterior/posterior (front and back) pad placement." },
      { t: "Seek early advice from the EOC Clinician", text: "While CPR is in progress." }
    ] },
    { title: "Good compressions and breaths", items: [
      "100 to 120 a minute, about a third of the chest depth, full recoil, minimal interruptions",
      "Swap compressors to keep compressions good, ideally every 2 minutes",
      "Bag-valve-mask breaths need a short pause in compressions. Watch for the chest to rise",
      "Breaths matter: most children's arrests start with the breathing"
    ] },
    { scope: "ao", title: "The SGA: still pause for breaths", tone: "warn", check: { q: "The i-gel is in. Do you keep compressing through the breaths, as in an adult?", a: "No. In children a pause in compressions is needed before ventilation, both with basic airway management and once an SGA is in (CPP-043-AO)." }, items: [
      "After a shock, or no shock advised: when possible, insert an SGA (the i-gel, CPPRO-020)",
      "Size by weight: size 2 (grey) 10 to 25 kg; size 1 (pink) 2 to 5 kg (CPPRO-020)",
      "Unlike adults, keep pausing compressions for the breaths once the SGA is in. The ratio stays 30:2"
    ] },
    { scope: "ar", title: "The airway", tone: "warn", items: [
      "Basic care including an OPA (CPP-043-AR). BVM breaths need a short pause in compressions; 30:2",
      "The i-gel (CPPRO-020): ARs use it in cardiac arrest (lead instructor, 29 Nov 2026: an AR course skill). CPP-043-AR does not mention an SGA: check with your lead instructor for children",
      "If an i-gel is in, still pause for the breaths (the AO children's protocol says so)"
    ] },
    { title: "The AED in children", items: [
      "Defibrillation is rarely needed in children",
      "Standard adult AEDs and pads suit children older than 8",
      "Under 8, with no paediatric mode or pads, it is still reasonable to use the adult pads and energy setting",
      "Use front and back (anterior/posterior) pads on small children. After a shock, CPR straight away"
    ] },
    { scope: "ao", title: "Signs of life return", tone: "good", items: [
      "Stop CPR", "Basic care", "Consult the EOC Clinician", "Transport and notify the receiving facility", "If the arrest re-occurs, start the protocol again"
    ] },
    { scope: "ar", title: "Signs of life return", tone: "good", items: [
      "Cease CPR", "Basic care", "If not already done, consult the EOC Clinician", "If the arrest re-occurs, start the protocol again"
    ] },
    { title: "Leading, and stopping", tiles: true, steps: [
      { t: "A clear lead", text: "Plan out loud so several things happen at once." },
      { t: "Early help", text: "Request clinical support and consult the EOC Clinician early: essential." },
      { t: "To hospital", text: "Once started, a child's resuscitation should generally continue to hospital." },
      { t: "Reversible?", text: "The EOC Clinician and crew consider prolonged efforts, support or transport." },
      { t: "Stopping", text: "To cease resuscitation, consult the EOC Clinician for advice." }
    ] }
  ],

  tool: {
    check: { q: "A 4-year-old, no signs of life, the AED has no paediatric mode or pads. Can you use the adult pads?", a: "Yes: it is still reasonable to use standard adult pads and energy under 8. Put them front and back on a small child." },
    title: "Children's cardiac arrest checker",
    intro: "Answer the questions about where you are in the resuscitation to see the next steps in CPP-043-AO.",
    fields: [
      { id: "sol", type: "choice", label: "Signs of life?", options: [
        { value: "none", label: "None: unresponsive, breathing absent or ineffective" },
        { value: "back", label: "Signs of life have returned" } ] },
      { id: "age", type: "choice", label: "Age", options: [
        { value: "small", label: "Under 8" },
        { value: "big", label: "8 to 14" } ] },
      { id: "aed", type: "choice", label: "AED", options: [
        { value: "notyet", label: "Not on yet" },
        { value: "shock", label: "Shock advised" },
        { value: "noshock", label: "No shock advised, or shock delivered" } ] },
      { id: "chest", type: "yesno", label: "Is the chest rising with each breath?" },
      { id: "advice", type: "yesno", label: "Has the EOC Clinician been consulted yet?" },
      { id: "touch", type: "yesno", label: "Is anyone touching the child, or is the scene otherwise unsafe to shock?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", code = AR ? "CPP-043-AR" : "CPP-043-AO";
      var why = [], acts = [], alerts = [], tone = "warn", head;
      if (v.sol === "back") {
        why.push("Return of signs of life");
        acts.push(AR ? "Cease CPR" : "Stop CPR", "Basic care");
        acts.push(AR ? "If not already done, consult the EOC Clinician" : "Consult the EOC Clinician");
        if (!AR) acts.push("Transport and notify the receiving facility");
        acts.push("If cardiac arrest re-occurs, recommence the protocol");
        return { tone: "good", headline: "Signs of life: basic care and the consult", why: why, alerts: alerts, actions: acts };
      }
      why.push("No signs of life: unresponsive, breathing absent or ineffective");
      if (v.chest === false) alerts.push("The chest isn't rising: fix the breaths first. Reposition the head, check the mask seal, suction, an OPA (DSY). Most children's arrests start with the breathing.");
      if (v.aed === "notyet") {
        head = "CPR 30:2, request support, the AED on";
        acts.push("Basic care including an OPA", "Start CPR: 30 compressions to 2 ventilations", "Request clinical support",
          "Apply the AED" + (v.age === "small" ? ": front and back pads on a small child; adult pads are reasonable if there are no paediatric pads" : ""));
      } else if (v.aed === "shock") {
        head = v.touch ? "Shock advised: make the scene safe first" : "Shock advised: deliver the shock if safe";
        acts.push(v.touch ? "Make the scene safe (everyone clear), then deliver the shock" : "If the scene is safe, deliver the shock", "Then immediately recommence CPR, 30:2");
      } else {
        head = "Straight back to CPR, 30:2";
        acts.push("Immediately recommence CPR, 30:2");
      }
      if (v.aed !== "notyet") {
        if (!AR) acts.push("When possible, insert an SGA (i-gel by weight: size 2 for 10 to 25 kg). Keep pausing compressions for the breaths");
        else acts.push("BVM breaths with a short pause; the i-gel if you use it in cardiac arrest (check with your lead instructor for children)");
        acts.push("Continue to follow the instructions of the AED or the EOC Clinician");
      }
      if (!v.advice) { acts.push("Seek early advice from the EOC Clinician while CPR is in progress"); tone = "no"; if (v.aed === "noshock") head = "CPR 30:2, and call the EOC Clinician now"; }
      return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts,
        note: "A child's resuscitation should generally continue to hospital. To cease resuscitation, consult the EOC Clinician (" + code + ")." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Pulled from the pool", text: "A 2-year-old, no signs of life, a lifeguard doing CPR, no AED yet.", values: { sol: "none", age: "small", aed: "notyet", chest: true, advice: false } },
      { title: "No chest rise", text: "BVM breaths, but the chest isn't moving.", values: { sol: "none", age: "small", aed: "noshock", chest: false, advice: false } },
      { title: "Called, no shock", text: "No shock advised; the EOC Clinician is on the phone.", values: { sol: "none", age: "small", aed: "noshock", chest: true, advice: true } },
      { title: "A 10-year-old, shock", text: "Collapsed at football, shock advised, everyone clear.", values: { sol: "none", age: "big", aed: "shock", chest: true, advice: false, touch: false } },
      { title: "He coughs", text: "After good breaths he coughs, moves and starts breathing.", values: { sol: "back", age: "small", aed: "noshock", chest: true, advice: true } }
    ]
  },

  referenceTitle: "Children's kit and the record",
  reference: [
    { title: "i-gel sizes for children (CPPRO-020)", items: [
      "Size 2 (grey): 10 to 25 kg. Size 1 (pink): 2 to 5 kg",
      "Size 3 (yellow): 30 to 60 kg, for older children",
      "Unconscious with no gag reflex. No more than 2 attempts, then basic airway manoeuvres and an OPA. Suction ready",
      "Remove it if the child gags or coughs on it (CPPRO-020)"
    ] },
    { title: "AED pads", items: [
      "Older than 8: standard adult AED and pads",
      "Under 8: paediatric mode or pads if the AED has them; if not, adult pads and energy are still reasonable",
      "Small children: one pad on the front of the chest, one on the back (anterior/posterior)"
    ] },
    { title: "What to record (DSY)", items: [
      "When the child was last seen, when found, who started CPR and when",
      "Each AED analysis and any shock, the airway used, chest rise",
      "Each EOC Clinician consult and the advice; signs of life and their time",
      "Who travelled with the child, and the handover"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CPPRO-020 i-gel Supraglottic Airway (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-020%20i-gel%20Supraglottic%20Airway.pdf" }
  ],

  quiz: [
    { q: "What ages does the children's cardiac arrest protocol cover?", options: ["Under 8 only", "Neonates from 2 hours, infants, and children up to 14", "Up to 18"], answer: 1,
      why: "Paediatric includes neonates (2 hours up to 28 days), infants (28 days up to 1 year) and all other paediatrics (1 to 14 years)." },
    { q: "What are \"no signs of life\" in a child?", options: ["No pulse", "Unresponsiveness and absent or ineffective breathing", "Pale skin"], answer: 1,
      why: "CPR should be commenced if the patient has no signs of life: a combination of unresponsiveness and absent or ineffective breathing." },
    { q: "Why do breaths matter so much in children?", options: ["Children have small hearts", "Most children's arrests start as respiratory arrests", "The AED needs it"], answer: 1,
      why: "Most paediatric cardiac arrests are initially respiratory arrests which progress to cardiac arrest. It is essential to ensure effective ventilation during CPR." },
    { q: "What is the ratio for children's CPR in the protocol?", options: ["15:2", "30:2", "Continuous compressions"], answer: 1,
      why: "Start CPR (30 compressions: 2 ventilations). Paediatric CPR is 30 compressions followed by 2 ventilations." },
    { q: "How deep are good compressions in a child?", options: ["About 2 cm", "About a third of the chest depth, with full recoil", "As deep as possible"], answer: 1,
      why: "Good quality compressions: 100 to 120 a minute, approximately 1/3 the chest depth, full recoil, minimal interruptions." },
    { q: "What airway adjunct is part of basic care in the protocol?", options: ["An NPA", "An OPA", "None"], answer: 1,
      why: "Basic care including OPA." },
    { q: "When does the protocol say to seek advice from the EOC Clinician?", options: ["After 10 minutes", "Early, while CPR is in progress", "Only to stop"], answer: 1,
      why: "Seek early advice from the EOC Clinician while CPR is in progress. Early request for clinical support and consult with the EOC Clinician is essential." },
    { q: "A 4-year-old, and the AED has no paediatric pads or mode. What then?", options: ["Don't use the AED", "It is still reasonable to use the adult pads and energy", "Cut the pads in half"], answer: 1,
      why: "For children under 8 where the AED has no paediatric mode or pads, it is still reasonable to proceed with standard adult AED pads and energy setting." },
    { q: "Where do the pads go on a small child?", options: ["Both on the front, side by side", "Front and back (anterior/posterior)", "On the arms"], answer: 1,
      why: "Use anterior/posterior pad placement on small children." },
    { q: "How often is defibrillation needed in children?", options: ["Usually", "Rarely", "Always first"], answer: 1,
      why: "Defibrillation is rarely required in this patient group." },
    { scope: "ao", q: "Once an SGA is in a child, do you still pause compressions for breaths?", options: ["No, compress continuously", "Yes: a pause is needed with basic airway management and once an SGA is in", "Only every 5 cycles"], answer: 1,
      why: "CPP-043-AO: a pause in compressions is required before ventilation for both basic airway management and once an advanced airway device (supraglottic airway) has been inserted." },
    { scope: "ao", q: "Which i-gel suits a 12 kg toddler?", options: ["Size 1 (pink)", "Size 2 (grey)", "Size 3 (yellow)"], answer: 1,
      why: "CPPRO-020: size 2 (grey) 10 to 25 kg." },
    { scope: "ao", q: "Signs of life return. What does CPP-043-AO list?", options: ["Keep compressing until hospital", "Stop CPR, basic care, consult the EOC Clinician, transport and notify", "Give a shock"], answer: 1,
      why: "Return of signs of life: stop CPR; basic care; consult EOC Clinician; transport and notify receiving facility. If arrest re-occurs, recommence protocol." },
    { scope: "ar", q: "Signs of life return. What does CPP-043-AR list?", options: ["Cease CPR, basic care, consult the EOC Clinician if not already done", "Keep compressing", "Give a shock"], answer: 0,
      why: "CPP-043-AR: cease CPR; basic care; if not already done, consult EOC Clinician; if cardiac arrest re-occurs, recommence protocol." },
    { q: "Once a child's resuscitation has started, what generally happens?", options: ["It stops after 10 minutes", "It should generally continue to hospital", "The family decides"], answer: 1,
      why: "If paediatric resuscitation is commenced, it should generally be continued to hospital." },
    { q: "Who do you consult before stopping a child's resuscitation?", options: ["No one", "The EOC Clinician, for advice", "The parents"], answer: 1,
      why: "To cease resuscitation, consult with the EOC Clinician for advice." }
  ],

  practical: {
    title: "Practical: breaths that work",
    intro: "Optional. In pairs, at the station, on a child or toddler manikin. The lead instructor can swap in a different activity.",
    equipment: ["A child or toddler manikin", "Child BVM with masks in several sizes", "OPAs and suction", "An AED trainer with pads", "A training i-gel size 2 (AO)"],
    steps: [
      { t: "The seal", text: "Pick the mask that covers the mouth and nose. Two hands on the mask if you can; watch the chest rise with each breath." },
      { t: "30:2", text: "Two minutes of 30:2 with a short pause for each pair of breaths. Partner counts the hands-off time." },
      { t: "The pads", text: "Place AED trainer pads front and back on the manikin without stopping compressions for long." },
      { t: "The i-gel (AO)", text: "Size it, insert it, and keep pausing for the breaths." }
    ],
    good: ["Chest rise with every breath", "30:2 with short pauses", "Front and back pads", "The EOC Clinician called early"],
    note: "Suggested activities written for training. Never do compressions or insert an airway on a person. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Paediatric Arrest; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Paediatric Arrest; Roadside to Resus\" episode (May 2018) follows a child's cardiac arrest from the scene to hospital. Optional listening. It reflects UK practice, so where it differs from CPP-043-AO, follow the protocol.",
    link: "https://theresusroom.libsyn.com/paediatric-arrest-roadside-to-resus",
    linkLabel: "Open the Resus Room paediatric arrest episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Drowning; Roadside to Resus (May 2019)", href: "https://theresusroom.libsyn.com/drowning-roadside-to-resus" }
  ],

  /* ---------- Ambulance Responder version (CPP-043-AR v1.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [["CPP-043-AO", "CPP-043-AR"], ["CPP-002-AO", "CPP-028-AR"]],
    subtitle: "Ambulance Responder microlearning",
    lead: "Most children's cardiac arrests start as a breathing problem, so good breaths matter as much as good compressions. This version covers the Ambulance Responder protocol for neonates, infants and children up to 14: no signs of life, CPR 30:2, the AED and pad placement, the early EOC Clinician consult, return of signs of life, and why a child's resuscitation generally continues to hospital.",
    protocol: { code: "CPP-043-AR", name: "Cardiac Arrest (Paediatric) - AR", version: "1.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CPPRO-020", name: "i-gel Supraglottic Airway", version: "v1.1 (28 April 2020)" }] },
    relatedCodes: ["CPP-043-AO", "CPP-002-AO"],
    footerNotes: ["CPP-043-AR v1.0 dates from January 2019 and shows no review date. It does not mention an SGA; the i-gel for ARs follows the lead instructor's rule for cardiac arrest (29 Nov 2026), to be confirmed for children.",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-043-AO). The AR protocol (CPP-043-AR) is the same for CPR 30:2, the AED, the pads and the early consult. It does not mention an SGA, and when signs of life return it says: cease CPR, basic care, and consult the EOC Clinician if not already done." }
  }
};

window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  intro: "Answer the questions about where you are in the resuscitation to see the next steps in CPP-043-AR."
});
