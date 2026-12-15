/* Acute cardiogenic pulmonary oedema - Paramedic First Response microlearning (15 Dec 2026; see
   .claude/status/paramedic-first-response.md). Content only: the layout lives in ../shared/module.js.
   Sources (SAAS, exported 31.08.2026):
   - CPG-001-P Acute Cardiogenic Pulmonary Oedema - P v4.2 (23 April 2020). No review date is shown.
   - CPG-028-ICP Acute Cardiogenic Pulmonary Oedema - ICP v5.5 (20 October 2020): the CPAP criteria and settings, and
     the ICP awareness box.
   - CPPRO-014 Continuous Positive Airway Pressure v1.0 (8 March 2018). Application: Intensive Care Paramedic. Review
     date 1 April 2021 has passed.
   - SAAS Clinical app medicine table (read 15 Dec 2026): DMO-014 GTN for ACPO (paramedic scope "Y"; 300 microg tablet
     or 400 microg spray, treated as the same).
   Owner (15 Dec 2026): an APO job with possible use of CPAP under consult. In Paramedic First Response, ICP treatment
   (CPAP here) happens only on consult with the EOC Clinician or a SAAS Medical Officer; there is no clinical support
   to request; the paramedic may travel with the crew; guidelines overlap; the local hospital may want help with
   ongoing care and retrieval. Whether a first-response vehicle carries an o_two CPAP device is for the owner to confirm.
   Written by DSY and labelled on the page: the regional notes, the checker scenarios, the practical. */
var AP_NO_SUPPORT = "Clinical support: the guideline says request it early, for CPAP and possibly IV GTN. In Paramedic First Response there is none: call the EOC Clinician, and ask about CPAP (lead instructor)";
var AP_CPAP_CI = [
  "Respiratory arrest, inadequate respiratory effort or agonal respirations",
  "Suspected pneumothorax",
  "Unconscious",
  "Cardiogenic shock",
  "Chest trauma",
  "Active upper GI bleeding or a history of recent gastric surgery",
  "Nausea or vomiting: aspiration risk"
];

