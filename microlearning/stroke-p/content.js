/* Stroke - Paramedic First Response microlearning (theme started 15 Dec 2026; see
   .claude/status/paramedic-first-response.md). Content only: the layout lives in ../shared/module.js.
   Sources (SAAS, exported 31.08.2026):
   - CPG-018-P Stroke - P v6.0 (25 June 2026). No review date is shown in the export.
   - CPG-009-P Hypoglycaemia - P v5.1 (22 March 2022), with the adult doses from the SAAS Clinical app medicine table
     (DMO-011 glucagon, DMO-012 glucose gel 40%, DMO-013 glucose 10%; paramedic scope "Y").
   - CPG-048-ICP Stroke - ICP v6.1 (25 June 2026): for the ICP awareness box only.
   - CTL-066 ROSIER+ACT Assessment Screening Tool.
   Regional context from the owner (15 Dec 2026): the paramedic is the highest clinical level on these jobs and may well
   travel with the transporting AO or AR crew; there is no clinical support to request; the EOC Clinician can be used
   for advice on any job. The SAAS guidelines are written for generic (metro) paramedic practice; this module brings
   them into the regional setting, as a refresher of the key interventions and treatments.
   Written by DSY and labelled on the page: the regional notes, the checker scenarios and travel times, the practical. */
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
var SP_NO_SUPPORT = "Clinical support: the guideline says request it, but in Paramedic First Response there is none. You are the highest clinical level: call the EOC Clinician for advice if you need it (regional context, owner)";

