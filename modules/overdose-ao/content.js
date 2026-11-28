/* Narcotic overdose - AO walk-through scenario (Dorothy, 74, prescribed opioids, Cowell), with a short Ambulance
   Responder version (?scope=ar). Content only: the layout lives in /microlearning/shared/module.js. Built 28 Nov 2026 with
   the overdose module, on SAAS CPP-011-AO Narcotic Overdose - AO v4.0 (8 December 2016), CPP-004-AO Basic Care and Life
   Support - AO v4.0, CPP-025-AR Basic Care and Life Support - AR v2.0 (4 January 2019; there is no AR narcotic overdose
   protocol: owner chose a short AR version), CPPRO-011 Intramuscular Injection v1.0; naloxone presentation and syringe
   from the SAAS Clinical app (DMO-024). The story, scene, people, observations, timings and EOC Clinician replies
   (including the advice about the patches) are a new training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,
  draft: false,
  title: "Narcotic overdose - AO",
  subtitle: "Walk-through scenario: 2-person volunteer AO crew",
  headline: "Dorothy, 74: hard to wake after a change to her pain patches, Cowell, 1040",
  lead: "An older woman on prescribed opioids who is hard to wake and barely breathing, for a two-person volunteer AO crew, with eight break points for discussion, skills practice and decisions. Use the Facilitator version to run it as a group, or send the Student version to work through on a phone.",
  minutes: 75,

  protocol: {
    code: "CPP-011-AO", name: "Narcotic Overdose - AO", version: "v4.0 (8 December 2016)", exported: "31 August 2026",
    also: [{ code: "CPP-004-AO", name: "Basic Care and Life Support - AO", version: "v4.0 (8 December 2016)" },
           { code: "CPPRO-011", name: "Intramuscular Injection", version: "v1.0 (5 July 2017)" }]
  },
  footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
    "CPP-011-AO dates from 2016: check the SAAS Clinical app for any newer version. The naloxone presentation and syringe come from the SAAS Clinical app."],

  panels: [
    { title: "Overview", blocks: [
      { text: "A 74 year old woman with chronic back pain is found hard to wake by her husband in their home in Cowell. Her GP changed her pain patches two days ago, and she took extra pain tablets overnight. Cowell Hospital is 5 minutes away; paramedic backup is about 70 minutes." },
      { box: { title: "Learning objectives", items: [
        "Recognise that a narcotic overdose may come from prescribed medicines",
        "Decide the path from the breathing and the airway: effective breathing with intact gag and cough, or ineffective breathing with the airway compromised",
        "Manage the airway and give effective IPPV with a bag-valve-mask",
        { scope: "ao", text: "Consult the EOC Clinician and give IM naloxone 400 microg as advised, aiming for effective breathing with the minimum dose" },
        { scope: "ar", text: "Request clinical support, and consult the EOC Clinician for treatment advice and transport (CPP-025-AR): no naloxone at AR level" },
        "Transport to definitive care, notify the receiving facility, and deliver an ISBAR handover"
      ] } },
      { box: { title: "Required equipment", items: [
        "PPE, response bag, Corpuls3 (SpO2, ECG, NIBP), BGL meter, torch for the pupils",
        "Oxygen, BVM with reservoir, suction, oropharyngeal airways",
        { scope: "ao", text: "Naloxone 400 microg/1 mL ampoules, 3 mL syringes, drawing-up and IM needles, alcohol swabs, sharps container; nasopharyngeal airways" },
        "A zip-lock bag for any medicines and patches, stretcher, ePCR tablet"
      ] } },
      { box: { title: "Timing and resources", items: [
        "Pre-brief about 10 minutes; walk-through 45 to 55 minutes; debrief 10 to 15 minutes",
        "Cowell Hospital: about 5 minutes",
        "Paramedic backup: about 70 minutes",
        "EOC Clinician: available by phone"
      ] } },
      { box: { title: "Crew roles", items: [
        "Clinician (AO1): patient contact, the airway and IPPV, assessment, decisions, medicines",
        "Driver (AO2): the medicines and the history, Corpuls3 and observations, the calls, equipment, the stretcher"
      ] } }
    ] },

    { title: "Pre-brief: the narcotic overdose protocol", blocks: [
      { text: "About 10 minutes. Read this together before the scenario." },
      { scope: "ao", steps: [
        { t: "Effective breathing, airway patent (intact gag and cough reflexes)", text: "Basic care. Consider clinical support. Provide transport and notify the receiving facility." },
        { t: "Ineffective breathing, airway compromised (absent gag and cough reflexes)", text: "If unresponsive and pulseless, start CPR as per CPP-002-AO (adult) or CPP-043-AO (paediatric)." },
        { t: "Basic care including IPPV" },
        { t: "Consult the EOC Clinician", text: "Who may advise IM naloxone 400 microg, and repeat doses as directed." },
        { t: "Request clinical support, transport and notify" }
      ] },
      { scope: "ar", steps: [
        { t: "No AR narcotic overdose protocol", text: "Naloxone is not at AR level. Work from CPP-025-AR Basic Care and Life Support." },
        { t: "Airway", text: "Manual procedures such as a jaw lift, suction and an oropharyngeal airway." },
        { t: "Breathing", text: "Supplemental oxygen by face mask or non-rebreather mask, or IPPV with a bag-valve-mask as required." },
        { t: "Resuscitation", text: "If the patient becomes unresponsive with absent or abnormal breathing, commence resuscitation." },
        { t: "Clinical support and the EOC Clinician", text: "Consider clinical support. Consult the EOC Clinician for treatment advice and before transport: transport and cancel clinical support, transport and RV en route, or monitoring until clinical support arrives." }
      ] },
      { box: { title: "Why it matters (protocol principle)", items: [
        "Narcotic overdose may present from recreational and prescribed medication use",
        "In adults, the aim is airway control and effective ventilation, using oxygen and the minimum dose of naloxone",
        "For children, doses are designed to cause complete reversal",
        "Transport to definitive care is the desired end-point for adults and children"
      ] } },
      { box: { title: "General teaching (not in the protocol)", tone: "warn", items: [
        "Look at the medicine packets, the patches and the dates: they tell you what was taken and when",
        "Older people on several medicines may not look like a 'typical' overdose",
        "Bag the medicines and any patches and bring them with the patient"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "A Tuesday in late November, 1040. You and your crew partner are paged in Cowell to a house in Cowell: about 6 minutes." },
      { box: { title: "MDT display", items: [
        "Priority 1, unconscious / hard to wake, 74 year old female",
        "Caller: husband (Bill). \"She won't wake up properly and she's snoring funny\"",
        "On pain patches and tablets for her back",
        "Front door open"
      ] } },
      { breakpoint: { title: "En-route planning", type: "Discussion",
        prompts: ["What could cause a 74 year old to be hard to wake?", "What does 'snoring funny' make you think of?", "What kit goes in first?", "Clinical support is 70 minutes away and the hospital 5. What's your plan?"],
        expected: [
          "Many causes: low BGL, stroke, infection, a head injury, and her medicines. Narcotic overdose may come from prescribed medicines (CPP-011-AO)",
          "Snoring in someone hard to wake: a partly blocked airway. Plan to manage it first",
          "Kit in first: response bag, oxygen and BVM, suction, airways, BGL meter, Corpuls3",
          { scope: "ao", text: "Clinical support is 70 minutes: request it early if the breathing is ineffective (CPP-011-AO). The hospital is close" },
          { scope: "ar", text: "Clinical support is 70 minutes: consider it early. The EOC Clinician consult comes before transport (CPP-025-AR)" },
          "Roles: the Clinician takes the airway; the Driver takes the medicines, the history and the obs"
        ],
        teaching: ["Ask the caller to bring all her tablets and patches to the door", "Expect the airway before anything else"],
        teachingNote: "General teaching, from the scenario, except where a protocol is named.",
        realJob: "A 'hard to wake' job in an older person can be anything. Go in ready for the airway.",
        decisions: [{ q: "Where may a narcotic overdose come from?", options: ["Only illegal drugs", "Recreational and prescribed medication use", "Only injected drugs"], answer: 1,
          why: "CPP-011-AO: narcotic overdose may present from recreational and prescribed medication use." }]
      } },
      { text: "1043: a remark on the MDT: \"HUSBAND SAYS SHE HAD SOME EXTRA PAIN TABLETS IN THE NIGHT.\"", muted: true }
    ] },

    { title: "On arrival", blocks: [
      { text: "1046. A tidy house. Bill, 77, takes you to the bedroom. Dorothy is lying on her back in bed, eyes closed, snoring loudly with pauses between breaths. On the bedside table: a box of oxycodone tablets, a blister strip with several gaps, and the packet for her new patches. Bill: \"The doctor changed her patches on Sunday. She was up in the night with her back.\"" },
      { breakpoint: { title: "The doorway and the bedroom", type: "Discussion",
        prompts: ["What do you see from the doorway?", "What does the Driver do with the medicines?", "What do you ask Bill?", "Any hazards?"],
        expected: [
          "Snoring with pauses between breaths: a compromised airway and ineffective breathing until proved otherwise",
          "Gather the oxycodone, the blister strip, the patch packets; note the doses and dates (general teaching)",
          "When she was last normal, what she took and when, the patch change, her other medicines and history",
          "On her back in a soft bed: move the pillows, get access to her head; a bed is hard for IPPV and CPR"
        ],
        teaching: ["Snoring is an airway problem, not sleep", "The medicines on the bedside table are part of the history"],
        teachingNote: "General teaching, from the scenario.",
        realJob: "Bedrooms are tight. Decide quickly whether you work on the bed or move her to the floor.",
        decisions: [{ q: "Dorothy is snoring with pauses between breaths. What does that suggest?", options: ["Deep sleep", "A partly blocked airway and ineffective breathing", "Nothing until you have the obs"], answer: 1,
          why: "General teaching: snoring in an unresponsive patient is a partly obstructed airway. Assess the breathing and the airway reflexes (CPP-011-AO)." }]
      } }
    ] },

    { title: "Patient contact and primary survey", blocks: [
      { box: { title: "What you find (1048)", items: [
        "Airway: snoring; it opens with a head tilt and jaw lift. She tolerates an oropharyngeal airway with no gag and no cough",
        "Breathing: 6 a minute, shallow, with long pauses; lips dusky",
        "Circulation: radial pulse 58, regular; skin cool and dry",
        "Disability: responds to pain only with a groan, pinpoint pupils. Exposure: two fentanyl patches on her upper back, one dated Sunday and an older one"
      ] } },
      { box: { title: "History (Bill)", items: [
        "Osteoarthritis and chronic back pain; high blood pressure",
        "New, stronger patch started on Sunday. Bill isn't sure the old one came off",
        "Up at 0300 with pain: took \"a couple\" of extra oxycodone, maybe more. Last seen talking normally at 0330",
        "No allergies. About 60 kg"
      ] } },
      { table: { title: "Observations (1048)", table: { head: ["HR", "BP", "RR", "SpO2", "GCS", "Pupils", "BGL"], rows: [["58", "108/62", "6, shallow", "84% (air)", "6 (E1 V1 M4)", "Pinpoint", "5.9"]] } } },
      { breakpoint: { title: "Which path?", type: "Decision making",
        prompts: ["Effective or ineffective breathing? Why?", "Is the airway patent: what tells you?", "What does the BGL rule out?", "Which path does the protocol take?"],
        expected: [
          "Ineffective breathing: 6 a minute, shallow, SpO2 84% on air",
          "Airway compromised: she accepts an oropharyngeal airway with no gag and no cough (absent gag and cough reflexes)",
          "BGL 5.9: not hypoglycaemia",
          "Ineffective breathing, airway compromised: she has a pulse, so basic care including IPPV (CPP-011-AO)"
        ],
        teaching: ["The gag and cough reflexes decide which path the protocol takes", "Check the pulse: no pulse means CPR first"],
        teachingNote: "From CPP-011-AO and CPP-004-AO.",
        realJob: "Say the path out loud to your partner: \"Ineffective breathing, no gag. IPPV now.\"",
        decisions: [{ q: "RR 6, SpO2 84%, accepts an OPA with no gag. Which path?", options: [
          "Effective breathing, airway patent: transport",
          "Ineffective breathing, airway compromised: basic care including IPPV",
          "Wait and repeat the obs in 5 minutes" ], answer: 1,
          why: "CPP-011-AO: ineffective breathing with the airway compromised (absent gag and cough reflexes) means basic care including IPPV." }],
        cards: [{ q: "What separates the two paths in CPP-011-AO?", a: "Effective breathing with a patent airway (intact gag and cough reflexes), or ineffective breathing with the airway compromised (absent gag and cough reflexes)." }]
      } }
    ] },

    { title: "The airway and IPPV", blocks: [
      { breakpoint: { title: "Ventilating Dorothy", type: "Practical skill",
        prompts: ["Show us: position, airway adjunct, BVM seal.", "How fast and how big are the breaths?", "Who does what with two of you?", "What tells you IPPV is working?"],
        expected: [
          "Pillows out, head tilt and jaw lift, suction if needed, OPA in; BVM with reservoir and oxygen (CPP-004-AO)",
          "Breaths you can see raise the chest, given steadily; don't over-squeeze (general teaching)",
          "Two-person BVM if you can: one holds the seal with both hands, one squeezes. Then the Driver puts the Corpuls3 on",
          "Chest rise, SpO2 climbing, colour improving"
        ],
        teaching: ["A good seal matters more than a big squeeze", "IPPV is the treatment: naloxone comes after the consult"],
        teachingNote: "Breath size and two-person technique are general teaching; IPPV and the airway adjuncts are CPP-004-AO.",
        realJob: "IPPV on a soft bed is hard work. Get her head to the edge of the bed or onto the floor if you need to.",
        decisions: [{ q: "Dorothy has a pulse, RR 6 and no gag. What first?", options: [
          "Draw up naloxone",
          "Airway and IPPV with oxygen",
          "Remove the patches and wait" ], answer: 1,
          why: "CPP-011-AO: basic care including IPPV, then consult the EOC Clinician." }]
      } },
      { text: "1050: IPPV with oxygen through an OPA, two-person seal. Chest rising. 1052: SpO2 93%, HR 64. She still doesn't breathe much on her own.", muted: true }
    ] },

    /* ---------- AO: the consult and IM naloxone ---------- */
    { scope: "ao", title: "The consult and IM naloxone", blocks: [
      { breakpoint: { title: "The consult", type: "Decision making",
        prompts: ["What does the EOC Clinician need to hear?", "What are you asking for?", "What is the aim of naloxone in an adult?", "What about the patches?"],
        expected: [
          "Age, the prescribed opioids (new patch, possibly the old one still on, extra oxycodone overnight), RR 6, no gag, SpO2 84% on air now 93% with IPPV, GCS 6, pinpoint pupils, BGL 5.9, about 60 kg",
          "Advice on IM naloxone (CPP-011-AO)",
          "Airway control and effective ventilation with oxygen and the minimum dose of naloxone, not a wide-awake patient (CPP-011-AO principle)",
          "Tell the EOC Clinician about both patches and ask what they want done with them (general teaching)"
        ],
        teaching: ["Give the EOC Clinician the breathing rate and the reflexes first", "Say what is on her skin and in her blister strip"],
        teachingNote: "The patch question is general teaching; the rest is CPP-011-AO.",
        realJob: "\"Dorothy, 74, prescribed fentanyl patches and oxycodone. New patch Sunday, old one still on, extra oxycodone overnight. RR 6, no gag, pinpoint pupils, GCS 6. SpO2 84 on air, 93 with IPPV. BGL 5.9. About 60 kilos. Requesting advice on naloxone.\"",
        decisions: [{ q: "Can you give naloxone before the consult?", options: ["Yes, the protocol allows it", "No: basic care including IPPV, then consult the EOC Clinician, who may advise it", "Only if she has no pulse"], answer: 1,
          why: "CPP-011-AO: consult the EOC Clinician, who may advise IM naloxone 400 microg." }],
        cards: [{ q: "In an adult, what does naloxone aim for?", a: "Airway control and effective ventilation, with oxygen and the minimum dose of naloxone (CPP-011-AO)." }]
      } },
      { text: "In the scenario, the EOC Clinician at 1053: \"Give IM naloxone 400 micrograms and keep ventilating. Take off the older patch, put it in a bag and bring both packets. Call me back in 5 minutes or sooner if anything changes. I've requested clinical support.\"", muted: true },
      { box: { title: "IM naloxone 400 microg (SAAS Clinical app, CPPRO-011)", tiles: true, steps: [
        { t: "Repeat back", text: "\"Naloxone, 400 micrograms, IM.\" Medication checks with your partner: drug, strength (400 microg in 1 mL), expiry, dose, allergies." },
        { t: "Draw up", text: "1 mL into a 3 mL syringe (SAAS Clinical app), then change to the IM needle." },
        { t: "Inject", text: "Mid anterior-lateral thigh. Swab, 90 degrees, inject slowly, withdraw, straight into the sharps container." },
        { t: "Keep ventilating", text: "The Clinician stays on the airway and IPPV the whole time." },
        { t: "Record", text: "Dose, site and time: 1054. Watch the breathing rate, the SpO2 and the airway reflexes." }
      ] } },
      { breakpoint: { title: "After the naloxone", type: "Practical skill",
        prompts: ["1058: what are you looking for?", "She's breathing 10, gags on the OPA, GCS 9. What now?", "She isn't fully awake. Is that a problem?", "When do you call back?"],
        expected: [
          "Breathing rate and depth, SpO2, the gag and cough reflexes, conscious state",
          "Gagging on the OPA: take it out, keep the airway open, oxygen. Support the breathing if it drops again",
          "No: in adults the aim is airway control and effective ventilation with the minimum dose, not a wide-awake patient (CPP-011-AO)",
          "At 5 minutes as asked, or sooner if the breathing becomes ineffective again: repeat doses only as directed (CPP-011-AO)"
        ],
        teaching: ["A patient who gags on the OPA no longer needs it", "Naloxone can wear off before the opioid does: keep watching (general teaching)"],
        teachingNote: "The OPA point and the wearing-off point are general teaching; the rest is CPP-011-AO.",
        realJob: "Patients can wake confused and frightened. Tell her where she is, and keep Bill close.",
        decisions: [{ q: "After naloxone, RR 10, SpO2 95% on oxygen, GCS 9, gagging on the OPA. What fits CPP-011-AO?", options: [
          "Give another 400 microg to wake her fully",
          "Remove the OPA, oxygen, watch the breathing, update the EOC Clinician, transport",
          "Stop all treatment" ], answer: 1,
          why: "CPP-011-AO: in adults the aim is airway control and effective ventilation with the minimum dose. Repeat doses only as the EOC Clinician directs." }]
      } },
      { text: "1054: naloxone 400 microg IM, left thigh. 1058: RR 10, deeper; gags on the OPA, so it comes out. SpO2 95% on oxygen. GCS 9. The older patch is off and bagged. 1059: EOC Clinician updated: \"No more naloxone for now. Transport to Cowell Hospital and notify them; the paramedics will meet you there.\"", muted: true }
    ] },

    /* ---------- AR: IPPV and the consult ---------- */
    { scope: "ar", title: "IPPV and the consult", blocks: [
      { text: "1052. Dorothy has a pulse but still barely breathes on her own. No naloxone at AR level: the crew keeps ventilating." },
      { breakpoint: { title: "The consult", type: "Decision making",
        prompts: ["What does the EOC Clinician need to hear?", "What are you asking for?", "Which transport options might they give?", "What about the patches?"],
        expected: [
          "Age, the prescribed opioids (new patch, possibly the old one still on, extra oxycodone overnight), RR 6, no gag, SpO2 84% on air now 93% with IPPV, GCS 6, pinpoint pupils, BGL 5.9",
          "Treatment advice and transport (CPP-025-AR). Clinical support requested",
          "Transport and cancel clinical support; transport and RV with clinical support en route; or monitoring until clinical support arrives (CPP-025-AR)",
          "Tell the EOC Clinician about both patches and ask what they want done with them (general teaching)"
        ],
        teaching: ["Give the breathing rate and the reflexes first", "As an AR, IPPV is your treatment: keep it going during the call"],
        teachingNote: "The patch question is general teaching; the rest is CPP-025-AR.",
        realJob: "\"Dorothy, 74, prescribed fentanyl patches and oxycodone. New patch Sunday, old one still on, extra oxycodone overnight. RR 6, no gag, pinpoint pupils, GCS 6. SpO2 84 on air, 93 with IPPV. BGL 5.9. Clinical support requested. We're asking about treatment and transport.\"",
        decisions: [{ q: "As an AR, what can you give Dorothy for the overdose?", options: ["IM naloxone on EOC advice", "No naloxone: airway, IPPV with oxygen, clinical support and the EOC Clinician", "Oral glucose"], answer: 1,
          why: "Naloxone is not at AR level and there is no AR narcotic overdose protocol. CPP-025-AR: airway, oxygen and IPPV, clinical support, and consult the EOC Clinician." }],
        cards: [{ q: "Which airway adjuncts are in CPP-025-AR?", a: "Manual procedures such as a jaw lift, suction and an oropharyngeal airway." }]
      } },
      { text: "In the scenario, the EOC Clinician at 1053: \"Keep up the IPPV with oxygen. Take off the older patch, put it in a bag and bring both packets. Cowell Hospital is 5 minutes and the paramedics are 70: load and go to Cowell Hospital, keep ventilating, and notify them. I'll cancel the paramedic crew and let the hospital know.\"", muted: true },
      { breakpoint: { title: "Ventilating on the move", type: "Practical skill",
        prompts: ["How do you get her to the ambulance while you keep ventilating?", "What are you watching?", "What if she starts gagging on the OPA?", "What if she loses her pulse?"],
        expected: [
          "Plan the move: stretcher to the bedside, a quick slide, ventilate between moves; the Driver drives once she is in",
          "Chest rise, SpO2, pulse, her own breathing, the gag reflex",
          "Gagging: take the OPA out, keep the airway open, oxygen, support the breathing as needed",
          "Unresponsive with absent or abnormal breathing: commence resuscitation (CPP-025-AR)"
        ],
        teaching: ["Short pauses in IPPV only, and plan every move before you make it", "With two of you, ventilating and driving can't overlap: ask the EOC about a driver if you need one (general teaching)"],
        teachingNote: "General teaching, from the scenario, except where a protocol is named.",
        realJob: "Ask Bill or a neighbour to open doors and carry bags. Every second off the BVM counts.",
        decisions: [{ q: "Which transport option did the EOC Clinician choose here?", options: ["Monitoring until clinical support arrives", "Transport to Cowell Hospital, clinical support cancelled", "Transport and RV with clinical support"], answer: 1,
          why: "CPP-025-AR lists three options. In this scenario the hospital is 5 minutes away and the paramedics 70, so the EOC Clinician advised transport and cancelled clinical support." }]
      } },
      { text: "1058: the older patch off and bagged. 1100: still RR 6 on her own, IPPV continuing, SpO2 94%, HR 66, GCS 6.", muted: true }
    ] },

    { title: "Extrication and transport", blocks: [
      { box: { title: "Getting Dorothy to hospital", items: [
        "Stretcher to the bedside; slide sheet; a short carry to the ambulance",
        "The bag of medicines, both patch packets and the removed patch go with her; Bill follows with their neighbour",
        { scope: "ao", text: "Clinician in the back: oxygen, BVM and suction ready, breathing rate and SpO2 watched closely; naloxone dose and time written down" },
        { scope: "ar", text: "Clinician in the back: IPPV continuing with oxygen, suction ready, pulse checked" },
        "Notify Cowell Hospital"
      ] } },
      { scope: "ao", table: { title: "En route (1107)", table: { head: ["HR", "BP", "RR", "SpO2", "GCS", "Pupils"], rows: [["72", "118/68", "10", "96% (oxygen)", "10 (E2 V3 M5)", "Small"]] } } },
      { scope: "ar", table: { title: "En route (1107)", table: { head: ["HR", "BP", "RR", "SpO2", "GCS", "Pupils"], rows: [["66", "112/64", "6 on her own, IPPV", "95% (IPPV)", "6 (E1 V1 M4)", "Pinpoint"]] } } },
      { breakpoint: { title: "Transport and the next few minutes", type: "Decision making",
        prompts: ["Where are you going, and why?", "What are you watching?", "What would make you call the EOC Clinician again?", "Who tells the hospital?"],
        expected: [
          "Cowell Hospital: transport to definitive care, notify the receiving facility (CPP-011-AO principle)",
          "Breathing rate and depth, SpO2, the airway reflexes, conscious state",
          { scope: "ao", text: "Breathing becoming ineffective again: support it with IPPV and consult: repeat doses only as directed (CPP-011-AO)" },
          { scope: "ar", text: "Any change in pulse, breathing or the airway: tell the EOC Clinician; no pulse: resuscitation (CPP-025-AR)" },
          "The Driver notifies the hospital"
        ],
        teaching: ["Short trips go fast: have the handover ready before you arrive", "Keep the bagged medicines with the patient"],
        teachingNote: "General teaching, from the scenario, except where a protocol is named.",
        realJob: "Short trips go fast. Write the times down as they happen.",
        decisions: [{ q: "What is the desired end-point for every narcotic overdose?", options: ["Waking up at home", "Transport to definitive care", "A second dose of naloxone"], answer: 1,
          why: "CPP-011-AO principle: transport to definitive care is the desired end-point for both adults and children." }]
      } }
    ] },

    { title: "Handover", blocks: [
      { text: "1110, Cowell Hospital. The nurse and the on-call doctor meet you in the resus room." },
      { scope: "ao", table: { title: "ISBAR", table: { head: ["", "Example"], rows: [
        ["I", "\"I'm [name], Ambulance Officer from Cowell. This is Dorothy Ainsby, 74.\""],
        ["S", "\"Suspected opioid overdose from her prescribed medicines. Found hard to wake at 1035, RR 6, no gag.\""],
        ["B", "\"Chronic back pain. New, stronger fentanyl patch on Sunday; the old one was still on. Extra oxycodone around 0300. Blood pressure tablets. No allergies. About 60 kilos.\""],
        ["A", "\"On arrival GCS 6, RR 6, SpO2 84% on air, pinpoint pupils, BGL 5.9. IPPV with oxygen from 1050. Naloxone 400 micrograms IM at 1054 on EOC Clinician advice. Now RR 10, SpO2 96% on oxygen, GCS 10, HR 72, BP 118/68.\""],
        ["R", "\"The older patch is off and in this bag with the packets and her tablets. Naloxone can wear off: watch her breathing. Paramedics are on their way here.\""]
      ] } } },
      { scope: "ar", table: { title: "ISBAR", table: { head: ["", "Example"], rows: [
        ["I", "\"I'm [name], Ambulance Responder from Cowell. This is Dorothy Ainsby, 74.\""],
        ["S", "\"Suspected opioid overdose from her prescribed medicines. Found hard to wake at 1035, RR 6, no gag.\""],
        ["B", "\"Chronic back pain. New, stronger fentanyl patch on Sunday; the old one was still on. Extra oxycodone around 0300. Blood pressure tablets. No allergies. About 60 kilos.\""],
        ["A", "\"On arrival GCS 6, RR 6, SpO2 84% on air, pinpoint pupils, BGL 5.9. IPPV with oxygen from 1050 and still needed. Now SpO2 95% with IPPV, GCS 6, HR 66, BP 112/64.\""],
        ["R", "\"No naloxone: we're Ambulance Responders. The older patch is off and in this bag with the packets and her tablets. EOC Clinician consulted at 1053: transport here, clinical support cancelled.\""]
      ] } } },
      { breakpoint: { title: "ISBAR handover", type: "Practical skill",
        prompts: ["Deliver your ISBAR now as if to the doctor.", "Which times must be in it?", "What do you hand over besides Dorothy?"],
        expected: [
          "Last seen normal (0330), found (1035), IPPV started (1050)",
          { scope: "ao", text: "Naloxone: dose, route, site, time and who advised it" },
          { scope: "ar", text: "That no naloxone was given, and the EOC Clinician's advice and time" },
          "The bag of medicines, the packets and the removed patch",
          "The trend: RR, SpO2 and GCS"
        ],
        teaching: ["Hand over the medicines as well as the patient", "Say what wasn't given as well as what was"],
        teachingNote: "General teaching, from the scenario.",
        realJob: "Put the medicine bag in the doctor's hand while you talk.",
        decisions: [{ q: "Which detail matters most for the doctor's next decision?", options: ["The colour of the bedroom", "What she took, when, every medicine given, and the trend", "Who drove"], answer: 1,
          why: "The next clinician plans from what was taken and when, what has been given, and how the breathing is trending (general teaching)." }]
      } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Reflective questions", items: [
        "When did you first think of her medicines as the cause?",
        "How did you decide the path: what told you the breathing was ineffective and the airway compromised?",
        "How did the IPPV go? What made a good seal easier?",
        { scope: "ao", text: "What did you aim for with naloxone? How did you know you'd got there?" },
        { scope: "ar", text: "What could you do for Dorothy without naloxone? What helped most?" },
        "What did you bring to the hospital besides Dorothy?"
      ] } },
      { box: { title: "Take-home messages", tone: "warn", items: [
        "Narcotic overdose may come from prescribed medicines, not only recreational drugs",
        "Breathing and the airway decide the path: effective with intact gag and cough, or ineffective with the airway compromised",
        "No pulse: CPR. Ineffective breathing: basic care including IPPV",
        { scope: "ao", text: "Consult the EOC Clinician, who may advise IM naloxone 400 microg; repeat doses only as directed. In adults, aim for effective breathing with the minimum dose" },
        { scope: "ar", text: "As an AR: airway, oxygen and IPPV, clinical support, and the EOC Clinician for treatment advice and transport (CPP-025-AR). No naloxone" },
        "Transport to definitive care, and notify the receiving facility"
      ] } }
    ] },

    { title: "Scenario variations", optional: true, collapsed: true, chip: "Optional", blocks: [
      { box: { title: "1. She coughs on the OPA", text: "Dorothy is drowsy, breathing 12, and coughs when you try an OPA. Effective breathing, airway patent: basic care, consider clinical support, transport and notify. Discuss what would change your path." } },
      { box: { title: "2. No pulse", text: "When you arrive Dorothy is not breathing and has no pulse. Start CPR as per the adult cardiac arrest protocol. Discuss what the protocol says about the rest." } },
      { box: { title: "3. A grandchild", text: "Bill's 3 year old grandson is found sleepy and floppy with the blister strip. For children, naloxone doses are designed to cause complete reversal (CPP-011-AO). Discuss the paediatric cardiac arrest protocol and the call." } },
      { scope: "ao", box: { title: "4. It wears off", text: "Twenty minutes after the naloxone, Dorothy's breathing slows to 6 again and she stops gagging. Support with IPPV and update the EOC Clinician: repeat doses only as directed." } }
    ] }
  ],

  /* ---------- Ambulance Responder version (no AR narcotic overdose protocol: CPP-025-AR Basic Care) ---------- */
  ar: {
    replace: [["CPP-004-AO", "CPP-025-AR"], ["Ambulance Officer", "Ambulance Responder"], ["AO1", "AR1"], ["AO2", "AR2"], ["AO crew", "AR crew"]],
    title: "Narcotic overdose - AR",
    subtitle: "Walk-through scenario: 2-person volunteer AR crew",
    lead: "An older woman on prescribed opioids who is hard to wake and barely breathing, for a two-person volunteer Ambulance Responder crew, with eight break points for discussion, skills practice and decisions. There is no AR narcotic overdose protocol and no naloxone at AR level: the airway, IPPV, clinical support and the EOC Clinician (CPP-025-AR).",
    protocol: {
      code: "CPP-025-AR", name: "Basic Care and Life Support - AR", version: "v2.0 (4 January 2019)", exported: "31 August 2026",
      also: [{ code: "CPP-011-AO", name: "Narcotic Overdose - AO (for comparison: there is no AR version)", version: "v4.0 (8 December 2016)" }]
    },
    relatedCodes: ["CPP-011-AO"],
    footerNotes: ["This is a new training scenario written by DSY: the patient, story, observations, timings and EOC Clinician replies are fictional. Check it with your lead instructor.",
      "There is no AR narcotic overdose protocol; naloxone is not at AR level. CPP-025-AR dates from 2019: check the SAAS Clinical app for any newer version."]
  }
};