window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Acute pulmonary oedema: Paramedic First Response",
  subtitle: "Paramedic First Response microlearning",
  headline: "A refresher for regional paramedics: posture, oxygen, GTN, and CPAP on consult",
  lead: "Woken at 3 am, sitting bolt upright, frothing and drowning. The paramedic guideline asks for posture, oxygen, a 12 lead and sublingual GTN, then early clinical support for CPAP. Out here there's no clinical support coming, so CPAP becomes a consult with the EOC Clinician. This refresher covers the GTN rules, CPAP from set-up to removal, and the regional destination questions.",
  minutes: 20,

  protocol: {
    code: "CPG-001-P", name: "Acute Cardiogenic Pulmonary Oedema - P", version: "v4.2 (23 April 2020)", exported: "31 August 2026",
    also: [
      { code: "CPG-028-ICP", name: "Acute Cardiogenic Pulmonary Oedema - ICP", version: "v5.5 (20 October 2020)" },
      { code: "CPPRO-014", name: "Continuous Positive Airway Pressure", version: "v1.0 (8 March 2018), review date 1 April 2021 has passed" }
    ]
  },
  relatedCodes: ["CPP-001-AO"],
  footerNotes: [
    "GTN doses are from CPG-001-P and the SAAS Clinical app (DMO-014): always check the app.",
    "CPPRO-014 (CPAP) had a review date of 1 April 2021, which has passed. CPG-001-P v4.2 dates from April 2020 and the export shows no review date.",
    "CPAP is Intensive Care Paramedic scope (CPPRO-014). In Paramedic First Response it is used only on consult with the EOC Clinician or a SAAS Medical Officer (lead instructor). The CPAP criteria shown are from the ICP guideline.",
    "The SAAS guidelines are written for generic paramedic practice. The regional notes (no clinical support, CPAP on consult, travelling with the crew, guideline overlap, helping the local hospital) are the lead instructor's. The checker scenarios and practical were written by DSY. Check them with your lead instructor."
  ],

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Acute pulmonary oedema: Paramedic First Response" },
  intro: [
    "Acute cardiogenic pulmonary oedema (ACPO) is pulmonary oedema due to increased capillary hydrostatic pressure secondary to elevated pulmonary venous pressure, as a result of cardiac dysfunction. It's most commonly related to fluid shifts, not fluid gains. Gas exchange becomes impaired and lung compliance decreases, and without prompt recognition and treatment the patient can deteriorate rapidly into fatigue and respiratory failure (CPG-001-P).",
    "ACPO is best treated by attention to oxygenation and posture. GTN is the most effective, predictable and rapidly acting medication for preload reduction if the blood pressure is adequate; sublingual GTN is the first line. CPAP decreases the work of breathing and stents the alveoli through the whole respiratory cycle: most studies show it reduces mortality and the need to intubate, and it should be used early (CPG-001-P).",
    "The paramedic guideline asks for early clinical support for CPAP and possibly IV GTN, and its destinations are written for metropolitan Adelaide. On the Eyre Peninsula there's no clinical support to call. CPAP is Intensive Care Paramedic scope, so in Paramedic First Response it happens only on consult with the EOC Clinician or a SAAS Medical Officer."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "Where the paramedic adds value", items: [
      "Recognising ACPO, and sitting the patient up before anything else",
      "Oxygenation and a 12 lead ECG as part of universal care",
      "Sublingual GTN every 5 minutes while the criteria are met, with the ECG and manual BP every 3 minutes",
      "The CPAP consult: knowing the criteria, the contraindications and the settings before you call",
      "Bringing in other guidelines when the patient needs them: a STEMI on the 12 lead, or cardiogenic shock",
      "After handover at a small local hospital: help with ongoing care and the retrieval arrangements if they need you"
    ], note: "A summary of CPG-001-P at paramedic level, put together by DSY. The CPAP consult and the last two points are the lead instructor's (15 Dec 2026)." },
    { title: "Universal care, with a focus (CPG-001-P)", check: { q: "What three things does CPG-001-P ask universal care to focus on in ACPO?", a: "Posture, oxygenation and a 12 lead ECG. Morphine and IV fluid are not recommended." }, items: [
      "Posture",
      "Oxygenation",
      "12 lead ECG",
      "Morphine and IV fluid are not recommended in the prehospital management of ACPO"
    ] },
    { title: "Sublingual GTN (CPG-001-P)", check: { q: "SBP 104, alert, took sildenafil 30 hours ago. Can you give SL GTN?", a: "Yes: SBP is 100 or more, conscious state is adequate, and sildenafil is outside its 24-hour window. Continuous ECG and a manual BP every 3 minutes must come first." }, items: [
      "300 microg SL every 5 minutes prn. The SAAS Clinical app treats a 400 microg spray as the same as a 300 microg tablet",
      "Only if SBP is 100 mmHg or more, and the conscious state is adequate",
      "No PDE-5 inhibitor within 24 hours (sildenafil, vardenafil or avanafil) or 48 hours (tadalafil)",
      "Use cautiously in suspected right ventricular injury",
      "Continuous ECG and a manual BP every 3 minutes are recommended during nitrates, and must come before GTN",
      "Let the tablet dissolve before the next dose (SAAS Clinical app)"
    ] },
    { title: "CPAP: on consult in Paramedic First Response", tone: "warn", items: [
      "CPG-001-P: request early clinical support for CPAP and potentially IV GTN. It should be used early",
      "CPAP is Intensive Care Paramedic scope (CPPRO-014). Out here there's no clinical support to request, so call the EOC Clinician: CPAP only on consult with the EOC Clinician or a SAAS Medical Officer",
      "The ICP guideline's criteria: ACPO and SBP 120 mmHg or more (CPG-028-ICP)",
      "CPPRO-014: the patient must be awake, able to maintain their airway and cooperate",
      "Have the details ready for the call: SBP, GCS, SpO2 and RR on oxygen, the GTN given, and that there are no contraindications"
    ], note: "CPAP on consult is the lead instructor's rule for Paramedic First Response (15 Dec 2026). Check with your lead instructor whether your vehicle carries an o_two CPAP device." },
    { title: "Setting up the o_two CPAP (CPPRO-014)", tiles: true, steps: [
      { t: "Mask", text: "Small adult resuscitation mask (size 4, red) or large adult (size 5, blue). Attach the vectored flow valve" },
      { t: "Oxygen", text: "Connect to the oxygen supply. Start at 8 L/min: about 5 cmH2O, FiO2 54%" },
      { t: "Explain", text: "Their cooperation is essential. Let them hold the mask at first" },
      { t: "Seal and harness", text: "Hold the mask gently with a good seal, then the head harness, cut-out on the crown, and check for leaks" },
      { t: "Titrate", text: "ACPO: 12 L/min, about 10 cmH2O (FiO2 62%). The ICP range is 5 to 10 cmH2O (8 to 12 L/min)" },
      { t: "Keep going", text: "Continue other therapies. SL GTN: release the lower straps and lift the mask" }
    ] },
    { title: "Not CPAP if (CPPRO-014, CPG-028-ICP)", tone: "no", items: AP_CPAP_CI.concat([
      "Hypotension, GCS under 12, facial trauma or epistaxis (CPG-028-ICP principle)",
      "Danger: the ambulance's high flow rate meter delivers up to 25 L/min, which gives 25 cmH2O through the o_two device. Over-pressurisation"
    ]) },
    { title: "When to take CPAP off (CPPRO-014)", items: [
      "SBP under 100 mmHg: remove CPAP and treat the hypotension under the guideline for the cause",
      "Clinical deterioration, decreasing SpO2, or a cardiac or respiratory arrest",
      "Mask intolerance or significant agitation",
      "A deteriorating conscious state, so they can't follow directions, or loss of the ability to protect the airway",
      "Copious secretions, vomiting, or uncontrolled nausea with a strong urge to vomit",
      "The FiO2 is lower than plain oxygen at the same flow: watch the SpO2 closely"
    ] },
    { title: "In the regions: Paramedic First Response", tone: "warn", items: [
      "There's no clinical support to call. The EOC Clinician is there for advice on any job, and for the CPAP consult",
      "You'll often travel with the transporting AO or AR crew. CPAP, GTN every 5 minutes and a BP every 3 minutes need you in the back",
      "Guidelines overlap. The 12 lead may show a STEMI (the chest pain guideline), and a falling BP may be cardiogenic shock",
      "The local hospital may want your help after handover: ongoing care while the patient waits, and the retrieval arrangements",
      "The guideline's destinations are for metropolitan Adelaide. A patient needing CPAP and nitrates will likely need specialist review where there's an inpatient cardiology service: ask the EOC Clinician where to go, and expect retrieval later",
      "Unstable? The closest ED (CPG-028-ICP). Know your hospitals and how long each takes",
      "Carry them sitting up: the carry chair, not a flat stretcher, and check your portable oxygen will last at 12 L/min for the trip"
    ], note: "The first four points are the lead instructor's (15 Dec 2026). The rest are DSY suggestions built on CPG-001-P, CPG-028-ICP and CPPRO-014: check them with your lead instructor." },
    { title: "Intensive care paramedic scope (awareness)", items: [
      "CPG-028-ICP adds CPAP (ACPO and SBP 120 or more; 5 to 10 cmH2O via the o_two device) and an IV GTN infusion by syringe driver",
      "IV GTN: start at 10 microg/min, BP every 3 minutes, increase by 5 microg/min every 3 to 5 minutes to the response; slow if the BP drops fast or SBP 120 is reached; stop if GCS under 12 or SBP under 100",
      "IV GTN is considered for any patient with CPAP in situ, so doses can be titrated without interrupting the CPAP",
      "Cardiogenic shock: treat as per CPG-131-ICP (judicious fluids and/or vasopressors). Unstable patients to the closest ED",
      "Any treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer"
    ] }
  ],

  tool: {
    check: { q: "On CPAP, the SBP falls to 96. What now?", a: "Remove the CPAP (SBP under 100) and treat the hypotension under the guideline for the cause. No more GTN (needs SBP 100 or more). Tell the EOC Clinician (CPPRO-014, CPG-001-P)." },
    title: "GTN and CPAP checker",
    intro: "Answer the questions about your patient with suspected ACPO. The checker shows whether CPG-001-P allows SL GTN, and whether the CPAP criteria in CPG-028-ICP and CPPRO-014 are met so you can ask the EOC Clinician. CPAP is ICP scope: in Paramedic First Response it is only on consult.",
    fields: [
      { id: "sbp", type: "number", label: "Systolic BP (mmHg)", step: "1", min: 0, placeholder: "e.g. 170" },
      { id: "gcs", type: "number", label: "GCS", step: "1", min: 3, placeholder: "e.g. 15" },
      { id: "pde5", type: "choice", label: "PDE-5 inhibitor (e.g. for erectile dysfunction)", options: [
        { value: "none", label: "None, or outside the window" },
        { value: "short", label: "Sildenafil, vardenafil or avanafil in the last 24 hours" },
        { value: "long", label: "Tadalafil in the last 48 hours" } ] },
      { id: "rvi", type: "yesno", label: "Suspected right ventricular injury?" },
      { id: "cooperate", type: "yesno", label: "Awake, able to maintain the airway and cooperate with a mask?" },
      { id: "vomit", type: "yesno", label: "Nausea or vomiting?" },
      { id: "other", type: "yesno", label: "Any other CPAP contraindication? (pneumothorax, chest or facial trauma, epistaxis, upper GI bleed or recent gastric surgery, inadequate respiratory effort)" },
      { id: "oncpap", type: "yesno", optional: true, label: "Is CPAP already on?" }
    ],
    evaluate: function (v) {
      var alerts = [], why = [], actions = [], tone, headline, gtn = false, cpap = false;
      var adequate = v.gcs >= 12; /* DSY: the checker reads "adequate conscious state" as GCS 12 or more, the CPAP threshold */
      /* GTN */
      if (v.sbp < 100) { why.push("SBP under 100: no GTN"); }
      else if (!adequate) { why.push("Conscious state not adequate: no GTN"); }
      else if (v.pde5 === "short") { why.push("Sildenafil, vardenafil or avanafil within 24 hours: no GTN"); }
      else if (v.pde5 === "long") { why.push("Tadalafil within 48 hours: no GTN"); }
      else { gtn = true; why.push("SBP 100 or more, conscious state adequate, no PDE-5 inhibitor in its window: SL GTN allowed"); }
      if (gtn) actions.push("SL GTN 300 microg (or one 400 microg spray) every 5 minutes prn, with continuous ECG and a manual BP every 3 minutes before each dose" + (v.rvi ? ". Suspected RV injury: use cautiously" : ""));
      /* CPAP */
      if (v.oncpap) {
        if (v.sbp < 100) { tone = "bad"; headline = "Remove CPAP: SBP under 100";
          actions.push("Remove CPAP and treat the hypotension under the guideline for the cause (CPPRO-014)", "Consider cardiogenic shock. Unstable: the closest ED", "Tell the EOC Clinician"); }
        else if (v.gcs < 12 || !v.cooperate || v.vomit) { tone = "bad"; headline = "Remove CPAP";
          why.push(v.vomit ? "Vomiting or strong urge to vomit" : (v.gcs < 12 ? "GCS under 12: deteriorating conscious state" : "Can't protect the airway or cooperate"));
          actions.push("Remove CPAP (CPPRO-014) and continue oxygen and universal care", "Tell the EOC Clinician"); }
        else { tone = "ok"; headline = "Continue CPAP and reassess";
          actions.push("Continue CPAP and all other therapies. Watch the SpO2, RR, HR and SBP (keep above 100)", "SL GTN with CPAP on: release the lower straps and lift the mask"); }
      } else {
        var ci = [];
        if (v.sbp < 120) ci.push(v.sbp < 100 ? "SBP under 100 (hypotension)" : "SBP under 120: below the ICP guideline's CPAP criterion for ACPO");
        if (v.gcs < 12) ci.push("GCS under 12");
        if (!v.cooperate) ci.push("Not awake, can't maintain the airway or can't cooperate");
        if (v.vomit) ci.push("Nausea or vomiting: aspiration risk");
        if (v.other) ci.push("Another CPAP contraindication");
        if (!ci.length) { cpap = true; tone = "warn"; headline = (gtn ? "SL GTN, and " : "No GTN, but ") + "CPAP criteria met: consult the EOC Clinician";
          why.push("ACPO, SBP 120 or more, awake and cooperative, no contraindication found");
          actions.push("Call the EOC Clinician and ask about CPAP (ICP scope: on consult only in Paramedic First Response)",
            "If approved: o_two device, start at 8 L/min (about 5 cmH2O), ACPO 12 L/min (about 10 cmH2O). Never the high flow rate meter",
            "Remove if SBP falls under 100, vomiting, intolerance, a falling GCS or SpO2"); }
        else { tone = v.sbp < 100 ? "bad" : "warn"; headline = gtn ? "SL GTN; not a CPAP candidate now" : "No GTN, and not a CPAP candidate now";
          why = why.concat(ci);
          actions.push(v.sbp < 100 ? "Low BP in ACPO: think cardiogenic shock. Unstable: the closest ED, and call the EOC Clinician for advice" : "Posture, oxygenation and a 12 lead; reassess. Call the EOC Clinician for advice if you need it"); }
      }
      if (!v.oncpap) actions.push(AP_NO_SUPPORT);
      actions.push("Transport and notify the receiving facility. Morphine and IV fluid are not recommended");
      if (!headline) headline = gtn ? "SL GTN" : "No GTN";
      if (!gtn && !cpap && !v.oncpap) alerts.push("No GTN and no CPAP: posture, oxygenation, the 12 lead, and the EOC Clinician for advice.");
      return { tone: tone || "warn", headline: headline, why: why, actions: actions, alerts: alerts,
        note: "From CPG-001-P v4.2, CPG-028-ICP v5.5 and CPPRO-014 v1.0, with the SAAS Clinical app (DMO-014). The checker reads \"adequate conscious state\" as GCS 12 or more (a DSY simplification)." };
    },
    scenarios: [
      { title: "3 am at Tumby Bay", text: "Woke gasping, frothy sputum. SBP 184, GCS 15, talking in words, no vomiting, no PDE-5 inhibitor.", values: { sbp: 184, gcs: 15, pde5: "none", rvi: false, cooperate: true, vomit: false, other: false, oncpap: null } },
      { title: "The little blue pill", text: "SBP 160, GCS 15. Took sildenafil about 30 hours ago.", values: { sbp: 160, gcs: 15, pde5: "none", rvi: false, cooperate: true, vomit: false, other: false, oncpap: null } },
      { title: "Tadalafil last night", text: "SBP 170, GCS 15. Took tadalafil 20 hours ago.", values: { sbp: 170, gcs: 15, pde5: "long", rvi: false, cooperate: true, vomit: false, other: false, oncpap: null } },
      { title: "Just under 120", text: "SBP 114 after three GTN, still breathless, GCS 15.", values: { sbp: 114, gcs: 15, pde5: "none", rvi: false, cooperate: true, vomit: false, other: false, oncpap: null } },
      { title: "Vomiting", text: "SBP 176, GCS 15, but she's vomiting.", values: { sbp: 176, gcs: 15, pde5: "none", rvi: false, cooperate: true, vomit: true, other: false, oncpap: null } },
      { title: "On CPAP, BP 112", text: "CPAP on for 20 minutes, SpO2 improving, SBP now 112, GCS 15.", values: { sbp: 112, gcs: 15, pde5: "none", rvi: false, cooperate: true, vomit: false, other: false, oncpap: true } },
      { title: "On CPAP, BP 96", text: "CPAP on, SBP falls to 96, pale and clammy.", values: { sbp: 96, gcs: 14, pde5: "none", rvi: false, cooperate: true, vomit: false, other: false, oncpap: true } },
      { title: "Drowsy and grey", text: "SBP 88, GCS 11, cold and clammy, crackles to the apices.", values: { sbp: 88, gcs: 11, pde5: "none", rvi: false, cooperate: false, vomit: false, other: false, oncpap: null } }
    ]
  },

  referenceTitle: "GTN, CPAP settings and contraindications",
  reference: [
    { title: "SL GTN for ACPO (CPG-001-P, SAAS Clinical app DMO-014)", table: { head: ["", ""], rows: [
      ["Dose", "300 microg SL tablet, or one 400 microg spray (treated as the same)"],
      ["Repeat", "Every 5 minutes prn"],
      ["Only if", "SBP 100 mmHg or more, and an adequate conscious state"],
      ["Not if", "Sildenafil, vardenafil or avanafil within 24 hrs; tadalafil within 48 hrs"],
      ["Caution", "Suspected right ventricular injury"],
      ["Before and during", "Continuous ECG and a manual BP every 3 minutes"]
    ] } },
    { title: "o_two CPAP settings (CPPRO-014)", table: { head: ["Oxygen flow", "Approximate CPAP", "FiO2", "Use"], rows: [
      ["8 L/min", "5 cmH2O", "54%", "Starting flow; COPD"],
      ["12 L/min", "10 cmH2O", "62%", "ACPO, pneumonia, immersion"],
      ["Up to 25 L/min (high flow rate meter)", "25 cmH2O", "", "Over-pressurisation: never"]
    ] } },
    { title: "CPAP contraindications (CPPRO-014)", table: { head: ["Contraindication"], rows: AP_CPAP_CI.map(function (x) { return [x]; }) }, text: "CPG-028-ICP's principle also lists hypotension, pneumothorax, GCS under 12, facial trauma and epistaxis." },
    { title: "PDE-5 inhibitors and GTN (CPG-001-P)", table: { head: ["Medicine", "No GTN within"], rows: [
      ["Sildenafil", "24 hours"], ["Vardenafil", "24 hours"], ["Avanafil", "24 hours"], ["Tadalafil", "48 hours"]
    ] } }
  ],
  links: [ { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" } ],

  quiz: [
    { q: "Which three things does CPG-001-P ask universal care to focus on?", options: ["Posture, oxygenation and a 12 lead ECG", "IV access, fluids and morphine", "BGL, temperature and GCS"], answer: 0,
      why: "Universal care with focus on posture, oxygenation and a 12 lead ECG." },
    { q: "What's the SL GTN dose for ACPO?", options: ["300 microg every 5 minutes prn", "600 microg once", "300 microg every 15 minutes, max 3"], answer: 0,
      why: "CPG-001-P: SL GTN 300 microg every 5 mins prn, while SBP is 100 or more, the conscious state is adequate and no PDE-5 inhibitor has been taken in its window." },
    { q: "What must come before GTN?", options: ["A BGL", "Continuous ECG and a manual BP (every 3 minutes during nitrates)", "IV access"], answer: 1,
      why: "Continuous ECG and manual blood pressure monitoring every 3 minutes is recommended during nitrate administration and must precede GTN administration." },
    { q: "He took tadalafil 30 hours ago. GTN?", options: ["Yes", "No: tadalafil is within its 48-hour window", "Half the dose"], answer: 1,
      why: "No use of PDE-5 inhibitors within 24 hrs (sildenafil, vardenafil or avanafil) or 48 hrs (tadalafil)." },
    { q: "Which are NOT recommended prehospital in ACPO?", options: ["Oxygen and posture", "Morphine and IV fluid", "GTN and CPAP"], answer: 1,
      why: "CPG-001-P: morphine and IV fluid are not recommended in the prehospital management of ACPO." },
    { q: "What does CPG-001-P say about CPAP for paramedics?", options: [
        "Paramedics apply it routinely",
        "Request early clinical support for CPAP. Out here there's none, so CPAP is on consult with the EOC Clinician",
        "CPAP is not used in ACPO" ], answer: 1,
      why: "CPG-001-P: request early clinical support for CPAP and potentially IV GTN. CPAP is ICP scope (CPPRO-014); in Paramedic First Response it is used only on consult (lead instructor)." },
    { q: "What SBP does the ICP guideline need before CPAP in ACPO?", options: ["90 mmHg or more", "100 mmHg or more", "120 mmHg or more"], answer: 2,
      why: "CPG-028-ICP: ACPO and SBP 120 mmHg or more, CPAP 5 to 10 cmH2O via the o_two device." },
    { q: "Which flow gives about 10 cmH2O through the o_two device for ACPO?", options: ["8 L/min", "12 L/min", "25 L/min on the high flow meter"], answer: 1,
      why: "CPPRO-014: 8 L/min is about 5 cmH2O; 12 L/min is about 10 cmH2O (ACPO, pneumonia and immersion). The high flow rate meter can deliver 25 L/min, giving 25 cmH2O: over-pressurisation." },
    { q: "Which is a CPAP contraindication?", options: ["SBP 150", "Nausea or vomiting", "SpO2 88%"], answer: 1,
      why: "CPPRO-014 contraindications include nausea or vomiting (aspiration risk), suspected pneumothorax, unconsciousness, cardiogenic shock, chest trauma and active upper GI bleeding." },
    { q: "On CPAP, the SBP drops to 96. What does CPPRO-014 say?", options: ["Turn the flow up", "Remove CPAP and treat the hypotension under the guideline for the cause", "Give more GTN"], answer: 1,
      why: "If the systolic blood pressure falls below 100 mmHg, CPAP should be removed and the hypotension addressed in accordance with the guidelines for the patient's primary condition." },
    { q: "CPAP is on and you want to give more SL GTN. How?", options: ["You can't", "Release the lower straps and lift the mask", "Crush it into the oxygen tubing"], answer: 1,
      why: "CPPRO-014: if urgent oral or sublingual medication is required, remove the lower straps on the mask and lift the resuscitation mask." },
    { q: "The guideline's destinations are for metropolitan Adelaide. What's the principle behind them?", options: [
        "Any hospital will do",
        "ACPO needing CPAP and IV nitrates will likely need specialist review where there's an inpatient cardiology service; unstable patients go to the closest ED",
        "Always the RAH" ], answer: 1,
      why: "CPG-001-P principle. Out here, ask the EOC Clinician for the destination and expect retrieval later (lead instructor's regional context)." }
  ],

  practical: {
    title: "Practical: the CPAP consult and the set-up",
    intro: "Optional. In pairs, at the station or with your local AO team. Written by DSY: check it with your lead instructor.",
    equipment: ["An o_two CPAP training device and harness, if your station has one", "A size 4 and size 5 resuscitation mask", "A phone, or a partner playing the EOC Clinician"],
    steps: [
      { t: "GTN check", text: "Your partner reads out a BP, GCS and medicines list. Say whether GTN is allowed, and what has to be running first." },
      { t: "The consult call", text: "Role-play the call to the EOC Clinician: the presentation, SBP, GCS, SpO2 and RR on oxygen, the GTN given, no contraindications, and your request for CPAP." },
      { t: "Set it up", text: "Talk through (or do) the o_two set-up: mask size, valve, oxygen at 8 L/min then 12 L/min, the harness. Point to the flow meter you must not use." },
      { t: "Take it off", text: "Your partner calls out changes: SBP 96, vomiting, GCS 11, pulling at the mask. Say what you do each time." }
    ],
    good: ["The BP and ECG before GTN", "The consult call covers the criteria and the contraindications", "Never the high flow rate meter", "CPAP off at SBP under 100"],
    note: "Suggested activities written for training."
  }
};
