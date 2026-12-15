/* Stroke: the single responder - Paramedic microlearning (paramedic single responder theme, started 15 Dec 2026;
   see .claude/status/paramedic-solo.md). Content only: the layout lives in ../shared/module.js.
   Sources (SAAS, exported 31.08.2026):
   - CPG-018-P Stroke - P v6.0 (25 June 2026). No review date is shown in the export.
   - CPG-048-ICP Stroke - ICP v6.1 (25 June 2026): for the ICP awareness box only.
   - CTL-066 ROSIER+ACT Assessment Screening Tool.
   The guideline gives no stroke medicines. Hypoglycaemia is treated as per CPG-009-P (doses in the SAAS Clinical app).
   Written by DSY and labelled on the page: the "Working alone" box, the checker scenarios, the practical, and the
   travel times used in examples. Self-directed: student page only, no facilitator guide. */
var SP_CODE_STEPS = [
  "Consider emergency driving procedures: the guideline says to consider them for all Code Stroke eligible patients",
  "Confirm patient identification details, and a phone number for the patient's substitute decision maker, or a close relative or carer",
  "Notify ‘Code Stroke’ to the CSU/STS stroke coordinator via the SAAS Code Notification Line, or local processes, using ISBAR: confirm the Code Stroke eligibility criteria and your ETA. If you couldn't get IV access, say so in the notification",
  "Confirm Code Stroke arrival to the receiving hospital ED via SAGRN notification",
  "Provided there's no delay in transport time, consider 18 g IV access in each arm and a 12 lead ECG"
];
var SP_NOT_MET = [
  "Transport to the closest CSU/STS (preferred) if under 60 minutes travel time, or",
  "to an ED (in a country area) if unsuitable to bypass"
];
var SP_EOC = "Consider EOC Clinician involvement to identify the most appropriate transport plan (CPG-018-P principle: clinically stable, eligible stroke patients outside 60 minutes travel time to a CSU/STS)";

