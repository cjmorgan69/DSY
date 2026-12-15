/* Nausea, vomiting and dehydration - Paramedic First Response microlearning (15 Dec 2026; see
   .claude/status/paramedic-first-response.md). Content only: the layout lives in ../shared/module.js.
   Sources (SAAS, exported 31.08.2026):
   - CPG-016-P Nausea and Vomiting - P v6.1 (4 June 2025).
   - CPG-011-P Fluid Resuscitation in Medical Emergencies - P v3.2 (25 November 2021). No review date is shown.
   - CPG-143-P Sepsis (Adult) - P v2.0 (4 June 2025): the overlap box only.
   - SAAS Clinical app medicine table (read 15 Dec 2026): DMO-025 ondansetron, DMO-008 droperidol, DMO-029 saline
     (paramedic scope "Y").
   - CPG-045-ICP Nausea and Vomiting - ICP v6.0 and CPG-178-ICP Fluid Resuscitation in Medical Emergencies - ICP v1.0
     (31 July 2021): for the ICP awareness box only.
   Regional context from the owner (15 Dec 2026): the paramedic may well travel with the transporting AO or AR crew;
   there is no clinical support to request; the EOC Clinician can be used for advice on any job; guidelines may overlap
   to give the right treatment; the local hospital may benefit from the paramedic's help with ongoing care and
   retrieval. A refresher of the key interventions and treatments, in the regional setting.
   Written by DSY and labelled on the page: the hot-day notes, the planner scenarios, the practical. */
var DP_NO_SUPPORT = "Clinical support: the guideline says consider it, but in Paramedic First Response there is none. Call the EOC Clinician for advice if you need it (regional context, lead instructor)";
var DP_COOL = [
  "Remove excessive clothing",
  "Moisten the skin and enhance evaporation",
  "Apply cold packs to the groin and axilla (if available)"
];

