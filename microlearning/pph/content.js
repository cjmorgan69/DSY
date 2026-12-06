/* Primary Postpartum Haemorrhage - AO microlearning, with an Ambulance Responder version (?scope=ar). Content only: the
   layout lives in ../shared/module.js. Sources: SAAS CPP-053-AO Primary Postpartum Haemorrhage - AO v5.2 (22 January
   2025, exported 31.08.2026); CPPRO-023 Assessment and Management of the Fundus v1.0 (5 July 2019; application AO, P,
   ICP); CPP-060-AR Pregnancy and Birth - AR (its Postpartum Haemorrhage lines); CTL-128 Obstetric Aide-memoire (bleeding
   limits). There is no AR PPH protocol and CPPRO-023 does not list ARs, so the AR version follows CPP-060-AR (consult,
   clinical support) and basic care. Carbetocin: CPP-053-AO v5.2's version note says "Added consult for carbetocin" but
   the protocol steps do not mention it, and the SAAS app's dose table (DMO-040) lists it for paramedics and above
   (100 microg IM, adult 16 years or more, single dose). Owner's ruling (6 Dec 2026): AOs may give carbetocin on EOC
   Clinician consult. External abdominal aortic compression (CPPRO-024) is paramedic and ICP only, so it is not here.
   Built 6 Dec 2026, AO and AR from the start. Points marked DSY are training notes for the owner's review. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Postpartum haemorrhage",
  subtitle: "Ambulance Officer microlearning",
  headline: "Find the fundus, rub it until it's firm, and get help early: primary PPH after a birth",
  lead: "Most births are followed by a little bleeding that settles. Sometimes it doesn't. This module covers the AO protocol for primary postpartum haemorrhage: what counts as PPH, the four Ts, the fundus, tears and the bladder, skin to skin, the consult and carbetocin, and when to go now.",
  minutes: 20,

  protocol: {
    code: "CPP-053-AO", name: "Primary Postpartum Haemorrhage - AO", version: "5.2 (22 January 2025)", exported: "31 August 2026",
    also: [{ code: "CPPRO-023", name: "Assessment and Management of the Fundus", version: "1.0 (5 July 2019)" },
           { code: "CTL-128", name: "Obstetric Aide-memoire", version: "1.0" }]
  },
  relatedCodes: ["CPP-053-AO", "CPP-059-AO"],
  footerNotes: ["CPP-053-AO v5.2 (January 2025) shows no review date. CPPRO-023 is from July 2019. Check the SAAS Clinical app for any newer version.",
    "Carbetocin: the protocol's version note says a consult for carbetocin was added, but the steps don't mention it and the SAAS app lists it for paramedics. Lead instructor's ruling (6 Dec 2026): AOs may give it on EOC Clinician consult.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 25 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "2 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The kit", time: "3 min", text: "Find the combines and pads, the zip-lock bag and biohazard bags, and the Pregnancy RDR chart (CTL-065)." },
      { t: "Work the scenarios", time: "7 min", text: "Open the PPH checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "7 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "6 min", text: "On a birthing manikin or a partner (clothed): find the fundus with a cupped hand and say what you feel for." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Postpartum haemorrhage: what AOs need to know" },

  intro: [
    "Primary postpartum haemorrhage (PPH) is a blood loss of 500 mL or more per vagina in the first 24 hours after a vaginal birth. Assessing it is dynamic and ongoing (CPP-053-AO).",
    "It can happen very quickly. A drop in blood pressure is a very late and ominous sign: judge the circulation by peripheral perfusion and pulse rate.",
    "Fundal massage until a contraction is felt (then hands off), and early clinical support or rapid transport, are the main treatments."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "Is it PPH?", tone: "warn", check: { q: "Ten minutes after the placenta, a steady trickle of blood keeps running onto the pads. Only about 300 mL so far. PPH?", a: "Treat it as PPH. CTL-128: more than 500 mL, a continual trickle, or abnormal observations without visible blood all mean PPH. Not all blood loss is visible." }, items: [
      "500 mL or more per vagina in the first 24 hours after a vaginal birth (CPP-053-AO)",
      "Also a continual trickle, or abnormal observations without external blood: concealed bleeding (CTL-128)",
      "Not all blood loss may be visible: keep reassessing, observed or by clinical signs",
      "Two thirds of women who have a PPH have no risk factors. Prehospital births are often quick, with a physiological third stage: both raise the risk of a floppy uterus"
    ] },
    { title: "The four Ts", tiles: true, steps: [
      { t: "Tone (70%)", text: "The uterus doesn't contract. The most common cause." },
      { t: "Trauma (20%)", text: "Tears of the genital tract." },
      { t: "Tissue (10%)", text: "Retained placenta or membranes." },
      { t: "Thrombin (< 1%)", text: "Clotting problems." }
    ] },
    { scope: "ao", title: "What AOs do", tone: "good", steps: [
      { t: "Basic care, keep mother and newborn warm", text: "Reassess blood loss again and again." },
      { t: "Activate clinical support early" },
      { t: "Consult the EOC Clinician", text: "They may involve a SAAS Medical Practitioner or the SA Perinatal Advice Line." },
      { t: "The fundus (CPPRO-023)", text: "Explain and get consent. Cupped hand about 2 cm above the umbilicus. Soft or boggy: firm circular massage until it firms, then hands off." },
      { t: "The labia and perineum", text: "Explain and get consent. Bleeding from tears: direct pressure." },
      { t: "Empty the bladder", text: "A full bladder pushes the fundus aside. Don't stand or walk her: she may be volume depleted." },
      { t: "Skin to skin", text: "If both are well enough: keeps the baby warm and releases oxytocin. Breastfeeding if she wants; no need to force it." }
    ] },
    { scope: "ar", title: "What ARs do (CPP-060-AR)", tone: "good", steps: [
      { t: "Basic care, keep mother and newborn warm", text: "Reassess blood loss again and again; birthing parent observations." },
      { t: "Consult the EOC Clinician" },
      { t: "Request clinical support" },
      { t: "Abnormal observations but no external bleeding", text: "Suspect concealed bleeding: consult the EOC Clinician." },
      { t: "Bladder and skin to skin", text: "Encourage her to empty her bladder without standing or walking her; skin to skin if both are well." }
    ] },
    { scope: "ao", title: "Carbetocin: on consult", check: { q: "The fundus keeps going soft despite massage. Can an AO give carbetocin?", a: "Only on EOC Clinician consult (lead instructor's ruling, 6 Dec 2026): 100 microg IM, single dose, adults 16 years or more." }, items: [
      "Carbetocin 100 microg IM, a single dose, for an adult (16 years or more): only on EOC Clinician consult (lead instructor's ruling; SAAS app DMO-040)",
      "The EOC Clinician checks the contraindications and precautions with you",
      "Massage and clinical support still come first"
    ] },
    { title: "Severe: go now", tone: "no", items: [
      "Loss of radial pulses and an altered GCS: severe haemorrhage",
      "If not already done, consult the EOC Clinician",
      "Rapid extrication and transport; notify the receiving facility",
      "Mother and newborn may need to travel separately for safety"
    ] },
    { title: "In every case", items: [
      "Transport, and notify the receiving facility; make sure the right resources are there",
      "All blood-soaked items go to hospital for weighing; the placenta (if delivered) in a separate biohazard bag",
      "Delayed extrication or transport: early clinical support and MedSTAR (through the EOC Clinician)"
    ] }
  ],

  tool: {
    check: { q: "Placenta out 15 minutes ago. About 600 mL on the pads, fundus soft, HR 118, radial pulse present, GCS 15. What first?", a: "PPH, most likely Tone. Consult the EOC Clinician, activate clinical support, massage the fundus until it firms (then hands off), check for tears, empty the bladder, transport and notify." },
    title: "PPH checker",
    intro: "Answer the questions about the birthing parent to see the next steps in CPP-053-AO.",
    fields: [
      { id: "loss", type: "choice", label: "Blood loss since the birth", options: [
        { value: "small", label: "Under 500 mL and settling" },
        { value: "big", label: "500 mL or more" },
        { value: "trickle", label: "A continual trickle" },
        { value: "hidden", label: "Little visible, but abnormal observations" } ] },
      { id: "fundus", type: "choice", label: "The fundus", options: [
        { value: "firm", label: "Firm, like a tennis ball" },
        { value: "soft", label: "Soft or boggy" },
        { value: "none", label: "Can't find it" },
        { value: "baby", label: "Another baby may still be inside" } ] },
      { id: "tear", type: "yesno", label: "Bleeding from a tear on the labia or perineum?", optional: true },
      { id: "shock", type: "yesno", label: "Radial pulses lost and GCS altered?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", acts = [], why = [], alerts = [], tone = "warn", head;
      var pph = v.loss === "big" || v.loss === "trickle" || v.loss === "hidden";
      if (v.shock) {
        return { tone: "no", headline: "Severe haemorrhage: go now", why: ["Radial pulses lost and GCS altered"],
          alerts: alerts,
          actions: ["If not already done, consult the EOC Clinician", "Rapid extrication and transport", "Notify the receiving facility", AR ? "Request clinical support" : "Fundal massage on the way if the fundus is soft (CPPRO-023)"] };
      }
      if (!pph) {
        return { tone: "good", headline: "Not PPH yet: keep watching", why: ["Blood loss under 500 mL and settling"],
          actions: ["Reassess blood loss and observations again and again", AR ? "Birthing parent observations; consult the EOC Clinician if anything changes" : "Know where the fundus is: firm means minimal palpation, hands off (CPPRO-023)", "Encourage her to empty her bladder", "Skin to skin; keep both warm"] };
      }
      why.push(v.loss === "big" ? "500 mL or more" : v.loss === "trickle" ? "A continual trickle" : "Abnormal observations without visible blood");
      head = v.loss === "hidden" ? "Suspect PPH with concealed bleeding" : "Primary postpartum haemorrhage";
      tone = "no";
      acts.push("Consult the EOC Clinician" + (AR ? "" : " (they may involve a SAAS Medical Practitioner or the SA Perinatal Advice Line)"));
      acts.push(AR ? "Request clinical support" : "Activate clinical support early");
      if (v.fundus === "baby") {
        alerts.push("No fundal massage until every baby is born (CPPRO-023). Consult the EOC Clinician now.");
      } else if (v.fundus === "soft") {
        why.push("Soft fundus: likely Tone");
        acts.push(AR ? "Tell the EOC Clinician the fundus feels soft" : "Explain and get consent; massage the fundus with a cupped hand, firm circles, until it firms, then hands off");
        if (!AR) acts.push("Still soft despite massage: ask the EOC Clinician about carbetocin 100 microg IM (lead instructor's ruling: AO on consult)");
      } else if (v.fundus === "none") {
        acts.push(AR ? "Encourage her to empty her bladder (a full bladder hides the fundus)" : "Don't keep palpating; encourage her to empty her bladder (a full bladder hides the fundus); keep reassessing");
      } else if (v.fundus === "firm") {
        why.push("Firm fundus: look for another cause (Trauma, Tissue, Thrombin)");
        acts.push(AR ? "Minimal handling of the abdomen" : "Firm fundus: minimal palpation, hands off");
      }
      if (v.tear) { why.push("Bleeding from a tear: Trauma"); acts.push("Explain and get consent; direct pressure on the bleeding tear"); }
      acts.push("Don't stand or walk her; empty the bladder where safe", "Keep mother and newborn warm; skin to skin if both are well", "Transport and notify; take every blood-soaked item and the placenta (separate bag)");
      return { tone: tone, headline: head, why: why, alerts: alerts, actions: acts,
        note: "A drop in blood pressure is a very late sign. Watch the pulse rate and peripheral perfusion (" + (AR ? "CPP-060-AR, CPP-053-AO" : "CPP-053-AO") + ")." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Settling", text: "About 250 mL, fundus firm, obs normal.", values: { loss: "small", fundus: "firm" } },
      { title: "Soft fundus", text: "600 mL on the pads, the fundus feels soft and high.", values: { loss: "big", fundus: "soft" } },
      { title: "Firm but bleeding", text: "A continual trickle, fundus firm, bleeding from a perineal tear.", values: { loss: "trickle", fundus: "firm", tear: true } },
      { title: "Quiet and pale", text: "Little blood on the pads, but HR 124 and cool, pale skin.", values: { loss: "hidden", fundus: "none" } },
      { title: "Twins?", text: "Heavy bleeding, and the abdomen still feels big.", values: { loss: "big", fundus: "baby" } },
      { title: "Going off", text: "1 litre lost, no radial pulse, confused.", values: { loss: "big", fundus: "soft", shock: true } }
    ]
  },

  referenceTitle: "The fundus, and the four Ts",
  reference: [
    { scope: "ao", title: "Assessing the fundus (CPPRO-023)", items: [
      "Assess the fundus for location and firmness in every woman after the birth",
      "Explain and get consent. Cup your hand and curve your fingers into the abdomen about 2 cm above the umbilicus",
      "Firm, like a tennis ball: minimal palpation, hands off. Massage can make a firm fundus boggy",
      "Can't find it: stop palpating for now; keep assessing for PPH; a full bladder can displace it",
      "No fundal massage until every baby is born"
    ] },
    { scope: "ao", title: "Massaging the fundus (CPPRO-023)", items: [
      "Not contracted, with signs of PPH: firm circular massage with a cupped hand until it firms, then hands off",
      "It may hurt: reassure, and consider simple pain relief. Pain should not stop massage when it is needed",
      "Keep massaging until contraction is felt; urgent transport at a lower speed may help you keep it up"
    ] },
    { title: "The four Ts (CPP-053-AO)", table: { head: ["Cause", "Share", "What it means"], rows: [
      ["Tone", "70%", "The uterus isn't contracting"],
      ["Trauma", "20%", "Genital tract tears"],
      ["Tissue", "10%", "Retained placenta or membranes, invasive placenta"],
      ["Thrombin", "< 1%", "Clotting problems"]
    ] } },
    { title: "Risk factors (CPP-053-AO)", items: [
      "Previous PPH, invasive placenta, pre-eclampsia, multiple pregnancy, obesity, previous caesarean, fever in labour",
      "Two thirds of women with a PPH have none of these",
      "Women are going home earlier after birth, and more stay home after a planned home birth: PPH can be a call to the house"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CPPRO-023 Assessment and Management of the Fundus (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-023%20Assessment%20and%20Management%20of%20the%20Fundus.pdf" },
    { label: "CTL-128 Obstetric Aide-memoire (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Obstetric%20Aide-memoire.pdf" }
  ],

  quiz: [
    { q: "What is primary postpartum haemorrhage?", options: ["Any bleeding after birth", "500 mL or more per vagina in the first 24 hours after a vaginal birth", "1 litre or more in the first week"], answer: 1,
      why: "Primary PPH is defined as a blood loss of 500 mL or more per vagina in the first 24 hours post vaginal delivery (CPP-053-AO)." },
    { q: "Which is the most common cause of PPH?", options: ["Trauma", "Tone: the uterus not contracting", "Thrombin"], answer: 1,
      why: "Lack of tone is the largest cause of primary PPH (70%)." },
    { q: "Why is the risk higher after a birth at home with an ambulance crew?", options: ["It isn't", "Births are often quick, with a physiological third stage", "Ambulances are cold"], answer: 1,
      why: "Prehospital births are often quick and also have a physiological third stage, both of which increase the risk of an atonic uterus." },
    { q: "Which sign is very late and ominous?", options: ["A fast pulse", "A drop in blood pressure", "Pale skin"], answer: 1,
      why: "A drop in BP is a very late and ominous sign. A more accurate assessment of the circulation should be based on peripheral perfusion and pulse rate." },
    { q: "How many women with a PPH have no risk factors?", options: ["Almost none", "About two thirds", "About one in ten"], answer: 1,
      why: "Two thirds of women who experience PPH have no identifiable risk factors." },
    { q: "Little blood is visible, but she is pale with a fast pulse. What do you suspect?", options: ["Nothing: no blood, no PPH", "PPH with concealed bleeding", "Fainting"], answer: 1,
      why: "Not all blood loss may be visible (CPP-053-AO). Abnormal parameters without external blood: PPH (CTL-128)." },
    { scope: "ao", q: "Where do you feel for the fundus?", options: ["At the pubic bone", "About 2 cm above the umbilicus, with a cupped hand", "Under the ribs"], answer: 1,
      why: "The fundus (top) of the uterus should be located approx. 2 cm above the maternal umbilicus by curving your fingers into the abdomen forming a cupped hand (CPPRO-023)." },
    { scope: "ao", q: "The fundus is soft and she is bleeding. What do you do?", options: ["Massage in firm circles until it firms, then hands off", "Press down hard and hold", "Leave it alone"], answer: 0,
      why: "Massage using cupped hand; continue in a firm circular motion until the fundus firms under your hand, then hands off (CPPRO-023)." },
    { scope: "ao", q: "Why only minimal palpation of a firm fundus?", options: ["It hurts", "Massage can make a firm fundus boggy and raise the bleeding risk", "It isn't needed"], answer: 1,
      why: "Massage can make a firm fundus become boggy and increase the risk of haemorrhage (CPPRO-023)." },
    { scope: "ao", q: "When must you not massage the fundus?", options: ["After the placenta", "Until every baby is born", "If she is breastfeeding"], answer: 1,
      why: "Contraindication: no fundal massage until all newborns are delivered (CPPRO-023)." },
    { q: "Bleeding from a perineal tear. What does the protocol say?", options: ["Pack it inside", "Explain, get consent, and apply direct pressure", "Ignore it"], answer: 1,
      why: "Assess external labia and perineum: explain procedure to patient and gain consent; control external haemorrhage from trauma/tears with direct pressure." },
    { q: "Why empty the bladder, and how?", options: ["Walk her to the toilet", "A full bladder can push the fundus aside; don't stand or walk her", "It isn't needed"], answer: 1,
      why: "Encourage patient to empty bladder: avoid walking or standing patient due to volume depletion. A full bladder may displace the fundus (CPPRO-023)." },
    { q: "Why skin to skin?", options: ["It keeps the baby warm and increases oxytocin", "It stops the bleeding straight away", "It is only for photos"], answer: 0,
      why: "Facilitate skin to skin contact, if mother and newborn are well enough: to keep newborn warm and increase maternal release of oxytocin." },
    { scope: "ao", q: "Carbetocin for an AO crew: when?", options: ["Never", "Only on EOC Clinician consult: 100 microg IM, single dose, adult", "For every birth"], answer: 1,
      why: "Lead instructor's ruling (6 Dec 2026): AOs may give carbetocin on EOC Clinician consult. SAAS app DMO-040: 100 microg IM, adult 16 years or more, single dose." },
    { scope: "ar", q: "PPH after a birth. What does CPP-060-AR say?", options: ["Massage the fundus", "Consult the EOC Clinician and request clinical support", "Wait and watch"], answer: 1,
      why: "CPP-060-AR Postpartum Haemorrhage: consult EOC Clinician; request clinical support." },
    { scope: "ar", q: "Abnormal observations after the birth, but no external bleeding. What then?", options: ["Reassure her", "Suspect PPH with concealed bleeding and consult the EOC Clinician", "Give fluids by mouth"], answer: 1,
      why: "If abnormal physiological parameters post childbirth with no external haemorrhage, suspect PPH with concealed haemorrhage, consult EOC Clinician (CPP-060-AR)." },
    { q: "Lost radial pulses and an altered GCS. What now?", options: ["Stay and keep assessing", "Consult if not already done, then rapid extrication and transport", "Wait for the paramedics"], answer: 1,
      why: "Severe haemorrhage with loss of radial pulses and altered GCS: if not already done, consult EOC Clinician; commence rapid extrication and transport." },
    { q: "What goes to hospital with her?", options: ["Nothing", "All blood-soaked items, and the placenta in a separate biohazard bag", "Only the placenta"], answer: 1,
      why: "All blood-soaked items should go with the patient to hospital for accurate weighing, including the placenta (if delivered) in a separate biohazard bag." }
  ],

  practical: {
    title: "Practical: find the fundus",
    intro: "Optional. In pairs, on a birthing manikin with a soft uterus insert, or a willing partner (clothed, for the landmarks only). The lead instructor can swap in a different activity.",
    equipment: ["A birthing manikin (or a partner, clothed)", "Combines and pads, a measuring jug or a soaked-pad guide", "A biohazard bag and a zip-lock bag", "A watch"],
    steps: [
      { t: "Explain and get consent", text: "Say what you're about to do and why, in plain words." },
      { t: "Find it", text: "Cupped hand, fingers curved in, about 2 cm above the umbilicus." },
      { t: "Soft?", text: "Firm circles until it firms under your hand, then hands off." },
      { t: "Look and say", text: "Check the pads and the perineum; estimate the loss out loud." },
      { t: "The call", text: "Tell your partner (as the EOC Clinician) what you have, what you've done, and what you need." }
    ],
    good: ["Consent first", "Right place, cupped hand", "Massage until firm, then hands off", "Loss estimated and said", "Consult and clinical support asked for early"],
    note: "Suggested activities written for training. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: Maternal Emergencies; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"Maternal Emergencies; Roadside to Resus\" episode (March 2021) includes bleeding after birth. Optional listening. It reflects UK practice, so where it differs from CPP-053-AO, follow the protocol.",
    link: "https://theresusroom.libsyn.com/maternal-emergencies-roadside-to-resus",
    linkLabel: "Open the Resus Room maternal emergencies episode"
  },

  /* ---------- Ambulance Responder version (no AR PPH protocol: CPP-060-AR's PPH lines and basic care) ---------- */
  ar: {
    replace: [],
    subtitle: "Ambulance Responder microlearning",
    lead: "Most births are followed by a little bleeding that settles. Sometimes it doesn't. There is no AR protocol for postpartum haemorrhage: CPP-060-AR says consult the EOC Clinician and request clinical support. This version covers what PPH looks like, the four Ts, what an AR crew does, and when to go now.",
    protocol: { code: "CPP-060-AR", name: "Pregnancy and Birth - AR (Postpartum Haemorrhage)", version: "current", exported: "31 August 2026",
      also: [{ code: "CPP-053-AO", name: "Primary Postpartum Haemorrhage - AO (for recognition)", version: "5.2 (22 January 2025)" },
             { code: "CTL-128", name: "Obstetric Aide-memoire", version: "1.0" }] },
    relatedCodes: ["CPP-053-AO", "CPP-059-AO"],
    footerNotes: ["No AR protocol for PPH. CPP-060-AR: consult the EOC Clinician and request clinical support; abnormal observations with no external bleeding, suspect concealed PPH and consult. Fundal massage (CPPRO-023) lists AOs, paramedics and ICPs, not ARs; carbetocin is not at AR level.",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-053-AO). For ARs the recognition is the same: 500 mL or more, a continual trickle, or abnormal observations, and a falling blood pressure is a late sign. ARs consult the EOC Clinician and request clinical support (CPP-060-AR); fundal massage and carbetocin are AO steps." },
    practical: {
      title: "Practical: the PPH call",
      intro: "Optional. In pairs. The lead instructor can swap in a different activity.",
      equipment: ["Combines and pads, a soaked-pad guide", "A phone for the call", "The Pregnancy RDR chart (CTL-065)"],
      steps: [
        { t: "Estimate", text: "Look at the soaked pads and estimate the loss out loud." },
        { t: "The obs", text: "Pulse rate and skin first: a falling BP is a late sign." },
        { t: "The call", text: "Tell your partner (as the EOC Clinician) what you have, and ask for clinical support." },
        { t: "Warm and still", text: "Keep her lying down and warm; skin to skin if both are well." }
      ],
      good: ["Loss estimated and said", "Pulse and perfusion checked", "Consult and clinical support early", "Didn't stand or walk her"],
      note: "Suggested activities written for training. Check them with your lead instructor."
    }
  }
};

window.MODULE.ar.intro = [window.MODULE.intro[0], window.MODULE.intro[1],
  "For an AR crew: consult the EOC Clinician and request clinical support early (CPP-060-AR), keep her lying down and warm, and keep reassessing."];
window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  check: { q: "Placenta out 15 minutes ago. About 600 mL on the pads, HR 118, radial pulse present, GCS 15. What first?", a: "PPH. Consult the EOC Clinician and request clinical support (CPP-060-AR), keep her lying down and warm, direct pressure on any bleeding tear, keep reassessing, and transport as advised." },
  intro: "Answer the questions about the birthing parent to see the next steps for an AR crew (CPP-060-AR)."
});