window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Stroke: Paramedic First Response",
  subtitle: "Paramedic First Response microlearning",
  headline: "A refresher for regional paramedics: where you add value on a stroke job",
  lead: "Out here you're the highest clinical level on the job, the volunteer crew transports, and you'll often travel with them. Stroke jobs may be few and far between, so this is a refresher of what the paramedic guideline asks you to do: ACT and the LVO pathway, the hypoglycaemia treatments, the destination from a long way out, the Code Stroke call, and the lines and 12 lead on the road.",
  minutes: 20,

  protocol: {
    code: "CPG-018-P", name: "Stroke - P", version: "v6.0 (25 June 2026)", exported: "31 August 2026",
    also: [
      { code: "CPG-009-P", name: "Hypoglycaemia - P", version: "v5.1 (22 March 2022)" },
      { code: "CPG-048-ICP", name: "Stroke - ICP", version: "v6.1 (25 June 2026), awareness only" },
      { code: "CTL-066", name: "ROSIER+ACT Assessment Screening Tool", version: "exported 31 August 2026" }
    ]
  },
  relatedCodes: ["CPP-016-AO"],
  footerNotes: [
    "CPG-018-P gives no stroke medicines. Hypoglycaemia doses are from CPG-009-P and the SAAS Clinical app medicine table: always check the app.",
    "The SAAS guidelines are written for generic paramedic practice. The regional notes (no clinical support, travelling with the crew, the EOC Clinician for advice) are the lead instructor's. The checker scenarios, travel times and practical were written by DSY. Check them with your lead instructor."
  ],

  video: { src: "intro.mp4?v=3", poster: "intro-poster.jpg", title: "Stroke: Paramedic First Response" },
  intro: [
    "Rapid early assessment and intervention in stroke are associated with significant improvement in patient outcome, especially if managed in a Comprehensive Stroke Unit (CSU). Stroke Thrombolysis Services (STS) are country hospitals that have CT capabilities and also offer a range of acute stroke intervention services. A hospital with stroke inpatient services is the preferred destination for all patients with symptoms of a previously undiagnosed stroke, irrespective of the time since onset.",
    "ROSIER is the preferred stroke recognition tool in South Australia. ACT (Arm, Chat, Tap) is then used in every patient with a positive ROSIER, to identify a possible large vessel occlusion (LVO) stroke that may benefit from expedited endovascular thrombectomy (clot retrieval).",
    "The guideline is written for paramedic practice in general, much of it metropolitan. On the Eyre Peninsula the Stroke Thrombolysis Services are Port Lincoln, Whyalla and Port Augusta, the RAH is always well over 60 minutes away, and there is no clinical support to call. You are the highest clinical level on the job, and the EOC Clinician is there for advice on any job."
  ],

  keyPointsTitle: "Key points",
  keyPoints: [
    { title: "What changed in version 6.0 (25 June 2026)", tone: "warn", items: [
      "Code Stroke eligibility for ROSIER positive patients is extended to up to 9 hours from symptom onset",
      "A patient with ROSIER 0 or less may still have a subtle or posterior stroke: call for advice"
    ], note: "From the guideline's version history." },
    { title: "Where the paramedic adds value", items: [
      "ACT on every positive ROSIER: it spots a possible LVO and changes the destination to the RAH pathway",
      "A low BGL treated at paramedic level: IM glucagon or IV glucose 10%, then reassess",
      "The destination decision from a long way out, with the EOC Clinician when every stroke unit is over 60 minutes",
      "A subtle or posterior stroke recognised even when ROSIER is 0 or less: call the CSU/STS to discuss",
      "The Code Stroke notification, including whether you have IV access",
      "Two 18 g cannulas and a 12 lead on the road, if they don't delay transport",
      "Spotting deterioration and changing to the closest ED",
      "Bringing in other guidelines when the patient needs them, as CPG-009-P is used here for a low BGL",
      "After handover at a small local hospital: help with ongoing care and the retrieval arrangements if they need you"
    ], note: "A summary of CPG-018-P and CPG-009-P at paramedic level, put together by DSY. The last two points are the lead instructor's (15 Dec 2026)." },
    { title: "Universal care first", check: { q: "What three things does CPG-018-P add to universal care in a suspected stroke?", a: "ROSIER and ACT; the BGL (below 3.5 mmol/L, treat as per CPG-009-P Hypoglycaemia); and, if clinically appropriate, a semi-recumbent posture to optimise cerebral perfusion and minimise cerebral oedema." }, items: [
      "ROSIER and ACT assessment (CTL-066)",
      "Assess the BGL, and treat if below 3.5 mmol/L as per Hypoglycaemia CPG-009-P",
      "If clinically appropriate, posture semi-recumbent to optimise cerebral perfusion and minimise cerebral oedema",
      "Record the symptom onset time, or the time last seen well (CTL-066)"
    ] },
    { title: "Low BGL: the paramedic options (CPG-009-P, adult)", items: [
      "Oral carbohydrates or oral glucose 15 g, if GCS allows",
      "or IM glucagon 1 mg (single dose; if no reversal within 10 minutes, consider IV glucose)",
      "or IV glucose 10%, titrated against GCS and BGL (up to 25 g, 250 mL): first ensure IV patency with a saline flush, and follow the infusion with IV saline 100 mL",
      "No return of normal neurological function despite treatment: transport, and call the EOC Clinician if you need advice. Reassess for stroke"
    ], note: "CPG-009-P v5.1, doses from the SAAS Clinical app (DMO-011, DMO-012, DMO-013). Stroke can affect swallowing: think before giving anything by mouth (general teaching)." },
    { title: "Unstable? Closest ED", tone: "no", items: [
      "An unstable, clinically suspected stroke patient goes to the closest ED for initial treatment",
      "The guideline adds “request clinical support”. In Paramedic First Response there is none: you are the clinical support. Call the EOC Clinician for advice if you need it"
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
    { title: "In the regions: Paramedic First Response", tone: "warn", items: [
      "You're the highest clinical level on the job. There's no clinical support to call; the EOC Clinician is there for advice on any job",
      "You'll often travel with the transporting AO or AR crew. That's where the lines, the 12 lead and the reassessment happen",
      "Guidelines overlap. A stroke patient may need another guideline too (a low BGL, a seizure, the airway): use each one to the extent of your scope to give the right treatment",
      "The local hospital may want your help after handover: ongoing care while the patient waits, and the retrieval arrangements",
      "Use the minutes before the crew arrives: BGL, ROSIER and ACT, the onset or last-seen-well time, pre-morbid independence, and the ID and family phone number while the family is in the room",
      "Work out your travel times early: to the closest CSU/STS, and to the RAH if ACT is positive. Stable, eligible and over 60 minutes? Call the EOC Clinician while you wait for the crew, not after you load",
      "Hand the crew the carry chair and stretcher, the obs and the driving. Brief the driver on emergency driving for a Code Stroke patient",
      "If the patient becomes unstable on the road, the closest ED changes as you drive: know the hospitals on your route"
    ], note: "The first four points are the lead instructor's (15 Dec 2026). The rest are DSY suggestions built on CPG-018-P: check them with your lead instructor." },
    { title: "Intensive care paramedic scope (awareness)", items: [
      "CPG-048-ICP Stroke - ICP (v6.1, 25 June 2026) has the same universal care, ROSIER and ACT pathways, Code Stroke steps and destinations as the paramedic guideline",
      "It adds no stroke medicine or procedure",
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
      if (v.bgl < 3.5) alerts.push("BGL is below 3.5 mmol/L: treat as per CPG-009-P Hypoglycaemia (adult: oral glucose 15 g if GCS allows, IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL), reassess (CTL-066), then continue the stroke assessment.");
      if (v.unstable) return { tone: "bad", headline: "Unstable: closest ED", alerts: alerts,
        why: ["Unstable, clinically suspected stroke"],
        actions: ["Transport to the closest ED for initial treatment", SP_NO_SUPPORT] };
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

  referenceTitle: "ROSIER, ACT, hypoglycaemia doses and stroke facilities",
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
    { title: "Hypoglycaemia: adult doses (CPG-009-P, SAAS Clinical app)", table: { head: ["Medicine", "Route and dose", "Notes"], rows: [
      ["Glucose gel 40% (DMO-012)", "PO, up to 15 g, single dose", "If GCS allows. Titrate against neurological function"],
      ["Glucagon (DMO-011)", "IM, 1 mg, single dose", "Reconstitute with water for injection. No reversal within 10 minutes: consider IV glucose"],
      ["Glucose 10% (DMO-013)", "IV/IO, up to 25 g (250 mL), titrate to effect", "Against GCS and BGL. Ensure IV patency with a saline flush first; follow with saline 100 mL"]
    ] }, text: "Adult rows from the SAAS Clinical app medicine table (paramedic scope \"Y\"), read 15 Dec 2026. Always check the current app." },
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
    { q: "An adult with stroke signs has a BGL of 2.6 and a GCS of 12. Which is a paramedic option in CPG-009-P?", options: [
        "IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL",
        "IV glucose 50% 50 mL",
        "Nothing until hospital" ], answer: 0,
      why: "CPG-009-P (adult): oral glucose 15 g if GCS allows, or IM glucagon 1 mg, or IV glucose 10% titrated against GCS and BGL, after a saline flush and followed by IV saline 100 mL." },
    { q: "When is ACT used?", options: ["Only if ROSIER is 0 or less", "In every patient with a positive ROSIER", "Only in patients under 24 hours from onset"], answer: 1,
      why: "The ACT algorithm should be used in all patients with a positive ROSIER, to identify possible LVO strokes." },
    { q: "When is ACT positive?", options: ["Arm weakness alone", "Arm weakness AND either Chat or Tap positive", "Slurred speech"], answer: 1,
      why: "CTL-066: ACT positive if Arm positive and Chat or Tap positive. Slurring alone is not a severe language deficit." },
    { q: "Your stroke patient becomes unstable on the road. What now?", options: [
        "Keep going to the stroke unit",
        "Change to the closest ED. There's no clinical support out here: call the EOC Clinician for advice if you need it",
        "Pull over and wait for retrieval" ], answer: 1,
      why: "CPG-018-P: unstable, clinically suspected stroke patients go to the closest ED for initial treatment. The guideline also says request clinical support; in Paramedic First Response there is none, so the EOC Clinician is your advice line (lead instructor)." },
    { q: "ROSIER positive, ACT negative, independent. What is the Code Stroke time limit?", options: ["Under 4 hours", "Under 9 hours from onset to arrival at the closest CSU/STS", "Under 24 hours"], answer: 1,
      why: "Version 6.0 extended it to under 9 hours from symptom onset to arrival at the closest available CSU/STS." },
    { q: "ROSIER positive, ACT positive, independent. What is the time limit to arrival at the RAH?", options: ["Under 4.5 hours", "Under 9 hours", "Under 24 hours"], answer: 2,
      why: "ACT positive: activate Code Stroke if independent, under 24 hrs from onset to arrival at the RAH, and under 60 mins travel time." },
    { q: "ACT positive, but the RAH is hours away. Which is an option in CPG-018-P?", options: [
        "An alternate destination (CSU/STS preferred) and retrieval",
        "Treat as ACT negative",
        "Only a country ED, never a CSU/STS" ], answer: 0,
      why: "Over 60 mins to the RAH: consider transport direct to the RAH (Code Stroke activation), or to an alternate destination (CSU/STS preferred) and retrieval." },
    { q: "Stable and eligible, but every stroke unit is over 60 minutes away. What does the guideline's principle suggest?", options: [
        "Consider EOC Clinician involvement to identify the most appropriate transport plan",
        "Always go to the nearest hospital",
        "Wait on scene for retrieval" ], answer: 0,
      why: "CPG-018-P principle: consider EOC Clinician involvement for clinically stable, eligible stroke patients outside 60 minutes travel time to a CSU/STS." },
    { q: "What does the Code Stroke notification include?", options: [
        "Only the patient's name",
        "Via the SAAS Code Notification Line or local processes, using ISBAR: the eligibility criteria, the ETA, and if IV access couldn't be achieved",
        "Nothing until arrival" ], answer: 1,
      why: "Then confirm Code Stroke arrival to the receiving hospital ED via SAGRN notification." },
    { q: "When do you put in the two 18 g cannulas and do the 12 lead?", options: [
        "Always, before you leave the house",
        "Provided there's no delay in transport time: usually on the road, travelling with the crew",
        "Never: that's for the hospital" ], answer: 1,
      why: "CPG-018-P: provided no delay in transport time, consider 18 g IV access each arm and a 12 lead ECG." },
    { q: "ROSIER is 0, but there's sudden vertigo, double vision and ataxia. What does the guideline say?", options: [
        "Not a stroke: no further action",
        "Concerned about a subtle or posterior stroke: call the CSU/STS to discuss",
        "Activate Code Stroke to the RAH" ], answer: 1,
      why: "ROSIER 0 or less but concerned about a subtle or posterior stroke: call the CSU/STS to discuss, then the closest CSU/STS if under 60 mins, or an ED in a country area if unsuitable to bypass." }
  ],

  practical: {
    title: "Practical: a 30-second crew brief and the Code Stroke call",
    intro: "Optional. In pairs, at the station or with your local AO team. Written by DSY: check it with your lead instructor.",
    equipment: ["Your ROSIER+ACT card (CTL-066)", "A glucometer (or a training device)", "A phone, or a partner playing the stroke coordinator"],
    steps: [
      { t: "ROSIER and ACT", text: "Take turns as the patient. Score ROSIER aloud, then Arm, Chat and Tap. Say whether ACT is positive and why." },
      { t: "Low sugar", text: "Talk through the three adult options in CPG-009-P and when you'd pick each one. Check the doses in the SAAS Clinical app." },
      { t: "Brief the crew", text: "In 30 seconds, tell the arriving AO crew what you've found, where you're going and what you need from each of them: carry chair, stretcher, obs, driving. Say that you're travelling with them." },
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