window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Nausea, vomiting and dehydration: Paramedic First Response",
  subtitle: "Paramedic First Response microlearning",
  headline: "A refresher for regional paramedics: antiemetics, fluids and cooling on a hot day",
  lead: "A hot day, a patient who can't keep anything down, and a low blood pressure. The volunteer crew transports and you'll often travel with them. This refresher covers what the paramedic guidelines ask of you: ondansetron and droperidol, saline in 250 mL aliquots up to 20 mL/kg, cooling when the heat is the cause, and knowing when another guideline takes over.",
  minutes: 20,

  protocol: {
    code: "CPG-011-P", name: "Fluid Resuscitation in Medical Emergencies - P", version: "v3.2 (25 November 2021)", exported: "31 August 2026",
    also: [
      { code: "CPG-016-P", name: "Nausea and Vomiting - P", version: "v6.1 (4 June 2025)" },
      { code: "CPG-143-P", name: "Sepsis (Adult) - P", version: "v2.0 (4 June 2025), the overlap only" },
      { code: "CPG-045-ICP / CPG-178-ICP", name: "Nausea and Vomiting - ICP, Fluid Resuscitation in Medical Emergencies - ICP", version: "awareness only" }
    ]
  },
  relatedCodes: ["CPG-016-P", "CPP-047-AO"],
  footerNotes: [
    "Doses are from CPG-016-P, CPG-011-P and the SAAS Clinical app medicine table (DMO-025, DMO-008, DMO-029): always check the app.",
    "CPG-011-P v3.2 dates from November 2021 and the export shows no review date.",
    "The SAAS guidelines are written for generic paramedic practice. The regional notes (no clinical support, travelling with the crew, the EOC Clinician for advice, guideline overlap, helping the local hospital) are the lead instructor's. The hot-day notes, planner scenarios and practical were written by DSY. Check them with your lead instructor."
  ],

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Nausea, vomiting and dehydration: Paramedic First Response" },
  intro: [
    "Nausea and vomiting can indicate significant underlying illness. Control of nausea and vomiting may assist patient comfort and safe transport. Routine administration of anti-emetics as prophylaxis is not recommended: treatment should be based on clinical indications and the potential risks of any intervention (CPG-016-P).",
    "Fluid resuscitation should be used to treat hypovolaemia in conjunction with other treatments such as universal care, posture and, where possible, treatment of the cause. The fluid guideline does not apply to hypotension from a primary cardiac cause, and transport to hospital is the desired outcome in all cases (CPG-011-P).",
    "The guidelines are written for paramedic practice in general, much of it metropolitan. On the Eyre Peninsula a summer heatwave, a long drive and a small local hospital change the job: there's no clinical support to call, the EOC Clinician is there for advice on any job, and you'll often be the one giving the fluids in the back."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "Where the paramedic adds value", items: [
      "IV access and saline in 250 mL aliquots, titrated to the response, with an eye out for fluid overload",
      "Ondansetron by any route (ODT, IM or IV), and droperidol as the second line with ECG monitoring",
      "Working out the cause: a bleed, sepsis, an obstructive or a cardiac cause each take a different path",
      "Cooling, when the dehydration is from the heat",
      "Bringing in other guidelines when the patient needs them: sepsis, headache, hypoglycaemia",
      "After handover at a small local hospital: help with ongoing care and the retrieval arrangements if they need you"
    ], note: "A summary of CPG-016-P and CPG-011-P at paramedic level, put together by DSY. The last two points are the lead instructor's (15 Dec 2026)." },
    { title: "Universal care first, then the cause", check: { q: "Which hypotension does CPG-011-P not cover?", a: "Hypotension from a primary cardiac cause. Haemorrhage goes to CPG-133-P Severe Haemorrhage, and sepsis to CPG-143-P (adult) or CPG-173-P (paediatric)." }, items: [
      "Universal care and life support (CPG-137-P)",
      "Haemorrhagic hypovolaemia with hypotension: refer CPG-133-P Severe Haemorrhage",
      "Sepsis causing, or likely to cause, hypotension: refer CPG-143-P Sepsis (Adult) or CPG-173-P Sepsis (Paediatric)",
      "Obstructive shock with hypotension: consider and correct reversible causes where possible (e.g. asthma, tension pneumothorax)",
      "Symptomatic dehydration with hypotension: the general approach to fluid resuscitation",
      "Not for hypotension from a primary cardiac cause"
    ] },
    { title: "Ondansetron: adults (CPG-016-P)", check: { q: "An adult is still vomiting 15 minutes after ondansetron 4 mg IV. What are the options?", a: "Repeat ondansetron 4 mg once (total max 8 mg), or, if nausea and vomiting persist, consider droperidol 250-500 microg IV as the second line, with ECG monitoring." }, items: [
      "Ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute)",
      "Repeat once prn, to a total maximum of 8 mg",
      "IV: dilute 2 mL (4 mg) with 2 mL saline to make 4 mg in 4 mL (SAAS Clinical app). IM: given neat",
      "Use with caution with a prior dystonic reaction to any drug, or hypersensitivity to any 5HT3-receptor antagonist",
      "Not effective in preventing motion sickness",
      "A medically diagnosed migraine, presenting the same as before: use the antiemetic management in Headache CPG-172-P instead"
    ] },
    { title: "Droperidol: the second line (CPG-016-P)", tone: "warn", items: [
      "If nausea and/or vomiting persist after ondansetron, consider droperidol 250 to 500 microg IV, slow push over at least 1 minute",
      "It needs significant dilution: 10 mg added to a 100 mL saline bag, then draw off 2.5 to 5 mL",
      "ECG acquisition and ongoing monitoring are recommended: there's a small risk of QT prolongation",
      "Use with caution over 65 years, and consider a smaller dose",
      "The SAAS Clinical app lists the nausea dose for 16 to under 65 years. There's no droperidol for children in CPG-016-P"
    ] },
    { title: "Ondansetron: children (CPG-016-P)", items: [
      "ODT: 2 mg (2 to 5 years), 4 mg (6 years and over)",
      "Or IM/IV (1 to 15 years): 150 microg/kg to a single maximum dose of 4 mg; if IV, slow push over at least 1 minute",
      "Consult the EOC Clinician for under 1 year",
      "A single dose (SAAS Clinical app)"
    ] },
    { title: "The general approach to fluids (CPG-011-P)", tiles: true, steps: [
      { t: "Universal care", text: "Life support, posture, and treat the cause where possible" },
      { t: "Saline aliquots", text: "Adults: 250 mL aliquots up to 20 mL/kg. Children: 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg" },
      { t: "Reassess", text: "Regularly assess the response after each aliquot. Children: aim for an SBP at the lower end of normal for age (RDR)" },
      { t: "Overload? Stop", text: "Cease the saline if signs of fluid overload appear" },
      { t: "20 mL/kg, no better?", text: "Consult the EOC Clinician if you can't improve perfusion with 20 mL/kg" },
      { t: "Prompt transport", text: "Transport to hospital is the desired outcome in all cases" }
    ], note: "The guideline also says consider clinical support. In Paramedic First Response there is none: the EOC Clinician is there for advice (lead instructor)." },
    { title: "A hot day: dehydration from the heat (CPG-011-P)", tone: "warn", items: DP_COOL.concat([
      "The same general approach to fluids applies to symptomatic dehydration with hypotension",
      "Consider whether the dehydration is acute or subacute"
    ]), note: "From CPG-011-P. There is no separate heat illness guideline at paramedic level in the SAAS Clinical app." },
    { title: "Could it be sepsis? Where the guidelines overlap", items: [
      "Sepsis with MAP 65 or less, or SBP 100 or less (CPG-143-P): the same rapid IV saline 250 mL aliquots up to 20 mL/kg, aiming for a MAP over 65 or an SBP over 100",
      "Consult the EOC Clinician if perfusion isn't adequate with 20 mL/kg: up to 30 mL/kg may be required",
      "Fluid-refractory septic shock with more than 60 minutes to hospital: IV ceftriaxone 2 g (CPG-143-P). Out here, 60 minutes is often the case",
      "High-flow oxygen, titrated to an SpO2 of 94 to 98% if a reliable SpO2 is obtained, and notify \"suspected sepsis\"",
      "Treatment takes priority over sepsis screening when there's apparent infection and hypotension"
    ], note: "From CPG-143-P Sepsis (Adult) - P v2.0. Use the sepsis module and the NEWS2 Adult Sepsis Screening Tool (CTL-062) for the full picture." },
    { title: "In the regions: Paramedic First Response", tone: "warn", items: [
      "There's no clinical support to call. The EOC Clinician is there for advice on any job",
      "You'll often travel with the transporting AO or AR crew. That's where the aliquots, the reassessment and the ECG happen",
      "Guidelines overlap. A vomiting, hypotensive patient on a hot day may need the fluid, nausea, sepsis or hypoglycaemia guideline: use each one to the extent of your scope",
      "The local hospital may want your help after handover: ongoing care while the patient waits, and the retrieval arrangements",
      "Start cooling and the first aliquot before you leave the house, if it won't hold up transport. Count every 250 mL and write the times down for the handover",
      "Ask the crew for the ambulance air conditioning on, cold packs and a vomit bag within reach, and the obs every few minutes on the road",
      "Older people living alone in a heatwave, outdoor workers at harvest and people without working cooling are the patients to think of first"
    ], note: "The first four points are the lead instructor's (15 Dec 2026). The rest are DSY suggestions built on CPG-011-P and CPG-016-P: check them with your lead instructor." },
    { title: "Intensive care paramedic scope (awareness)", items: [
      "CPG-045-ICP Nausea and Vomiting - ICP has the same ondansetron and droperidol doses as the paramedic guideline",
      "CPG-178-ICP Fluid Resuscitation - ICP has the same saline aliquots up to 20 mL/kg, and adds caution in patients with physiological compensation in acute or subacute dehydration",
      "Its principle: permissive hypotension in many circumstances, giving only enough fluid to gain and maintain a palpable peripheral pulse and an adequate GCS",
      "Any treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer"
    ] }
  ],

  tool: {
    check: { q: "A 70 kg adult with symptomatic dehydration and hypotension. How much saline can you give before you consult?", a: "250 mL aliquots up to 20 mL/kg: 1400 mL, reassessing after each aliquot. Consult the EOC Clinician if you can't improve perfusion with 20 mL/kg (CPG-011-P)." },
    title: "Fluids and antiemetic planner",
    intro: "Answer the questions about your patient and the CPG-011-P and CPG-016-P steps are shown, with volumes worked out from the weight. Adults are 16 and over, as in the SAAS Clinical app. Always check the app before you give anything.",
    fields: [
      { id: "cause", type: "choice", label: "What's the likely cause of the hypotension or fluid loss?", options: [
        { value: "dehydration", label: "Dehydration (vomiting, diarrhoea, heat)" },
        { value: "haemorrhage", label: "Bleeding" },
        { value: "sepsis", label: "Sepsis" },
        { value: "obstructive", label: "Obstructive (e.g. tension pneumothorax)" },
        { value: "cardiac", label: "A primary cardiac cause" } ] },
      { id: "hypo", type: "yesno", label: "Is the patient hypotensive and symptomatic?" },
      { id: "heat", type: "yesno", optional: true, label: "Only for dehydration: is it secondary to hyperthermia (the heat)?" },
      { id: "age", type: "number", label: "Age (years)", step: "1", min: 0, placeholder: "e.g. 78" },
      { id: "weight", type: "number", label: "Weight (kg)", step: "1", min: 1, placeholder: "e.g. 60" },
      { id: "given", type: "number", optional: true, label: "Saline already given (mL)", step: "50", min: 0, placeholder: "0" },
      { id: "overload", type: "yesno", optional: true, label: "Any signs of fluid overload?" },
      { id: "nv", type: "yesno", label: "Nausea or vomiting that needs treating?" },
      { id: "migraine", type: "yesno", optional: true, label: "Only for adults: a medically diagnosed migraine, presenting the same as before?" },
      { id: "ond", type: "choice", optional: true, label: "Ondansetron given so far", options: [
        { value: "0", label: "None" }, { value: "4", label: "4 mg" }, { value: "8", label: "8 mg" } ] },
      { id: "persist", type: "yesno", optional: true, label: "Only if ondansetron is given: is the nausea or vomiting persisting?" }
    ],
    evaluate: function (v) {
      var adult = v.age >= 16, kg = v.weight, given = v.given || 0, alerts = [], why = [], actions = [], tone = "ok", headline;
      var max = Math.round(20 * kg), aliquot = adult ? 250 : Math.min(250, Math.round(10 * kg));
      /* fluids */
      if (v.cause === "haemorrhage") { tone = "warn"; headline = "Bleeding: Severe Haemorrhage guideline";
        why.push("Haemorrhagic hypovolaemia with hypotension"); actions.push("Refer CPG-133-P Severe Haemorrhage (not the general fluid approach)"); }
      else if (v.cause === "sepsis") { tone = "warn"; headline = "Sepsis: Sepsis guideline";
        why.push("Sepsis causing, or likely to cause, hypotension");
        actions.push(adult ? "Refer CPG-143-P Sepsis (Adult): for MAP 65 or less or SBP 100 or less, rapid IV saline 250 mL aliquots up to 20 mL/kg (" + max + " mL), aiming for MAP over 65 or SBP over 100; consult the EOC Clinician if not adequate with 20 mL/kg (up to 30 mL/kg may be required)" : "Refer CPG-173-P Sepsis (Paediatric)"); }
      else if (v.cause === "obstructive") { tone = "warn"; headline = "Obstructive shock: correct the cause";
        why.push("Obstructive shock state"); actions.push("Consider and correct reversible causes where possible (e.g. asthma, tension pneumothorax)"); }
      else if (v.cause === "cardiac") { tone = "bad"; headline = "Primary cardiac cause: not this guideline";
        why.push("CPG-011-P does not apply to hypotension resulting from a primary cardiac cause"); actions.push("Use the guideline for the cardiac cause, and call the EOC Clinician for advice if you need it"); }
      else if (!v.hypo) { tone = "ok"; headline = "Dehydrated, not hypotensive";
        why.push("CPG-011-P's dehydration pathway is for symptomatic dehydration with hypotension");
        actions.push("Universal care, keep reassessing for hypotension, and transport: transport to hospital is the desired outcome in all cases (CPG-011-P)");
        if (v.heat) actions = actions.concat(["From the heat: the CPG-011-P cooling steps for dehydration secondary to hyperthermia"].concat(DP_COOL)); }
      else {
        why.push("Symptomatic dehydration with hypotension: the general approach to fluid resuscitation");
        if (v.overload) { tone = "bad"; headline = "Signs of fluid overload: stop the saline";
          actions.push("Cease the saline", "Universal care and prompt transport"); }
        else if (given >= max) { tone = "bad"; headline = "20 mL/kg given: consult the EOC Clinician";
          why.push(given + " mL given, the limit for " + kg + " kg is " + max + " mL");
          actions.push("Consult the EOC Clinician if you're unable to improve perfusion with 20 mL/kg", "Prompt transport"); }
        else { tone = "warn"; headline = (adult ? "IV saline 250 mL aliquots" : "IV saline " + aliquot + " mL aliquots") + ", up to " + max + " mL";
          actions.push(adult ? "IV saline 250 mL aliquots up to 20 mL/kg: " + max + " mL for " + kg + " kg" : "IV saline 10 mL/kg aliquots (max 250 mL): " + aliquot + " mL each, up to 20 mL/kg: " + max + " mL for " + kg + " kg");
          if (given > 0) actions.push(given + " mL given so far: up to " + (max - given) + " mL more");
          actions.push("Regularly assess the response; cease if signs of fluid overload" + (adult ? "" : ". Aim for an SBP at the lower end of normal for age (RDR)"),
            "Consult the EOC Clinician if unable to improve perfusion with 20 mL/kg", "Prompt transport"); }
        if (v.heat) actions = actions.concat(["Secondary to hyperthermia:"].concat(DP_COOL));
        actions.push(DP_NO_SUPPORT);
      }
      if (!headline) headline = "";
      /* antiemetic */
      if (v.nv) {
        if (adult && v.migraine) alerts.push("Nausea with a diagnosed migraine presenting the same as before: use the antiemetic management in Headache CPG-172-P.");
        else if (!adult) {
          if (v.age < 1) alerts.push("Ondansetron under 1 year: consult the EOC Clinician (CPG-016-P).");
          else if (v.ond && v.ond !== "0") alerts.push("Children: ondansetron is a single dose (SAAS Clinical app). No droperidol in children in CPG-016-P: call the EOC Clinician for advice if vomiting persists.");
          else alerts.push("Ondansetron for a child: " + (v.age >= 2 ? "ODT " + (v.age >= 6 ? "4 mg" : "2 mg") + ", or " : "") + "IM/IV 150 microg/kg to a single max of 4 mg: " + Math.min(4, Math.round(0.15 * kg * 10) / 10) + " mg for " + kg + " kg (IV slow push over at least 1 minute).");
        }
        else if (!v.ond || v.ond === "0") alerts.push("Ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute). Repeat once prn, total max 8 mg.");
        else if (!v.persist) alerts.push("Ondansetron given and the nausea is settling: reassess. A repeat is available once prn, to a total of 8 mg.");
        else {
          var dro = "consider droperidol 250 to 500 microg IV, slow push over at least 1 minute (10 mg in a 100 mL saline bag, draw off 2.5 to 5 mL), with an ECG and ongoing monitoring (QT prolongation)" + (v.age >= 65 ? ". 65 or over: use with caution and consider a smaller dose" : "");
          alerts.push(v.ond === "4" ? "Still nauseated after 4 mg: repeat ondansetron 4 mg once (total 8 mg), or " + dro + "." : "Ondansetron 8 mg given (the maximum) and still nauseated: " + dro + ".");
        }
      }
      return { tone: tone, headline: headline, why: why, actions: actions, alerts: alerts,
        note: "From CPG-011-P v3.2 and CPG-016-P v6.1, with the SAAS Clinical app (DMO-025, DMO-008, DMO-029). Always check the app." };
    },
    scenarios: [
      { title: "Heatwave at Wudinna", text: "78, about 60 kg. Two days of vomiting and diarrhoea in a 44 degree heatwave, the cooler broken. BP 82/50, HR 118. Nothing given yet.", values: { cause: "dehydration", hypo: true, heat: true, age: 78, weight: 60, given: null, overload: false, nv: true, migraine: null, ond: "0", persist: null } },
      { title: "Halfway there", text: "The same patient on the road: 500 mL in, BP 92/58, still retching after ondansetron 4 mg IV.", values: { cause: "dehydration", hypo: true, heat: true, age: 78, weight: 60, given: 500, overload: false, nv: true, migraine: null, ond: "4", persist: true } },
      { title: "20 mL/kg and no better", text: "70 kg, 1400 mL given, still hypotensive and drowsy, 50 minutes from hospital.", values: { cause: "dehydration", hypo: true, heat: false, age: 55, weight: 70, given: 1400, overload: false, nv: false, migraine: null, ond: null, persist: null } },
      { title: "Crackles", text: "81, 55 kg, 750 mL in. Now short of breath with new crackles at both bases.", values: { cause: "dehydration", hypo: true, heat: false, age: 81, weight: 55, given: 750, overload: true, nv: false, migraine: null, ond: null, persist: null } },
      { title: "A child with gastro", text: "4 years, 16 kg, vomiting all night, floppy and hypotensive for age.", values: { cause: "dehydration", hypo: true, heat: false, age: 4, weight: 16, given: null, overload: false, nv: true, migraine: null, ond: "0", persist: null } },
      { title: "Harvest worker", text: "24, 80 kg, collapsed in the header cab, hot to touch, vomiting. BP 104/66: not hypotensive.", values: { cause: "dehydration", hypo: false, heat: true, age: 24, weight: 80, given: null, overload: false, nv: true, migraine: null, ond: "0", persist: null } },
      { title: "Fever and a low BP", text: "67, 75 kg, vomiting, fever, rigors and a urinary infection. SBP 88.", values: { cause: "sepsis", hypo: true, heat: false, age: 67, weight: 75, given: null, overload: false, nv: true, migraine: null, ond: "0", persist: null } },
      { title: "Her usual migraine", text: "34, 65 kg, vomiting with her usual diagnosed migraine. Normal BP.", values: { cause: "dehydration", hypo: false, heat: false, age: 34, weight: 65, given: null, overload: false, nv: true, migraine: true, ond: "0", persist: null } }
    ]
  },

  referenceTitle: "Antiemetic doses and fluid volumes",
  reference: [
    { title: "Ondansetron (CPG-016-P, SAAS Clinical app DMO-025)", table: { head: ["Who", "Route and dose", "Repeat"], rows: [
      ["Adult", "4 mg ODT, IM (neat) or IV (2 mL with 2 mL saline = 4 mg/4 mL, slow push over at least 1 min)", "Once prn, total max 8 mg"],
      ["Child 2 to 5 yrs", "2 mg ODT", "Single dose"],
      ["Child 6 yrs and over", "4 mg ODT", "Single dose"],
      ["Child 1 to 15 yrs", "IM/IV 150 microg/kg, single max 4 mg", "Single dose"],
      ["Under 1 yr", "Consult the EOC Clinician", ""]
    ] } },
    { title: "Droperidol, nausea and vomiting (CPG-016-P, SAAS Clinical app DMO-008)", table: { head: ["Who", "Dose", "Notes"], rows: [
      ["Adult 16 to under 65", "250 to 500 microg IV, slow push over at least 1 min", "10 mg in a 100 mL saline bag, draw off 2.5 to 5 mL. ECG and ongoing monitoring"],
      ["65 and over", "Consider a smaller dose", "Use with caution"]
    ] } },
    { title: "Saline, adults: 250 mL aliquots up to 20 mL/kg (CPG-011-P)", table: { head: ["Weight", "20 mL/kg", "250 mL aliquots"], rows: [
      ["50 kg", "1000 mL", "4"], ["60 kg", "1200 mL", "4 to 5"], ["70 kg", "1400 mL", "5 to 6"], ["80 kg", "1600 mL", "6 to 7"], ["90 kg", "1800 mL", "7"], ["100 kg", "2000 mL", "8"]
    ] }, text: "Reassess after each aliquot. The last aliquot may be part of a bag so you don't pass 20 mL/kg." },
    { title: "Saline, children: 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg (CPG-011-P)", table: { head: ["Weight", "Aliquot", "20 mL/kg"], rows: [
      ["10 kg", "100 mL", "200 mL"], ["15 kg", "150 mL", "300 mL"], ["20 kg", "200 mL", "400 mL"], ["30 kg", "250 mL", "600 mL"]
    ] }, text: "Aim to achieve or maintain an SBP at the lower end of the normal range for age, as per the RDR." },
    { title: "Which guideline? (CPG-011-P)", table: { head: ["Cause", "Go to"], rows: [
      ["Symptomatic dehydration with hypotension", "CPG-011-P general approach (cooling if from the heat)"],
      ["Haemorrhagic hypovolaemia with hypotension", "CPG-133-P Severe Haemorrhage"],
      ["Sepsis causing or likely to cause hypotension", "CPG-143-P Sepsis (Adult), CPG-173-P Sepsis (Paediatric)"],
      ["Obstructive shock with hypotension", "Correct reversible causes (e.g. asthma, tension pneumothorax)"],
      ["Primary cardiac cause", "Not CPG-011-P"]
    ] } }
  ],
  links: [ { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" } ],

  quiz: [
    { q: "An adult needs an antiemetic. What's the first line in CPG-016-P?", options: [
        "Droperidol 500 microg IV",
        "Ondansetron 4 mg ODT, IM or IV, repeat once prn to a total of 8 mg",
        "Ondansetron 8 mg IV as a single dose" ], answer: 1,
      why: "Ondansetron 4 mg ODT, IM or IV (slow push over at least 1 minute), repeat once prn, total max dose 8 mg." },
    { q: "Nausea persists after ondansetron. What does CPG-016-P suggest next?", options: [
        "Droperidol 250-500 microg IV, slow push over at least 1 minute, with ECG monitoring",
        "Droperidol 5 mg IM",
        "Nothing more until hospital" ], answer: 0,
      why: "Consider droperidol 250-500 microg IV. ECG acquisition and ongoing monitoring are recommended because of a small risk of QT prolongation." },
    { q: "How is droperidol prepared for nausea?", options: [
        "Given neat from the ampoule",
        "10 mg added to a 100 mL saline bag, then draw off 2.5 to 5 mL",
        "Diluted to 10 mL in a syringe" ], answer: 1,
      why: "The preparation requires significant dilution: 10 mg into a 100 mL saline bag, draw off 2.5 to 5 mL (250 to 500 microg)." },
    { q: "Your patient is 78. What does the guideline say about droperidol?", options: [
        "It's not allowed",
        "Use with caution over 65, and consider a smaller dose",
        "Double the dose" ], answer: 1,
      why: "CPG-016-P: droperidol should be used with caution in patients over 65 years, with a consideration for a smaller dose." },
    { q: "When isn't ondansetron effective?", options: ["Gastroenteritis", "Preventing motion sickness", "Vomiting in a child"], answer: 1,
      why: "CPG-016-P: ondansetron is not effective in the prevention of motion sickness." },
    { q: "Adult, symptomatic dehydration with hypotension. What's the saline plan?", options: [
        "1 litre stat",
        "250 mL aliquots up to 20 mL/kg, reassessing after each",
        "10 mL/kg aliquots up to 40 mL/kg" ], answer: 1,
      why: "CPG-011-P: IV saline 250 mL aliquots up to 20 mL/kg; regularly assess response; cease if signs of fluid overload." },
    { q: "A 16 kg child is hypotensive with gastro. What's each saline aliquot?", options: ["250 mL", "160 mL (10 mL/kg)", "320 mL"], answer: 1,
      why: "Paediatrics: IV saline 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg, aiming for an SBP at the lower end of normal for age." },
    { q: "You've given 20 mL/kg and perfusion hasn't improved. What now?", options: [
        "Keep going to 40 mL/kg",
        "Consult the EOC Clinician, and prompt transport",
        "Stop and wait on scene" ], answer: 1,
      why: "CPG-011-P: consult the EOC Clinician if unable to improve perfusion with 20 mL/kg. Transport to hospital is the desired outcome in all cases." },
    { q: "New crackles and breathlessness after 750 mL. What does the guideline say?", options: ["Give another aliquot", "Cease saline: signs of fluid overload", "Speed it up"], answer: 1,
      why: "When infusing saline: regularly assess the response, and cease if signs of fluid overload are present." },
    { q: "Dehydration from the heat. What does CPG-011-P add?", options: [
        "Remove excessive clothing, moisten skin and enhance evaporation, cold packs to groin and axilla if available",
        "Ice bath on scene before transport",
        "Nothing: just fluids" ], answer: 0,
      why: "If dehydration secondary to hyperthermia: remove excessive clothing, moisten skin and enhance evaporation, apply cold packs to groin and axilla (if available)." },
    { q: "Which hypotension isn't covered by CPG-011-P?", options: ["Dehydration from gastro", "A primary cardiac cause", "Dehydration from the heat"], answer: 1,
      why: "The fluid guideline does not apply to hypotension resulting from a primary cardiac cause." },
    { q: "Vomiting, fever and SBP 88: you suspect sepsis. What changes?", options: [
        "Nothing: CPG-011-P only",
        "CPG-143-P: the same 250 mL aliquots to 20 mL/kg aiming for MAP over 65 or SBP over 100, and ceftriaxone if fluid-refractory with more than 60 minutes to hospital",
        "No fluids in sepsis" ], answer: 1,
      why: "Guidelines overlap: sepsis causing hypotension is referred to CPG-143-P, which adds a target, consult for up to 30 mL/kg, and ceftriaxone for fluid-refractory septic shock over 60 minutes from hospital." }
  ],

  practical: {
    title: "Practical: aliquots, droperidol and the crew brief",
    intro: "Optional. In pairs, at the station or with your local AO team. Written by DSY: check it with your lead instructor.",
    equipment: ["A 100 mL and a 500 mL saline bag (training stock)", "A giving set and syringes", "The SAAS Clinical app"],
    steps: [
      { t: "Work out the volumes", text: "Take turns giving a weight. Your partner says the 20 mL/kg total and how many 250 mL aliquots that is (10 mL/kg for a child)." },
      { t: "Droperidol", text: "Talk through adding 10 mg to a 100 mL bag and drawing off 2.5 to 5 mL. Say the dose that gives (250 to 500 microg), and why you want an ECG running." },
      { t: "Brief the crew", text: "In 30 seconds, tell the arriving AO crew what you've found and what you need: cooling, the stretcher, the air conditioning on, the obs every few minutes. Say that you're travelling with them." },
      { t: "Hand over", text: "Role-play the handover at the local hospital: the volume given and when, the antiemetics and times, and the response. Offer to help with ongoing care." }
    ],
    good: ["The 20 mL/kg total said before the first aliquot", "The droperidol dose worked out correctly", "Cooling started early", "Every aliquot and dose timed for the handover"],
    note: "Suggested activities written for training."
  }
};