window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Stroke: the single responder",
  subtitle: "Paramedic single responder microlearning",
  headline: "ROSIER and ACT, the right destination from a long way out, and what to hand to the volunteer crew",
  lead: "You're the paramedic, on your own, in a country town. An AO or AR crew is coming to transport. This module covers the SAAS paramedic stroke guideline: universal care, the two pathways after a positive ROSIER, the over-60-minutes options, the Code Stroke steps, and how to split the work with the crew.",
  minutes: 25,

  protocol: {
    code: "CPG-018-P", name: "Stroke - P", version: "v6.0 (25 June 2026)", exported: "31 August 2026",
    also: [
      { code: "CPG-048-ICP", name: "Stroke - ICP", version: "v6.1 (25 June 2026), awareness only" },
      { code: "CTL-066", name: "ROSIER+ACT Assessment Screening Tool", version: "exported 31 August 2026" }
    ]
  },
  relatedCodes: ["CPP-016-AO"],
  footerNotes: [
    "CPG-018-P gives no stroke medicines. Treat hypoglycaemia as per CPG-009-P; doses are in the SAAS Clinical app.",
    "Written by DSY for training and to be checked with your lead instructor: the \"Working alone\" box, the checker scenarios, the travel times in the examples, and the practical."
  ],

  video: { src: "intro.mp4", poster: "intro-poster.jpg", title: "Stroke: the single responder" },
  intro: [
    "Rapid early assessment and intervention in stroke are associated with significant improvement in patient outcome, especially if managed in a Comprehensive Stroke Unit (CSU). Stroke Thrombolysis Services (STS) are country hospitals that have CT capabilities and also offer a range of acute stroke intervention services. A hospital with stroke inpatient services is the preferred destination for all patients with symptoms of a previously undiagnosed stroke, irrespective of the time since onset.",
    "ROSIER (recognition of stroke in the emergency room) is the preferred stroke recognition tool in South Australia, used with a thorough history and clinical assessment. ACT (Arm, Chat, Tap) is then used in every patient with a positive ROSIER, to identify a possible large vessel occlusion (LVO) stroke that may benefit from expedited endovascular thrombectomy (clot retrieval).",
    "On the Eyre Peninsula, the Stroke Thrombolysis Services are Port Lincoln, Whyalla and Port Augusta, and the Royal Adelaide Hospital (RAH) is always well over 60 minutes away. So for a single responder out here, the over-60-minutes options and the EOC Clinician come up often. (Local note, DSY.)"
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "What changed in version 6.0 (25 June 2026)", tone: "warn", items: [
      "Code Stroke eligibility for ROSIER positive patients is extended to up to 9 hours from symptom onset",
      "A patient with ROSIER 0 or less may still have a subtle or posterior stroke: call for advice"
    ], note: "From the guideline's version history." },
    { title: "Universal care first", check: { q: "What three things does CPG-018-P add to universal care in a suspected stroke?", a: "ROSIER and ACT; the BGL (below 3.5 mmol/L, treat as per CPG-009-P Hypoglycaemia); and, if clinically appropriate, a semi-recumbent posture to optimise cerebral perfusion and minimise cerebral oedema." }, items: [
      "ROSIER and ACT assessment (CTL-066)",
      "Assess the BGL, and treat if below 3.5 mmol/L as per Hypoglycaemia CPG-009-P",
      "If clinically appropriate, posture semi-recumbent to optimise cerebral perfusion and minimise cerebral oedema",
      "Record the symptom onset time, or the time last seen well (CTL-066)"
    ] },
    { title: "Unstable? Closest ED", tone: "no", items: [
      "An unstable, clinically suspected stroke patient goes to the closest ED for initial treatment",
      "Request clinical support"
    ], note: "Unstable: physiological abnormality (one or two RDR Red flags, or any 3 Yellow, excluding pain, after standard pre-hospital treatment) with signs of physiological deterioration or significant fluctuations in clinical presentation after standard pre-hospital treatment." },
    { title: "ROSIER positive, ACT negative: the closest CSU/STS", items: [
      "Activate Code Stroke if: independent pre-morbid functioning AND under 9 hrs from symptom onset to arrival at the closest available CSU/STS AND under 60 mins travel time",
      "Then transport to the CSU/STS for thrombolysis consideration",
      "All other criteria met but over 60 mins travel time: consider transport direct to the CSU/STS (Code Stroke activation), or to an alternate destination, e.g. a country ED, and retrieval"
    ] },
    { title: "ROSIER positive, ACT positive: the aim is the RAH", tone: "warn", check: { q: "ROSIER +3, ACT positive, independent, 3 hours since onset, in Cleve. What does the guideline offer?", a: "The transport aim is the RAH, but it's over 60 minutes away. Consider transport direct to the RAH (Code Stroke activation), or to an alternate destination (CSU/STS preferred) and retrieval. Whyalla and Port Lincoln are also over 60 minutes, so consider EOC Clinician involvement for the transport plan." }, items: [
      "The transport aim is the RAH for eligible LVO stroke patients",
      "Activate Code Stroke if: independent pre-morbid functioning AND under 24 hrs from symptom onset to arrival at the RAH AND under 60 mins travel time. Then transport to the RAH",
      "All criteria met but over 60 mins travel time to the RAH: consider transport direct to the RAH (Code Stroke activation), or to an alternate destination (CSU/STS preferred) and retrieval"
    ] },
    { title: "The Code Stroke steps", tiles: true, steps: [
      { t: "Confirm details", text: "Patient identification, and a phone number for the substitute decision maker, or a close relative or carer." },
      { t: "Notify Code Stroke", text: "To the CSU/STS stroke coordinator via the SAAS Code Notification Line or local processes, using ISBAR: the eligibility criteria, your ETA, and if you couldn't get IV access." },
      { t: "Confirm arrival", text: "Code Stroke arrival to the receiving hospital ED via SAGRN notification." },
      { t: "If no delay", text: "Provided there's no delay in transport time, consider 18 g IV access in each arm and a 12 lead ECG." },
      { t: "Drive", text: "Consider emergency driving procedures for all Code Stroke eligible patients." }
    ] },
    { title: "Code Stroke criteria not met", items: [
      "ROSIER 0 or less, but you're concerned about a subtle or posterior stroke (e.g. dizziness (vertigo), diplopia, dysarthria, dysphagia, dystaxia/ataxia): call the CSU/STS, as per the Code Stroke process, to discuss. Then transport to the closest CSU/STS (preferred) if under 60 mins travel time, or an ED (in a country area) if unsuitable to bypass",
      "Over 24 hrs from symptom onset, and/or ROSIER positive and ACT negative over 9 hours, and/or diminished pre-morbid independent living: transport to the closest CSU/STS (preferred) if under 60 mins travel time, or an ED (in a country area) if unsuitable to bypass"
    ] },
    { title: "Working alone: before the crew arrives, and on the road", tone: "warn", items: [
      "Before the crew arrives: BGL, ROSIER and ACT, and pin down the onset or last-seen-well time. Those decide the pathway",
      "While the family is in the room: ask about pre-morbid independence, and get the patient's ID details and a phone number for the substitute decision maker, relative or carer",
      "Work out your travel times early: to the closest CSU/STS, and to the RAH if ACT is positive. Stable, eligible and over 60 minutes? Call the EOC Clinician while you wait for the crew, not after you load",
      "Hand to the crew: the carry chair and stretcher, the monitor and obs, and the driving. Brief the driver on emergency driving for a Code Stroke patient",
      "You ride in the back. The two cannulas and the 12 lead happen en route, only if they don't delay transport. No IV access? Say so in the Code Stroke notification",
      "If the patient becomes unstable on the road, the destination becomes the closest ED, and that changes as you drive: know the hospitals on your route, and request clinical support"
    ], note: "DSY suggestions for a paramedic working with a volunteer crew, built on CPG-018-P. Check them with your lead instructor." },
    { title: "Intensive care paramedic scope (awareness)", items: [
      "CPG-048-ICP Stroke - ICP (v6.1, 25 June 2026) has the same universal care, ROSIER and ACT pathways, Code Stroke steps and destinations as the paramedic guideline",
      "It adds no stroke medicine or procedure. Stroke care is assessment, destination and time at every level",
      "Two lines differ in the text: the ICP version has no “request clinical support” line for unstable patients, and doesn't list the over-60-minutes options for ACT positive patients going to the RAH",
      "Any treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer"
    ] }
  ],

  tool: {
    check: { q: "Which Eyre Peninsula hospitals are listed as Stroke Thrombolysis Services?", a: "Port Lincoln, Whyalla and Port Augusta (CPG-018-P)." },
    title: "Destination checker",
    intro: "Answer the questions about your patient and the CPG-018-P v6.0 pathway is shown. ROSIER and ACT come from CTL-066. Fill in the RAH travel time only if ACT is positive.",
    fields: [
      { id: "unstable", type: "yesno", label: "Is the patient unstable?", hint: "Physiological abnormality with deterioration or significant fluctuations after standard pre-hospital treatment." },
      { id: "bgl", type: "number", label: "Blood glucose level (mmol/L)", step: "0.1", placeholder: "e.g. 6.4" },
      { id: "rosier", type: "number", label: "ROSIER score (-2 to +5)", step: "1", min: -2, placeholder: "e.g. 3" },
      { id: "posterior", type: "yesno", optional: true, label: "Only if ROSIER is 0 or less: are you concerned about a subtle or posterior stroke?", hint: "e.g. dizziness (vertigo), diplopia, dysarthria, dysphagia, dystaxia/ataxia" },
      { id: "act", type: "yesno", optional: true, label: "Only if ROSIER is positive: is ACT positive?", hint: "Arm weakness AND Chat or Tap positive (CTL-066)." },
      { id: "independent", type: "yesno", label: "Was the patient functioning independently before this event?" },
      { id: "hours", type: "number", label: "Estimated hours from symptom onset (or last seen well) to arrival at the stroke hospital", step: "0.25", placeholder: "e.g. 4.5", hint: "The closest CSU/STS, or the RAH if ACT is positive." },
      { id: "travel", type: "number", label: "Travel time to the closest available CSU/STS (minutes)", step: "1", placeholder: "e.g. 45" },
      { id: "rah", type: "number", optional: true, label: "Only if ACT is positive: travel time to the RAH (minutes)", step: "1", placeholder: "e.g. 300" }
    ],
    evaluate: function (v) {
      var alerts = [];
      if (v.bgl < 3.5) alerts.push("BGL is below 3.5 mmol/L: treat as per CPG-009-P Hypoglycaemia and reassess (CTL-066), then continue the stroke assessment.");
      if (v.unstable) return { tone: "bad", headline: "Unstable: closest ED", alerts: alerts,
        why: ["Unstable, clinically suspected stroke"],
        actions: ["Transport to the closest ED for initial treatment", "Request clinical support"] };
      if (v.rosier <= 0) {
        if (v.posterior) return { tone: "warn", headline: "Call the CSU/STS to discuss", alerts: alerts,
          why: ["ROSIER 0 or less, but concerned about a subtle or posterior stroke"],
          actions: ["Call the CSU/STS, as per the Code Stroke notification process, to discuss"].concat(SP_NOT_MET) };
        return { tone: "warn", headline: "ROSIER 0 or less: not the Code Stroke pathway", alerts: alerts,
          why: ["ROSIER 0 or less", "No concern about a subtle or posterior stroke"],
          actions: ["Keep reassessing. If you become concerned about a subtle or posterior stroke (dizziness (vertigo), diplopia, dysarthria, dysphagia, dystaxia/ataxia), call the CSU/STS to discuss"],
          note: "CPG-018-P principle: a hospital with stroke inpatient services is the preferred destination for all patients with symptoms of a previously undiagnosed stroke, irrespective of the time since onset." };
      }
      if (v.act === null) return { tone: "warn", headline: "Complete the ACT assessment", alerts: alerts,
        why: ["ROSIER is positive: CPG-018-P uses ACT in every patient with a positive ROSIER"],
        actions: ["Arm, Chat, Tap (CTL-066), then answer the ACT question and check again"] };
      var failed = [];
      if (!v.independent) failed.push("Diminished pre-morbid independent living");
      if (v.hours > 24) failed.push("Over 24 hours from symptom onset");
      else if (!v.act && v.hours > 9) failed.push("ROSIER positive and ACT negative, over 9 hours");
      if (failed.length) return { tone: "warn", headline: "Code Stroke criteria not met", alerts: alerts, why: failed, actions: SP_NOT_MET };
      var limit = v.act ? 24 : 9;
      if (v.hours === limit) return { tone: "warn", headline: "Exactly " + limit + " hours: a boundary", alerts: alerts,
        why: ["The guideline says under " + limit + " hours for Code Stroke, and over " + limit + " hours is not met. It doesn't say what to do at exactly " + limit + "."],
        actions: ["Talk it through with the EOC Clinician"],
        note: "Training aid suggestion (DSY), not guideline text." };
      var far = v.travel >= 60;
      if (v.act) {
        if (v.rah === null) return { tone: "warn", headline: "Enter the travel time to the RAH", alerts: alerts,
          why: ["ACT is positive: the transport aim is the RAH for eligible LVO stroke patients"], actions: ["Add the RAH travel time and check again"] };
        if (v.rah < 60) return { tone: "good", headline: "Code Stroke: transport to the RAH", alerts: alerts,
          why: ["ROSIER positive and ACT positive", "Independent pre-morbid functioning", "Under 24 hours from onset to RAH arrival", "Under 60 minutes travel to the RAH"],
          actions: ["Transport to the RAH"].concat(SP_CODE_STEPS) };
        return { tone: "warn", headline: "ACT positive, but the RAH is not under 60 minutes", alerts: alerts,
          why: ["ROSIER positive and ACT positive", "Independent pre-morbid functioning", "Under 24 hours from onset", "Travel to the RAH is " + (v.rah === 60 ? "exactly" : "over") + " 60 minutes"],
          actions: ["Consider transport direct to the RAH (Code Stroke activation), or", "to an alternate destination (CSU/STS preferred) and retrieval"].concat(far ? [SP_EOC] : []).concat(["For a Code Stroke transport: the Code Stroke steps (key points above)"]),
          note: v.rah === 60 ? "The guideline says under 60 minutes for transport to the RAH and over 60 minutes for these options. At exactly 60, talk it through with the EOC Clinician (DSY suggestion)." : "" };
      }
      if (!far) return { tone: "good", headline: "Code Stroke: closest CSU/STS for thrombolysis consideration", alerts: alerts,
        why: ["ROSIER positive and ACT negative", "Independent pre-morbid functioning", "Under 9 hours from onset to CSU/STS arrival", "Under 60 minutes travel"],
        actions: ["Transport to the closest CSU/STS for thrombolysis consideration"].concat(SP_CODE_STEPS) };
      return { tone: "warn", headline: "All other criteria met, but not under 60 minutes", alerts: alerts,
        why: ["ROSIER positive and ACT negative", "Independent pre-morbid functioning", "Under 9 hours from onset", "Travel to the closest CSU/STS is " + (v.travel === 60 ? "exactly" : "over") + " 60 minutes"],
        actions: ["Consider transport direct to the CSU/STS (Code Stroke activation), or", "to an alternate destination, e.g. a country ED, and retrieval", SP_EOC],
        note: v.travel === 60 ? "The guideline says under 60 minutes for Code Stroke and over 60 minutes for these options. At exactly 60, talk it through with the EOC Clinician (DSY suggestion)." : "" };
    },
    disclaimer: "Training aid only. Use the current guideline and the EOC Clinician for real patients.",
    scenariosNote: "Examples written by DSY for training, with estimated travel times. Decide your answer before pressing the button.",
    scenarios: [
      { title: "In town, Port Lincoln", text: "ROSIER +3, ACT negative, lives independently, BGL 6.4. About 2 hours from onset to arrival, 15 minutes to Port Lincoln Hospital.", values: { unstable: false, bgl: 6.4, rosier: 3, posterior: null, act: false, independent: true, hours: 2, travel: 15, rah: null } },
      { title: "Cleve: a long way from anywhere", text: "ROSIER +2, ACT negative, lives independently, BGL 5.9. About 4 hours from onset to arrival, about 100 minutes to Whyalla.", values: { unstable: false, bgl: 5.9, rosier: 2, posterior: null, act: false, independent: true, hours: 4, travel: 100, rah: null } },
      { title: "ACT positive at Tumby Bay", text: "ROSIER +4, ACT positive (left arm drops, eyes deviated to the right), lives independently, BGL 7.0. About 7 hours from onset to arrival at the RAH. Port Lincoln is about 40 minutes away, the RAH about 6 hours by road.", values: { unstable: false, bgl: 7, rosier: 4, posterior: null, act: true, independent: true, hours: 7, travel: 40, rah: 360 } },
      { title: "Woke up with it", text: "Last seen well 11 hours ago. ROSIER +2, ACT negative, lives independently, BGL 6.8, 30 minutes to the STS.", values: { unstable: false, bgl: 6.8, rosier: 2, posterior: null, act: false, independent: true, hours: 11, travel: 30, rah: null } },
      { title: "Dizzy and seeing double", text: "Sudden vertigo, double vision and an unsteady walk. ROSIER 0, but you're worried about a posterior stroke. BGL 6.1, 35 minutes to the STS.", values: { unstable: false, bgl: 6.1, rosier: 0, posterior: true, act: null, independent: true, hours: 1, travel: 35, rah: null } },
      { title: "Getting worse", text: "ROSIER +3. GCS falling from 14 to 10 and vomiting despite your care: two RDR Red flags and deteriorating.", values: { unstable: true, bgl: 6.5, rosier: 3, posterior: null, act: false, independent: true, hours: 1, travel: 45, rah: null } },
      { title: "Check the sugar first", text: "BGL 2.6, slurred speech and a weak right arm. ROSIER +2, ACT negative, independent, 1.5 hours, 30 minutes' travel.", values: { unstable: false, bgl: 2.6, rosier: 2, posterior: null, act: false, independent: true, hours: 1.5, travel: 30, rah: null } },
      { title: "Needs help at home", text: "ROSIER +3, ACT negative, BGL 6.0, but needed help with daily living before this. 2 hours, 20 minutes' travel.", values: { unstable: false, bgl: 6, rosier: 3, posterior: null, act: false, independent: false, hours: 2, travel: 20, rah: null } }
    ]
  },

  referenceTitle: "ROSIER, ACT and stroke facilities",
  reference: [
    { title: "ROSIER (CTL-066)", text: "Complete ROSIER and ACT for any person with new onset of neurological symptoms, or where stroke is suspected. Record the symptom onset or last-seen-well time. Score -2 to +5.", table: { head: ["Item", "Yes", "No"], rows: [
      ["Loss of consciousness or syncope (not relating to any seizure activity)", "-1", "0"],
      ["Seizure activity and a known history of seizures", "-1", "0"],
      ["New acute (under 24 hours) asymmetric facial weakness", "+1", "0"],
      ["New acute asymmetric arm weakness", "+1", "0"],
      ["New acute asymmetric leg weakness", "+1", "0"],
      ["New acute speech disturbance", "+1", "0"],
      ["New acute visual field defect", "+1", "0"]
    ] } },
    { title: "ACT (CTL-066)", table: { head: ["", "Positive when"], rows: [
      ["Arm", "Right or left arm weakness: a single arm drops within 10 seconds"],
      ["Chat", "Severe language deficit: not just slurring. Mute, gibberish, incomprehensible"],
      ["Tap", "Obvious gaze deviation of both eyes away from the weak side, or failure to turn to the weak side when tapped"],
      ["Result", "ACT positive if Arm positive AND Chat or Tap positive. ACT negative if no weakness in both arms"]
    ] }, items: [
      "ROSIER 1 or more, pre-morbid independence and BGL 3.5 mmol/L or more: consider eligibility for Code Stroke notification and transport to a CSU or STS",
      "ROSIER 1 or more and ACT positive: consider transport to the RAH"
    ] },
    { title: "Comprehensive Stroke Units (CSU)", table: { head: ["Hospital", "Hours"], rows: [
      ["Flinders Medical Centre", "0800-2000"],
      ["Royal Adelaide Hospital", "No restriction listed"],
      ["Lyell McEwin Hospital", "0800-2000"]
    ] } },
    { title: "Stroke Thrombolysis Services (STS)", text: "Country hospitals with CT capabilities that also offer a range of acute stroke intervention services.", table: { head: ["Hospital", "Hours"], rows: [
      ["Mount Gambier Hospital", "No restriction listed"],
      ["Naracoorte Hospital", "0830-1630, Mon-Fri"],
      ["Port Augusta Hospital", "No restriction listed"],
      ["Port Lincoln Hospital", "No restriction listed"],
      ["Port Pirie Hospital", "No restriction listed"],
      ["Riverland General Hospital (Berri)", "No restriction listed"],
      ["Wallaroo Hospital", "0830-1530, Mon-Fri"],
      ["Whyalla Hospital", "No restriction listed"]
    ] } },
    { title: "Definitions (CPG-018-P)", table: { head: ["Term", "Meaning"], rows: [
      ["LVO", "Large vessel occlusion: blockages of the proximal intracranial anterior and posterior circulation, about 24% to 46% of acute ischaemic strokes"],
      ["Physiological abnormality", "One or two SAAS RDR Observation Chart Red flags (or any 3 Yellow), excluding pain, after standard pre-hospital treatment"],
      ["Unstable", "Physiological abnormality with signs of physiological deterioration or significant fluctuations in clinical presentation after standard pre-hospital treatment"],
      ["STS", "A hospital service with emergency access to a CT scan and thrombolysis, a drug used within the first few hours of stroke to dissolve a clot"]
    ] } }
  ],
  links: [ { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" } ],

  quiz: [
    { q: "Which three things does CPG-018-P add to universal care in a suspected stroke?", options: [
        "Aspirin, oxygen and a 12 lead",
        "ROSIER and ACT; the BGL; a semi-recumbent posture if clinically appropriate",
        "GCS, temperature and a fluid bolus" ], answer: 1,
      why: "Universal care including ROSIER and ACT, the BGL (treat below 3.5 mmol/L as per CPG-009-P), and semi-recumbent posture to optimise cerebral perfusion and minimise cerebral oedema." },
    { q: "When is ACT used?", options: ["Only if ROSIER is 0 or less", "In every patient with a positive ROSIER", "Only in patients under 24 hours from onset"], answer: 1,
      why: "The ACT algorithm should be used in all patients with a positive ROSIER, to identify possible LVO strokes." },
    { q: "When is ACT positive?", options: ["Arm weakness alone", "Arm weakness AND either Chat or Tap positive", "Slurred speech"], answer: 1,
      why: "CTL-066: ACT positive if Arm positive and Chat or Tap positive. Slurring alone is not a severe language deficit." },
    { q: "Your stroke patient is unstable. Where do they go?", options: ["The closest ED, and request clinical support", "The RAH, whatever the distance", "The closest STS, even if it's further"], answer: 0,
      why: "Unstable, clinically suspected stroke patients: transport to the closest ED for initial treatment and request clinical support." },
    { q: "ROSIER positive, ACT negative, independent. What is the Code Stroke time limit?", options: ["Under 4 hours", "Under 9 hours from onset to arrival at the closest CSU/STS", "Under 24 hours"], answer: 1,
      why: "Version 6.0 extended it to under 9 hours from symptom onset to arrival at the closest available CSU/STS." },
    { q: "ROSIER positive, ACT positive, independent. What is the time limit to arrival at the RAH?", options: ["Under 4.5 hours", "Under 9 hours", "Under 24 hours"], answer: 2,
      why: "ACT positive: activate Code Stroke if independent, under 24 hrs from onset to arrival at the RAH, and under 60 mins travel time." },
    { q: "ROSIER positive, ACT negative, all criteria met, but 100 minutes to the STS. What does the guideline offer?", options: [
        "Not eligible: go to the nearest clinic",
        "Consider transport direct to the CSU/STS (Code Stroke activation), or to an alternate destination such as a country ED, and retrieval",
        "Wait on scene for retrieval" ], answer: 1,
      why: "Those are the two options, and the principle says to consider EOC Clinician involvement for stable, eligible patients outside 60 minutes." },
    { q: "ACT positive, but the RAH is hours away. Which is an option in CPG-018-P?", options: [
        "An alternate destination (CSU/STS preferred) and retrieval",
        "Treat as ACT negative",
        "Only a country ED, never a CSU/STS" ], answer: 0,
      why: "Over 60 mins to the RAH: consider transport direct to the RAH (Code Stroke activation), or to an alternate destination (CSU/STS preferred) and retrieval." },
    { q: "What does the Code Stroke notification include?", options: [
        "Only the patient's name",
        "Via the SAAS Code Notification Line or local processes, using ISBAR: the eligibility criteria, the ETA, and if IV access couldn't be achieved",
        "Nothing until arrival" ], answer: 1,
      why: "Then confirm Code Stroke arrival to the receiving hospital ED via SAGRN notification." },
    { q: "When do you put in the two 18 g cannulas and do the 12 lead?", options: [
        "Always, before you leave the house",
        "Provided there's no delay in transport time",
        "Never: that's for the hospital" ], answer: 1,
      why: "Provided no delay in transport time, consider 18 g IV access in each arm and a 12 lead ECG." },
    { q: "ROSIER is 0, but there's sudden vertigo, double vision and ataxia. What does the guideline say?", options: [
        "Not a stroke: no further action",
        "Concerned about a subtle or posterior stroke: call the CSU/STS to discuss",
        "Activate Code Stroke to the RAH" ], answer: 1,
      why: "ROSIER 0 or less but concerned about a subtle or posterior stroke: call the CSU/STS to discuss, then the closest CSU/STS if under 60 mins, or an ED in a country area if unsuitable to bypass." },
    { q: "What does the ICP stroke guideline (CPG-048-ICP) add?", options: [
        "A thrombolysis drug",
        "No stroke medicine or procedure: the same pathways",
        "Permission to skip ROSIER" ], answer: 1,
      why: "CPG-048-ICP follows the same pathway. Any treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer." }
  ],

  practical: {
    title: "Practical: a 30-second crew brief and the Code Stroke call",
    intro: "Optional. In pairs, at the station or with your local AO team. Written by DSY: check it with your lead instructor.",
    equipment: ["Your ROSIER+ACT card (CTL-066)", "A glucometer (or a training device)", "A phone, or a partner playing the stroke coordinator"],
    steps: [
      { t: "ROSIER and ACT", text: "Take turns as the patient. Score ROSIER aloud, then Arm, Chat and Tap. Say whether ACT is positive and why." },
      { t: "Brief the crew", text: "In 30 seconds, tell the arriving AO crew what you've found, where you're going and what you need from each of them: carry chair, stretcher, monitor, driving." },
      { t: "Make the call", text: "Role-play the Code Stroke notification using ISBAR: eligibility criteria, ETA, and whether you have IV access." }
    ],
    good: ["BGL and onset time before the destination decision", "ACT done on every positive ROSIER", "The crew knows their jobs before you leave the room", "The call covers the criteria, the ETA and the IV access"],
    note: "Suggested activities written for training."
  },

  podcast: {
    title: "The Resus Room: stroke episodes",
    summary: "The Resus Room is a UK emergency medicine podcast. Its 2019 archive has \"Stroke; Roadside to Resus\" (July 2019) and \"Stroke Management; Roadside to Resus\" (August 2019). Optional listening. It reflects UK practice from 2019, so where it differs from CPG-018-P, follow the guideline.",
    link: "https://theresusroom.libsyn.com/2019",
    linkLabel: "Open The Resus Room 2019 episodes"
  }
};
