/* Not starting CPR (Non-Initiation of CPR) - AO microlearning, with an Ambulance Responder version (?scope=ar). Content
   only: the layout lives in ../shared/module.js. Sources: SAAS CPP-020-AO Non-Initiation of CPR (Cardiopulmonary
   Resuscitation) - AO v3.0 (8 December 2016) and CPP-040-AR v2.0 (4 January 2019), both exported 31.08.2026 (no review
   date shown; the AO version is nearly ten years old); CTL-067 Consent to Medical Treatment and Healthcare; CTL-059
   Declaration of Life Extinct (Statement for PCR). Owner's choices (1 Dec 2026): the AO crew consults the EOC Clinician
   when CPR is not started, and does not declare life extinct; the crew requests SAPOL attendance, SAPOL take over the
   scene after speaking with the crew, contact the GP about a cause of death and organise the funeral director with the
   family. Nothing clinical here goes beyond those documents; points marked DSY are training notes for the owner's review. */
window.MODULE = {
  flow: true,
  draft: false,
  title: "Not starting CPR",
  subtitle: "Ambulance Officer microlearning",
  headline: "When CPR may not be appropriate, the consult, and what happens next",
  lead: "Not every cardiac arrest should be resuscitated. This module covers the AO protocol: the patient's wishes, obvious signs of death, a long arrest with no CPR, safety and triage, when to be careful, the EOC Clinician consult, the family, and handing over to the police.",
  minutes: 20,

  protocol: {
    code: "CPP-020-AO", name: "Non-Initiation of CPR (Cardiopulmonary Resuscitation) - AO", version: "3.0 (8 December 2016)", exported: "31 August 2026",
    also: [{ code: "CTL-067, CTL-059", name: "Consent to Medical Treatment and Healthcare, Declaration of Life Extinct (Statement for PCR)", version: "current" }]
  },
  relatedCodes: ["CPP-020-AO", "CPP-002-AO"],
  footerNotes: ["CPP-020-AO v3.0 dates from December 2016 and shows no review date. Check the SAAS Clinical app for any newer version.",
    "What happens after (the EOC Clinician consult for AOs, SAPOL, the GP and the funeral director) is the lead instructor's local process (1 Dec 2026), not part of the protocol.",
    "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],

  session: {
    intro: "For a team-led session. Allow about 25 minutes. Everyone works through the page on their own device, then discusses together.",
    steps: [
      { t: "Watch the intro video", time: "3 min", text: "Then read the key points together, taking turns to read one box each." },
      { t: "The four groups", time: "5 min", text: "Name one real example of each group from your own jobs, without names or places." },
      { t: "Work the scenarios", time: "7 min", text: "Open the checker. Decide the answer as a group before pressing the button." },
      { t: "Knowledge check", time: "5 min", text: "Everyone does it alone. Discuss any question people got wrong." },
      { t: "Optional practical", time: "5 min", text: "Practise the words: telling a family, and the call to the EOC Clinician." }
    ]
  },

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Not starting CPR: what AOs need to know" },

  intro: [
    "CPR may not be an appropriate clinical intervention in some patients who present with cardiac arrest, particularly in cases of obvious or irretrievable deaths (CPP-020-AO).",
    "Where appropriate, respect the patient's end of life wishes when they are in the terminal phase of a terminal illness, or have a documented Advance Care Directive (ACD).",
    "The protocol lists the situations in four groups: the patient's wishes, obvious signs of death, no signs of life with no resuscitation, and resourcing and safety."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "The patient's wishes", check: { q: "His daughter, who is his substitute decision maker, says he did not want resuscitation. Is that one of the protocol's situations?", a: "Yes. A person able to provide consent (a substitute decision maker, prescribed relative or person responsible) makes the patient's wishes known." }, items: [
      "The patient has an ACD requesting no resuscitation, or a previous valid instrument (for example a Medical Power of Attorney)",
      "The patient has made their wishes known that resuscitation is not desired (for example an advance care plan)",
      "A person able to provide consent makes the patient's wishes known (a substitute decision maker, prescribed relative, person responsible) (CTL-067)"
    ] },
    { title: "Obvious signs of death", tone: "warn", items: [
      "Rigor mortis is present: exercise caution with victims of lightning strike, drowning or hypothermia",
      "Clear and unmistakable dependent lividity (blood pooling)",
      "Injuries incompatible with life: for example decapitation, incineration, decomposition or overwhelming multiple trauma"
    ] },
    { title: "No signs of life, no resuscitation", items: [
      "Pulseless, not breathing, fixed dilated pupils, and unresponsive for more than 30 minutes",
      "AND no CPR before SAAS arrived. If someone has been doing CPR, this one does not apply"
    ] },
    { title: "Resourcing and safety", items: [
      "CPR would put the crew at significant risk of injury from environmental hazards",
      "Triage at an emergency (for example a multi-casualty incident) has decided the resources are better used elsewhere"
    ] },
    { scope: "ao", title: "Then: the consult", tone: "good", check: { q: "You've found clear rigor mortis and lividity. Do you declare life extinct?", a: "No. The AO crew consults the EOC Clinician and records what was found and the advice. Declaring life extinct is not an AO task (lead instructor, 1 Dec 2026)." }, items: [
      "If CPR is not started, consult the EOC Clinician (lead instructor, 1 Dec 2026: CPP-020-AO has no consult line, but the AR protocol does)",
      "The AO does not declare life extinct. Record in the PCR what you found, the times, and the EOC Clinician's advice (lead instructor)",
      "If in doubt, start CPR and follow the cardiac arrest protocol (CPP-002-AO); you can consult to stop later (DSY)"
    ] },
    { scope: "ar", title: "Then: the consult", tone: "good", check: { q: "You decide CPR is not appropriate. What does CPP-040-AR say next?", a: "If CPR is not initiated, consult the EOC Clinician for advice." }, items: [
      "If CPR is not initiated, consult the EOC Clinician for advice (CPP-040-AR)",
      "Do not declare life extinct. Record in the PCR what you found, the times, and the EOC Clinician's advice (lead instructor, 1 Dec 2026)",
      "If in doubt, start CPR and follow the cardiac arrest protocol (CPP-028-AR); you can consult to stop later (DSY)"
    ] },
    { title: "What happens next (local process)", tiles: true, steps: [
      { t: "Request SAPOL", text: "The crew asks for police attendance (lead instructor, 1 Dec 2026)." },
      { t: "Hand over to SAPOL", text: "SAPOL speak with the crew, then take over the scene." },
      { t: "The GP", text: "SAPOL contact the GP to see whether a cause of death will be given." },
      { t: "Funeral director", text: "SAPOL organise the funeral director in consultation with the family." },
      { t: "The family", text: "Plain words, a quiet place, and stay until SAPOL arrive (DSY)." }
    ] }
  ],

  tool: {
    check: { q: "A man has been found pulseless and not breathing, but no one knows how long ago. Is the 30-minute rule met?", a: "Not unless he has been unresponsive for more than 30 minutes with no CPR. If you can't tell, look for the other signs, or start CPR (DSY)." },
    title: "Start CPR or not? checker",
    intro: "Tick what you find to see whether CPP-020-AO lists it as a situation where CPR may not be appropriate.",
    fields: [
      { id: "wishes", type: "choice", label: "The patient's wishes", options: [
        { value: "none", label: "None known" },
        { value: "acd", label: "An ACD or other valid instrument requesting no resuscitation" },
        { value: "stated", label: "The patient made it known (e.g. an advance care plan)" },
        { value: "sdm", label: "A person able to consent (SDM, person responsible) tells you" },
        { value: "doubt", label: "Someone says so, but you're unsure it's valid or about this" } ] },
      { id: "rigor", type: "yesno", label: "Rigor mortis present?" },
      { id: "lividity", type: "yesno", label: "Clear and unmistakable dependent lividity?" },
      { id: "injury", type: "yesno", label: "Injuries incompatible with life?" },
      { id: "long", type: "yesno", label: "Pulseless, not breathing, fixed dilated pupils, unresponsive more than 30 minutes, and no CPR before you arrived?" },
      { id: "danger", type: "yesno", label: "Would CPR put the crew at significant risk from environmental hazards?" },
      { id: "triage", type: "yesno", label: "Has triage at an emergency directed the resources elsewhere?", optional: true },
      { id: "caution", type: "yesno", label: "Lightning strike, drowning or hypothermia?", optional: true }
    ],
    evaluate: function (v) {
      var AR = window.MODULE_SCOPE === "ar", code = AR ? "CPP-040-AR" : "CPP-020-AO", cpr = AR ? "CPP-028-AR" : "CPP-002-AO";
      var why = [], alerts = [], acts = [];
      if (v.wishes === "acd") why.push("The patient has an ACD requesting no resuscitation, or a previous valid instrument");
      if (v.wishes === "stated") why.push("The patient has made their wishes known that resuscitation is not desired");
      if (v.wishes === "sdm") why.push("A person able to provide consent makes the patient's wishes known (CTL-067)");
      var death = [];
      if (v.rigor) death.push("rigor mortis");
      if (v.lividity) death.push("clear and unmistakable dependent lividity");
      if (v.injury) death.push("injuries incompatible with life");
      if (death.length) why.push("Obvious signs of death: " + death.join(", "));
      if (v.long) why.push("No signs of life for more than 30 minutes with no CPR before SAAS arrival");
      if (v.danger) why.push("CPR would put the crew at significant risk of injury");
      if (v.triage) why.push("Triage at an emergency has directed the resources elsewhere");
      if (v.caution && v.rigor) alerts.push("Rigor mortis with lightning strike, drowning or hypothermia: exercise caution (" + code + "). If in doubt, start CPR and consult (DSY).");
      if (v.caution && !v.rigor) alerts.push("Lightning strike, drowning or hypothermia: the protocol's caution is about rigor mortis in these patients. " + (AR ? "Hypothermia: CPP-032-AR." : "Hypothermia: CPP-019-AO."));
      if (v.wishes === "doubt") alerts.push("Unsure the wishes are valid or apply: start CPR (" + cpr + ") and consult the EOC Clinician straight away (DSY).");
      if (!why.length) {
        return { tone: "no", headline: "None of the situations: start CPR", why: ["No situation from " + code + " has been found"],
          alerts: alerts, actions: ["Follow the cardiac arrest protocol (" + cpr + "): compressions at 110, the AED, request clinical support", "If you find something later (an ACD, signs of death), consult the EOC Clinician"] };
      }
      if (v.caution && v.rigor && why.length === 1 && death.length === 1) {
        return { tone: "warn", headline: "Rigor mortis, but caution: consult the EOC Clinician", why: why, alerts: alerts,
          actions: ["Exercise caution in the assessment (lightning strike, drowning or hypothermia)", "Look for the other signs: lividity, injuries, how long since last seen",
            "If in doubt, start CPR (" + cpr + ") and consult the EOC Clinician (DSY)"] };
      }
      acts.push("Do not start CPR", "Consult the EOC Clinician for advice" + (AR ? " (" + code + ")" : " (lead instructor's rule for AOs)"),
        "Do not declare life extinct: record what you found, the times and the advice in the PCR",
        "Request SAPOL attendance; care for the family until they arrive (local process)");
      return { tone: v.wishes === "doubt" ? "warn" : "good", headline: "CPR may not be appropriate: consult the EOC Clinician", why: why, alerts: alerts, actions: acts,
        note: "CPR may not be an appropriate clinical intervention in these situations (" + code + "). The EOC Clinician advises." };
    },
    disclaimer: "Training aid only. Use the current protocol, the SAAS Clinical app and the EOC Clinician for real patients.",
    scenariosNote: "Examples written for training. Decide your answer before pressing the button.",
    scenarios: [
      { title: "Cold and stiff", text: "Found in bed in the morning: stiff jaw and limbs, purple blotches on his back.", values: { wishes: "none", rigor: true, lividity: true, injury: false, long: false, danger: false } },
      { title: "The ACD", text: "His wife hands you his Advance Care Directive: no resuscitation.", values: { wishes: "acd", rigor: false, lividity: false, injury: false, long: false, danger: false } },
      { title: "Still warm", text: "Collapsed 10 minutes ago, warm, no papers, no one knows his wishes.", values: { wishes: "none", rigor: false, lividity: false, injury: false, long: false, danger: false } },
      { title: "A neighbour says so", text: "A neighbour says \"he wouldn't want this\". No papers.", values: { wishes: "doubt", rigor: false, lividity: false, injury: false, long: false, danger: false } },
      { title: "Pulled from the dam", text: "Stiff limbs, but pulled from very cold water.", values: { wishes: "none", rigor: true, lividity: false, injury: false, long: false, danger: false, caution: true } },
      { title: "Power lines", text: "A man under a fallen live power line, no signs of life.", values: { wishes: "none", rigor: false, lividity: false, injury: false, long: false, danger: true } }
    ]
  },

  referenceTitle: "Who can speak for the patient, and the record",
  reference: [
    { title: "Consent (CTL-067), in short", items: [
      "An ACD can appoint a Substitute Decision-Maker (SDM) and hold instructions. Relevant refusals of health care in it are binding",
      "Without an ACD, a Person Responsible may consent for the patient (CTL-067 lists who, in legal order)",
      "Unsure whether a document or person is valid or applies? Consult the EOC Clinician (DSY)"
    ] },
    { title: "Declaration of life extinct (CTL-059)", items: [
      "CTL-059 is the wording for the PCR when a clinician declares life extinct",
      "AOs and ARs do not declare life extinct (lead instructor, 1 Dec 2026). Record what you found and the EOC Clinician's advice"
    ] },
    { title: "What to record (DSY)", items: [
      "Time called, time on scene, when the patient was last seen well and who found them",
      "What you found: response, breathing, pulse, pupils, skin, rigor, lividity, injuries",
      "Any ACD or other document, and who made the patient's wishes known",
      "The EOC Clinician's advice and the time; when SAPOL arrived and who took over"
    ] }
  ],
  links: [
    { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
    { label: "CTL-067 Consent to Medical Treatment and Healthcare (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Consent%20to%20Medical%20Treatment%20and%20Healthcare.pdf" },
    { label: "CTL-059 Declaration of Life Extinct (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Declaration%20of%20Life%20Extinct%20(Statement%20for%20PCR).pdf" }
  ],

  quiz: [
    { q: "What does the protocol say about CPR in some cardiac arrests?", options: ["It must always be started", "It may not be an appropriate clinical intervention", "It is only for children"], answer: 1,
      why: "CPR may not be an appropriate clinical intervention in some patients who present with cardiac arrest, particularly in cases of obvious or irretrievable deaths." },
    { q: "Which of these is a patient-wishes situation in the protocol?", options: ["The family is upset", "An ACD requesting no resuscitation", "The patient is over 80"], answer: 1,
      why: "The patient has an ACD requesting no resuscitation, or a previous valid instrument such as a Medical Power of Attorney." },
    { q: "Who else can make the patient's wishes known?", options: ["Any bystander", "A person able to provide consent: SDM, prescribed relative, person responsible", "Only a doctor"], answer: 1,
      why: "A person able to provide consent makes the patient's wishes known, e.g. substitute decision maker, prescribed relative, person responsible." },
    { q: "Which is an obvious sign of death in CPP-020-AO?", options: ["Cold hands", "Clear and unmistakable dependent lividity", "Dilated pupils alone"], answer: 1,
      why: "Obvious signs of death: rigor mortis, clear and unmistakable dependent lividity, injuries incompatible with life." },
    { q: "With rigor mortis, which patients need caution?", options: ["Elderly patients", "Lightning strike, drowning or hypothermia", "Patients on blood thinners"], answer: 1,
      why: "Rigor mortis is present: exercise caution in assessment of victims of lightning strike, drowning or hypothermia." },
    { q: "Which injuries count as incompatible with life?", options: ["A broken femur", "Decapitation, incineration, decomposition or overwhelming multiple trauma", "A head injury with bleeding"], answer: 1,
      why: "Injuries incompatible with life, e.g. decapitation, incineration, decomposition or overwhelming multiple trauma evident." },
    { q: "The 'no signs of life with no resuscitation' situation needs how long unresponsive?", options: ["More than 10 minutes", "More than 30 minutes", "More than 60 minutes"], answer: 1,
      why: "Pulseless, not breathing, fixed dilated pupils, and unresponsive for more than 30 minutes with no CPR prior to SAAS arrival." },
    { q: "A bystander has done CPR for 35 minutes. Does the 30-minute situation apply?", options: ["Yes", "No: it needs no CPR before SAAS arrival", "Only with an ACD"], answer: 1,
      why: "The situation is unresponsive more than 30 minutes WITH NO CPR prior to SAAS arrival. With CPR running, follow the cardiac arrest protocol." },
    { q: "Which is a resourcing and safety situation?", options: ["The crew is tired", "CPR would put the crew at significant risk of injury from environmental hazards", "The hospital is far away"], answer: 1,
      why: "CPR places crew at significant risk of injury due to environmental hazards; or triaging in an emergency has determined more appropriate use of resources." },
    { scope: "ao", q: "You don't start CPR. What does the AO crew do next (lead instructor's rule)?", options: ["Declare life extinct and leave", "Consult the EOC Clinician for advice", "Transport the patient"], answer: 1,
      why: "Lead instructor (1 Dec 2026): the AO crew consults the EOC Clinician. CPP-020-AO has no consult line; the AR protocol does." },
    { scope: "ar", q: "If CPR is not initiated, what does CPP-040-AR say?", options: ["Transport to hospital", "Consult the EOC Clinician for advice", "Nothing more"], answer: 1,
      why: "CPP-040-AR: if CPR not initiated consult EOC clinician for advice." },
    { q: "Does the AO or AR crew declare life extinct?", options: ["Yes, using CTL-059", "No: record the findings and the EOC Clinician's advice", "Only at night"], answer: 1,
      why: "Lead instructor (1 Dec 2026): the crew does not declare life extinct. CTL-059 is the statement a clinician who declares uses in the PCR." },
    { q: "Who takes over the scene after the crew has spoken with them?", options: ["The funeral director", "SAPOL", "The neighbour"], answer: 1,
      why: "Local process (lead instructor, 1 Dec 2026): the crew requests SAPOL attendance; SAPOL take over the scene after speaking with the crew." },
    { q: "Who contacts the GP about a cause of death?", options: ["The crew", "SAPOL", "The family must"], answer: 1,
      why: "Local process (lead instructor): SAPOL contact the GP to see if a cause of death will be given, then organise the funeral director in consultation with the family." },
    { q: "You can't tell whether the patient's wishes are valid or apply. What then (DSY)?", options: ["Don't start CPR", "Start CPR and consult the EOC Clinician", "Ask the neighbours"], answer: 1,
      why: "DSY teaching: when in doubt, start CPR (the cardiac arrest protocol) and consult. The EOC Clinician can advise you to stop." }
  ],

  practical: {
    title: "Practical: the words",
    intro: "Optional. In pairs, at the station. The lead instructor can swap in a different activity.",
    equipment: ["A phone (for the role-played EOC Clinician call)", "A printed sample ACD or a blank form", "The PCR tablet or a notepad"],
    steps: [
      { t: "What you found", text: "List the findings for a patient found dead in bed: response, breathing, pulse, pupils, skin, rigor, lividity." },
      { t: "The call", text: "Ring the 'EOC Clinician': what you found, the times, any ACD, and what you need." },
      { t: "Telling the family", text: "Sit down, plain words: \"I'm so sorry. He has died.\" Then silence; let them talk." },
      { t: "SAPOL", text: "Practise the short handover to the police officer: who, when found, what you found, the advice." }
    ],
    good: ["The findings in order, with times", "The word \"died\" used", "The family not left alone", "A clear handover to SAPOL"],
    note: "Suggested activities written for training. Check them with your lead instructor."
  },

  podcast: {
    title: "The Resus Room: End of Life Care; Roadside to Resus",
    summary: "The Resus Room is a UK emergency medicine podcast. Its \"End of Life Care; Roadside to Resus\" episode (September 2023, about 78 minutes) covers caring for dying patients and their families, legal documents and scope of practice. Optional listening. It reflects UK practice and law, so where it differs from CPP-020-AO and CTL-067, follow the SAAS documents.",
    link: "https://theresusroom.libsyn.com/end-of-life-care-roadside-to-resus",
    linkLabel: "Open the Resus Room end of life care episode"
  },
  furtherLinks: [
    { label: "The Resus Room: Cardiac Arrest; when to stop? (January 2017)", href: "https://theresusroom.libsyn.com/cardiac-arrest-when-to-stop" }
  ],

  /* ---------- Ambulance Responder version (CPP-040-AR v2.0): these keys replace the AO ones ---------- */
  ar: {
    replace: [["CPP-020-AO", "CPP-040-AR"], ["CPP-002-AO", "CPP-028-AR"], ["CPP-019-AO", "CPP-032-AR"]],
    subtitle: "Ambulance Responder microlearning",
    lead: "Not every cardiac arrest should be resuscitated. This version covers the Ambulance Responder protocol: the patient's wishes, obvious signs of death, a long arrest with no CPR, safety and triage, when to be careful, the EOC Clinician consult, the family, and handing over to the police.",
    protocol: { code: "CPP-040-AR", name: "Non-Initiation of CPR (Cardiopulmonary Resuscitation) - AR", version: "2.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CTL-067, CTL-059", name: "Consent to Medical Treatment and Healthcare, Declaration of Life Extinct (Statement for PCR)", version: "current" }] },
    relatedCodes: ["CPP-020-AO", "CPP-002-AO"],
    footerNotes: ["CPP-040-AR v2.0 dates from January 2019 and shows no review date. Its list is the same as the AO protocol's, plus: if CPR is not initiated, consult the EOC Clinician for advice.",
      "What happens after (SAPOL, the GP and the funeral director) is the lead instructor's local process (1 Dec 2026), not part of the protocol.",
      "The worked scenarios, the practical and the points marked DSY were written for training: check them with your lead instructor."],
    videoNote: { title: "Watching as an Ambulance Responder", tone: "warn",
      text: "The video follows the AO protocol (CPP-020-AO). The AR protocol (CPP-040-AR) lists the same situations, and adds one line: if CPR is not initiated, consult the EOC Clinician for advice." }
  }
};

window.MODULE.ar.tool = Object.assign({}, window.MODULE.tool, {
  intro: "Tick what you find to see whether CPP-040-AR lists it as a situation where CPR may not be appropriate."
});
