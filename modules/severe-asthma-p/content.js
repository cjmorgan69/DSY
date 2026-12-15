/* Severe asthma - Paramedic First Response walk-through (Nadia, 31). Content only: the layout lives in
   /microlearning/shared/module.js. Student version only (studentOnly: no Facilitator / Student switch); each break
   point has a "Compare your thinking" button that shows the expected reasoning and teaching points.
   Built 15 Dec 2026 as "paramedic single responder", brought into Paramedic First Response the same day (owner;
   .claude/status/paramedic-first-response.md), from SAAS
   CPG-113-P Asthma (Adult) - P v3.0 (16 June 2022), CTL-049 Asthma Severity Classification, CPG-181-P Prolonged
   Care - P v1.0, the SAAS Clinical app dose table, and CPG-113-ICP for awareness only. The patient, story, places,
   timings, observations, crew names and EOC and EOC Clinician lines are a training scenario written by DSY. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,                  // self-directed: no facilitator version (Paramedic First Response theme)
  expectedTitle: "What a paramedic would do",
  draft: false,
  title: "Severe asthma - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response, AO crew for transport",
  headline: "Nadia, 31: severe asthma on a farm south of Cowell, 2312",
  lead: "You're the paramedic, first on scene in the response vehicle. A young woman with asthma can't get her breath, and the volunteer AO crew is 15 minutes behind you: you'll travel with them. Work through nine break points: grade it, treat it, hand jobs to the crew, and get her to hospital.",
  minutes: 40,

  protocol: {
    code: "CPG-113-P", name: "Asthma (Adult) - P", version: "v3.0 (16 June 2022)", exported: "31 August 2026",
    also: [{ code: "CTL-049", name: "Asthma Severity Classification", version: "exported 31 August 2026" },
           { code: "CPG-181-P", name: "Prolonged Care - P", version: "v1.0 (15 January 2026)" },
           { code: "CPG-113-ICP", name: "Asthma (Adult) - ICP", version: "no version shown; awareness only" }]
  },
  footerNotes: [
    "The patient, story, places, timings, observations, crew and the EOC and EOC Clinician replies are a training scenario written by DSY. Check it with your lead instructor.",
    "ICP treatments are named for awareness only: beyond paramedic scope, only on consult with the EOC Clinician or a SAAS Medical Officer."
  ],

  panels: [
    { title: "Overview", blocks: [
      { box: { title: "Learning objectives", items: [
        "Grade asthma from the doorway with the severity table (CTL-049): any one sign is enough",
        "Give the severe asthma treatment in CPG-113-P before the crew arrives, in a sensible order",
        "Call the EOC Clinician early (there's no clinical support to request), and know what the ICP guideline adds and that it needs a consult",
        "Recognise life-threatening asthma and act: continuous salbutamol, IM adrenaline, saline to 20 mL/kg",
        "Ventilate a life-threatening asthmatic the way the guideline says: inline neb, small, slow, let the chest empty",
        "Use the volunteer AO crew well: one clear job each",
        "Hand over every dose with its time"
      ] } },
      { box: { title: "Your kit (DSY)", items: [
        "Response bag, monitor, oxygen (and a spare cylinder in the vehicle)",
        "Neb masks and bowls; salbutamol 5 mg/2.5 mL nebules (enough to run continuously); ipratropium 500 microg nebules",
        "Prednisolone 25 mg tablets; adrenaline 1 mg/1 mL ampoules with IM needles",
        "IV kit and saline 0.9%; BVM with an inline neb set-up; suction",
        "Phone for the EOC and EOC Clinician"
      ] } },
      { box: { title: "Resources tonight (DSY)", items: [
        "You: the paramedic, first response in a response vehicle from Cowell. No stretcher. You'll travel in with the crew",
        "AO crew CW181 (Cowell, night): paged with you, about 15 minutes behind you",
        "Cowell hospital: about 25 minutes from the farm",
        "Clinical support: none in Paramedic First Response",
        "EOC Clinician: by phone, for advice"
      ] } },
      { box: { title: "The paramedic guideline in one look (CPG-113-P)", tone: "warn", items: [
        "Severe: high-flow oxygen; request early clinical support (out here, the EOC Clinician for advice); neb salbutamol 15 mg and ipratropium 500 microg (salbutamol prn, ipratropium every 20 min, total max 3); prednisolone 50 mg if tolerated and none in 24 hrs; treat as life-threatening if no better; transport and notify",
        "Life-threatening: high-flow oxygen; early clinical support; continuous salbutamol (IPPV: inline, small volumes, slow rates, let the chest deflate); ipratropium 500 microg every 20 min (max 3); consider IM adrenaline 500 microg every 5 min prn and IV saline 250 mL aliquots up to 20 mL/kg (consult if more); priority transport and notify"
      ] } }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "Saturday in July, 2312. A cold, wet night. You're paged with the AO crew CW181 to a farm off the Lincoln Highway, about 25 minutes south of Cowell. You leave straight from the station in the response vehicle. The crew are coming from home." },
      { box: { title: "The job (DSY)", items: [
        "Breathing problems, 31F",
        "Known asthmatic. Ventolin \"isn't working\". Can't talk on the phone: the partner is calling",
        "Farmhouse, gravel drive, gate open. Partner will put the outside lights on"
      ] } },
      { breakpoint: { title: "On the road", type: "Planning",
        prompts: ["What are you expecting? What's the worst case?", "What do you want from the EOC while you drive?", "What do you take in from the vehicle first?"],
        expected: [
          "A reliever that isn't working and a patient who can't talk on the phone: plan for severe or life-threatening asthma",
          "Ask the EOC for CW181's ETA and tell them it's likely severe asthma. Ask for the EOC Clinician to call you as soon as you've graded her",
          "First in: oxygen, the neb kit with salbutamol and ipratropium, the monitor. Adrenaline, IV kit and the BVM in the bag too",
          "You have no stretcher: the crew brings the carry chair and stretcher"
        ],
        teaching: ["The drive is your only planning time. With no partner yet, say the plan out loud to yourself", "Tell the crew early what it is, so they come ready to carry, not walk, the patient"],
        teachingNote: "General teaching (DSY).",
        realJob: "In the regions you're often the first and only clinician for a while. A one-line message to the EOC from the road (likely severe asthma, ETA of the crew please) costs nothing and buys time later.",
        decisions: [{ q: "What's the most useful thing to tell the EOC on the way?", options: [
          "Nothing until you've seen her",
          "Likely severe asthma: what's the crew's ETA, and you'll want the EOC Clinician",
          "Cancel the AO crew until you know more" ], answer: 1,
          why: "Severe and life-threatening asthma both call for early clinical support (CPG-113-P). Out here there is none, so line up the EOC Clinician (regional context, lead instructor). Flagging it early, and knowing when the crew will arrive, shapes everything you do in the first 15 minutes." }]
      } }
    ] },

    { title: "The doorway", blocks: [
      { text: "2334. The partner, Liam, meets you at the back door. \"She's been on the Ventolin all night. Now she can't even talk.\" In the kitchen, Nadia is sitting on a chair turned backwards, leaning on its back, shoulders up. Lips pursed. She looks at you and manages: \"Can't... breathe.\"" },
      { table: { title: "First look and first obs, 2336 (DSY)", table: { head: ["", "Finding"], rows: [
        ["Speech", "Single words"],
        ["Posture and effort", "Upright, can't lie back. Pursed lips. Neck and shoulder muscles working hard"],
        ["Conscious state", "Alert, anxious. GCS 15"],
        ["Chest", "Wheeze on breathing out, quieter at the bases. Chest looks over-inflated"],
        ["Obs", "RR 32, HR 128 regular, BP 138/86, SpO2 91% in air, temp 37.6, skin pale and clammy. Weight about 65 kg"],
        ["Story (from Liam)", "A cold for three days. Ran out of her preventer a fortnight ago. Ventolin every few minutes since 9 pm. No prednisolone at home. One ICU admission for asthma at 19. No allergies, no new foods, no rash"]
      ] } } },
      { breakpoint: { title: "Grade her", type: "Decision",
        prompts: ["Which findings grade her, and to what?", "Could this be anaphylaxis?", "Is she life-threatening yet?"],
        expected: [
          "Severe: words only, increased work of breathing and SpO2 91% in air are each severe signs on their own (CTL-049)",
          "Not life-threatening yet: alert, not exhausted or cyanosed, SpO2 not under 90%",
          "Anaphylaxis is unlikely: a viral trigger, no new exposure, no skin signs, BP normal. Keep looking as you go",
          "Her history (an ICU admission, out of preventer, hours of reliever) says she may get worse fast (DSY)"
        ],
        teaching: ["For severe and life-threatening asthma, any one sign is enough", "Wheeze is a poor predictor of severity: a quietening chest is a warning"],
        teachingNote: "CTL-049; the history point is general teaching (DSY).",
        realJob: "Grade from the doorway and say it out loud: \"This is severe asthma.\" It sets your treatment and your phone call in one go.",
        decisions: [{ q: "Words only, working hard, SpO2 91% in air, GCS 15. What grade?", options: ["Moderate", "Severe", "Life-threatening"], answer: 1,
          why: "Each of words only, increased work of breathing and SpO2 90 to 94% in air is a severe sign (CTL-049). None of the life-threatening signs is there yet." }],
        cards: [{ q: "Name the life-threatening signs in CTL-049.", a: "Drowsy, collapsed, exhausted, cyanosed, poor respiratory effort, or SpO2 under 90% in air. Any one is enough." }]
      } }
    ] },

    { title: "The first five minutes", blocks: [
      { text: "It's you, Nadia and Liam until the crew arrives, about 15 minutes away." },
      { breakpoint: { title: "What goes on first?", type: "Treatment",
        prompts: ["What do you do in the first two minutes?", "What's the neb dose?", "Who do you call, and when?"],
        expected: [
          "High-flow oxygen, through a neb mask: nebulised salbutamol 15 mg (three 5 mg nebules) and ipratropium 500 microg, running by 2338",
          "Ask the EOC for the EOC Clinician now, at 2337, as soon as she's graded severe: the guideline's early clinical support, and there's none out here",
          "Keep her upright. Monitor on while the neb runs. Liam can find her inhalers and her asthma plan",
          "Write down the times: ipratropium 1 at 2338 means the next is due at 2358"
        ],
        teaching: ["Severe asthma is 15 mg of salbutamol, not 5 mg", "The EOC Clinician is called early, not after the treatment fails"],
        teachingNote: "CPG-113-P; the order of tasks is a DSY suggestion.",
        realJob: "Before the crew arrives, the neb is your best friend: once it's running, it treats her while you make the call and set up the monitor.",
        decisions: [
          { q: "Which neb do you give Nadia first?", options: ["Salbutamol 5 mg and ipratropium 500 microg", "Salbutamol 15 mg and ipratropium 500 microg", "Salbutamol 15 mg on its own"], answer: 1,
            why: "Severe asthma (CPG-113-P): nebulised salbutamol 15 mg and ipratropium 500 microg, with high-flow oxygen. 5 mg is the moderate dose." },
          { q: "When do you call the EOC Clinician?", options: ["Now, as soon as she's graded severe", "If the first neb doesn't work", "When the crew arrives"], answer: 0,
            why: "CPG-113-P: request early clinical support for severe and life-threatening asthma. In Paramedic First Response there is none, so call the EOC Clinician early for advice (regional context, lead instructor)." }
        ],
        cards: [{ q: "How many 5 mg/2.5 mL salbutamol nebules make 15 mg?", a: "Three (SAAS app, DMO-028)." }]
      } },
      { box: { title: "The EOC, 2340 (DSY)", items: [
        "CW181 is 12 minutes away",
        "The EOC Clinician will call you back"
      ] } }
    ] },

    { title: "The steroid", blocks: [
      { text: "2342. The first neb is nearly done. Nadia is no worse, but no better: still single words, SpO2 92% on the neb. Liam is sure she's had no prednisolone. She can sip water." },
      { breakpoint: { title: "Prednisolone?", type: "Decision",
        prompts: ["Does she get prednisolone? Why, or why not?", "What's next for the salbutamol?"],
        expected: [
          "Yes: oral prednisolone 50 mg (two 25 mg tablets) at 2343. It's tolerated and there's been none in 24 hours",
          "Salbutamol 15 mg again straight away (repeat prn). Ipratropium waits until 2358",
          "If she isn't improving, she's to be treated as life-threatening: get the adrenaline and IV kit out now (DSY)"
        ],
        teaching: ["Two key ideas: relieve the bronchospasm and reduce the inflammation (CPG-113-P)", "Steroids take time to work, so give them early on a long job"],
        teachingNote: "CPG-113-P; the timing point is general teaching (DSY).",
        realJob: "If you'll need something in five minutes, lay it out now. You won't have a spare hand later.",
        decisions: [{ q: "Prednisolone for Nadia?", options: ["Yes, 50 mg orally, now", "No, steroids are ICP only", "Only after the EOC Clinician agrees"], answer: 0,
          why: "CPG-113-P: if tolerated, oral prednisolone 50 mg, if no doses in the past 24 hrs. It's in paramedic scope; hydrocortisone is the ICP option." }]
      } }
    ] },

    { title: "She's getting worse", blocks: [
      { text: "2348. On her second 15 mg neb, Nadia stops trying to talk. Her eyes keep closing. Her chest is almost silent now. She's still sitting up, but slumping." },
      { table: { title: "Obs, 2348 (DSY)", table: { head: ["", "Finding"], rows: [
        ["Speech", "None"],
        ["Conscious state", "Drowsy, opens her eyes to voice. GCS 13"],
        ["Chest", "Very little air movement. Almost no wheeze"],
        ["Obs", "RR 24 and shallow, HR 142, BP 122/78, SpO2 87% on the neb"]
      ] } } },
      { breakpoint: { title: "Life-threatening", type: "Treatment",
        prompts: ["What's her grade now, and what tells you?", "What do you do, in what order?", "Do you need to call anyone before the adrenaline?"],
        expected: [
          "Life-threatening: drowsy, unable to speak, poor effort and SpO2 under 90%. A silent chest is poor air movement, not improvement",
          "Continuous salbutamol: keep the neb going without a break",
          "IM adrenaline 500 microg at 2349, repeat every 5 minutes if no better. No consult needed: it's in the paramedic guideline",
          "IV access and saline in 250 mL aliquots, up to 20 mL/kg: at 65 kg that's 1300 mL. Stop if signs of fluid overload. Consult before going past it",
          "Ipratropium 2 still due at 2358. Priority transport as soon as the crew is here. Get the BVM ready: she may tire further"
        ],
        teaching: ["Treat as life-threatening if severe asthma doesn't improve or gets worse (CPG-113-P)", "Adrenaline is considered when severe asthma is deteriorating or not improving"],
        teachingNote: "CPG-113-P and CTL-049.",
        realJob: "The silent chest is the moment people relax because the wheeze has gone. Don't. Look at her face, her effort and the SpO2.",
        decisions: [
          { q: "Her chest is quiet now. What does that mean?", options: ["The salbutamol is working", "Poor air movement: she's worse", "Nothing on its own"], answer: 1,
            why: "CTL-049: with poor air movement the wheeze may be low volume, and wheeze is a poor predictor of severity. With drowsiness and SpO2 87%, she's life-threatening." },
          { q: "IM adrenaline: what and when?", options: ["Consult first, then 300 microg", "500 microg now, repeat every 5 min prn", "Wait for the crew"], answer: 1,
            why: "CPG-113-P: life-threatening asthma, consider IM adrenaline 500 microg, repeat every 5 mins prn. It's paramedic scope, no consult needed." },
          { q: "Nadia weighs about 65 kg. How much saline before you must consult?", options: ["500 mL", "1300 mL (20 mL/kg)", "2000 mL"], answer: 1,
            why: "CPG-113-P: IV saline 250 mL aliquots up to 20 mL/kg, cease if signs of fluid overload. Consult if requiring more than 20 mL/kg: 65 x 20 = 1300 mL." }
        ]
      } }
    ] },

    { title: "The crew arrives", blocks: [
      { text: "2352. CW181 pulls up: two AOs, Pat and Shaun. You've given one IM adrenaline (2349), the IV is in and the first 250 mL of saline is running. Salbutamol is continuous. Nadia is drowsy, SpO2 88%." },
      { breakpoint: { title: "One job each", type: "Teamwork",
        prompts: ["What do you tell the crew in the first 30 seconds?", "What job does each AO get?", "How does she get to the ambulance?"],
        expected: [
          "A 30-second brief: \"Nadia, 31, life-threatening asthma. Adrenaline at 2349, next due 2354 if no better. Continuous salbutamol. Ipratropium due 2358. She may need bagging.\"",
          "Pat: obs out loud every 5 minutes and the times on paper. Shaun: oxygen (full cylinder for the trip), salbutamol refills, then the stretcher to the door",
          "She's carried, not walked: carry chair, sitting upright, to the stretcher, sat up",
          "Shaun drives. Pat is your second pair of hands in the back, ready to help bag"
        ],
        teaching: ["Give each person one clear task, and have them say it back", "AOs can do obs, oxygen, the neb set-up, the carry and the drive: that frees you for the airway and the drugs"],
        teachingNote: "DSY suggestions.",
        realJob: "Volunteer crews want to help. A specific job each, said once and said back, works better than \"can someone grab...\".",
        decisions: [{ q: "The best first job for Pat?", options: ["Start a fresh assessment from the beginning", "Obs out loud every 5 minutes and write the times", "Go back for the ambulance's own neb kit"], answer: 1,
          why: "A DSY suggestion: you already have the assessment. Called-out obs and a written time line let you watch her and give the drugs." }],
        cards: [{ q: "2349 adrenaline. When's the earliest repeat?", a: "2354: every 5 minutes as needed (CPG-113-P)." }]
      } },
      { box: { title: "What happens next (DSY)", items: [
        "2354: no better (SpO2 88%, still drowsy): second IM adrenaline 500 microg",
        "2358: ipratropium 500 microg, the second dose",
        "2400: second 250 mL of saline (500 mL in total)"
      ] } }
    ] },

    { title: "The EOC Clinician", blocks: [
      { text: "2356. The EOC Clinician calls back while the crew gets the stretcher in. You give a short ISBAR." },
      { box: { title: "The EOC Clinician (DSY)", items: [
        "\"Thanks. Agree, life-threatening asthma. Don't wait on scene.\"",
        "\"Priority to Cowell hospital, and notify them. I'll talk to MedSTAR about what happens from there.\"",
        "\"Keep going with your guideline. Call me before the saline goes past 20 mL/kg, or if anything changes.\""
      ] } },
      { breakpoint: { title: "What the ICP could add", type: "Scope",
        prompts: ["What would an ICP give Nadia that you can't?", "Can you give magnesium because she's this sick?", "What do you repeat back to the EOC Clinician?"],
        expected: [
          "The ICP guideline (CPG-113-ICP) adds IV hydrocortisone 250 mg, IV or IO magnesium 10 mmol over 20 minutes, and an IV or IO adrenaline infusion",
          "Those are ICP treatments. A paramedic gives them only on consult with the EOC Clinician or a SAAS Medical Officer. It's fine to ask; it's not fine to give them without the consult",
          "Repeat back: priority to Cowell, notify them, call before 1300 mL of saline or if anything changes"
        ],
        teaching: ["Knowing the ICP options helps you ask the EOC Clinician the right question early", "Repeat consult advice back, and write down who advised what, and when"],
        teachingNote: "CPG-113-ICP (awareness only) and the theme rule; the consult lines are DSY-written.",
        realJob: "Out here, the EOC Clinician on the phone is your advice. Be ready with the dose times, the obs trend and the weight.",
        decisions: [{ q: "You know magnesium helps severe asthma. What's right?", options: [
          "It's in the asthma guideline, so draw it up and give it",
          "It's ICP scope: raise it on the consult, and give it only if the EOC Clinician or a SAAS Medical Officer advises it",
          "Don't mention it: it's not your scope" ], answer: 1,
          why: "Magnesium is in CPG-113-ICP, not CPG-113-P. Beyond paramedic scope, treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer. Asking is good practice." }]
      } }
    ] },

    { title: "On the road", blocks: [
      { text: "0002. Nadia is in the ambulance, sitting up, continuous salbutamol running. Shaun drives; Pat is in the back with you. 0010: her breathing slows. RR 8, very shallow. GCS 8. SpO2 80%. HR 150." },
      { breakpoint: { title: "Bagging an asthmatic", type: "Skill",
        prompts: ["Does she need IPPV now?", "How do you bag her, and how do you keep the salbutamol going?", "What does Pat do?"],
        expected: [
          "Yes: poor effort, GCS 8, SpO2 80%. Assist her breathing with the BVM and high-flow oxygen",
          "Inline nebulisation keeps the salbutamol going through the bag circuit",
          "Small tidal volumes and a slow rate. Watch the chest fall all the way before the next breath: allow adequate chest deflation",
          "Pat: two-person bagging (you on the mask seal, or Pat squeezes while you hold the mask), then obs out loud every 5 minutes",
          "Ipratropium 3 (the last) at 0018. Adrenaline every 5 minutes if no better. Saline: at 500 mL of 1300 mL. Tell the EOC Clinician she's worse"
        ],
        teaching: ["CPG-113-P: if IPPV is required use inline nebulisation, small tidal volumes and slow rates, allowing adequate chest deflation", "Fast, big breaths trap air in a tight chest (DSY)"],
        teachingNote: "CPG-113-P; the air-trapping line is general teaching (DSY).",
        realJob: "Every instinct says squeeze harder and faster when the SpO2 is low. In asthma, slow and small is the guideline.",
        decisions: [{ q: "How do you ventilate Nadia?", options: ["Fast and big, to get the SpO2 up", "Small tidal volumes, slow rate, let the chest deflate, salbutamol inline", "Don't bag: just more oxygen"], answer: 1,
          why: "CPG-113-P: if IPPV required use inline nebulisation, small tidal volumes, slow ventilation rates, allowing adequate chest deflation." }],
        cards: [{ q: "Ipratropium times so far?", a: "2338, 2358, 0018. That's the max of 3 doses (CPG-113-P)." }]
      } },
      { box: { title: "0020 onwards (DSY)", items: [
        "0012: still no better: IM adrenaline 500 microg, the third dose",
        "With slow, small assisted breaths and continuous salbutamol: SpO2 89%, HR 138, BP 118/74, GCS 10",
        "The EOC Clinician is told she needed IPPV. Cowell hospital is notified: life-threatening asthma, assisted ventilation, 10 minutes out",
        "Obs every 5 minutes, written down by Pat (CPG-181-P asks for at least every 15 minutes in the first hour; she needs more)"
      ] } }
    ] },

    { title: "Handover", blocks: [
      { text: "0030. Cowell hospital. The doctor and two nurses meet you in the resus bay." },
      { breakpoint: { title: "Every dose, every time", type: "Handover",
        prompts: ["Give the ISBAR handover in under a minute.", "Which times must be in it?"],
        expected: [
          "I: Nadia, 31, 65 kg, life-threatening asthma",
          "S: severe at 2336 (words only, SpO2 91% in air), life-threatening from 2348 (drowsy, silent chest, SpO2 87%), assisted ventilation from 0010",
          "B: asthma, one ICU admission at 19, out of preventer, a cold for 3 days, no allergies",
          "A: now GCS 10, HR 138, SpO2 89% with assisted breaths, BP last 118/74",
          "R (treatment): salbutamol 15 mg at 2338 and 2343, continuous from 2348; ipratropium at 2338, 2358 and 0018 (max reached); prednisolone 50 mg at 2343; IM adrenaline 500 microg at 2349, 2354 and 0012; saline 500 mL; the EOC Clinician talking to MedSTAR"
        ],
        teaching: ["Doses and times decide what the hospital can give next", "Say what the max doses are and that they're used up"],
        teachingNote: "General teaching (DSY).",
        realJob: "Write the times as you go. At handover you won't remember 2354 from 2358.",
        decisions: [{ q: "Which is the most important thing to include?", options: ["Her address", "Every medicine with its dose and time, and that ipratropium is at its max", "The road conditions"], answer: 1,
          why: "The hospital decides its next doses from yours. Ipratropium has had its 3 doses, and they need the adrenaline and steroid times (DSY)." }]
      } },
      { box: { title: "After handover (DSY)", items: [
        "The doctor asks you to stay: one doctor and two nurses, an asthmatic still needing assisted breaths, and MedSTAR still on the way",
        "Tell the EOC you're staying to help with Nadia's ongoing care and the MedSTAR handover. CW181 can go back in service",
        "Use any guideline Nadia needs, not just the asthma one, and keep anything beyond your scope on consult"
      ] } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "Think back (DSY)", items: [
        "When did you call the EOC Clinician? Could it have been sooner?",
        "Were the drugs and kit for the next step out before you needed them?",
        "How did you use Pat and Shaun? What would you change?",
        "What would you have done if she'd had hives and swelling? (Anaphylaxis guideline, CPG-004-P: early adrenaline)",
        "What if the saline reached 1300 mL? (Consult the EOC Clinician)"
      ] } },
      { table: { title: "The time line (DSY)", table: { head: ["Time", "What"], rows: [
        ["2312", "Paged with CW181"],
        ["2334", "On scene: severe (words only, SpO2 91% in air)"],
        ["2337", "EOC Clinician call requested"],
        ["2338", "Oxygen; neb salbutamol 15 mg and ipratropium 500 microg (1)"],
        ["2343", "Prednisolone 50 mg; salbutamol 15 mg again"],
        ["2348", "Life-threatening: continuous salbutamol"],
        ["2349", "IM adrenaline 500 microg (1); IV, saline 250 mL"],
        ["2352", "CW181 on scene"],
        ["2354", "IM adrenaline 500 microg (2)"],
        ["2356", "EOC Clinician consult"],
        ["2358", "Ipratropium (2)"],
        ["2400", "Saline 250 mL (500 mL total)"],
        ["0002", "Priority transport to Cowell hospital"],
        ["0010", "IPPV: inline neb, small volumes, slow rate"],
        ["0012", "IM adrenaline 500 microg (3)"],
        ["0018", "Ipratropium (3, max)"],
        ["0030", "Handover at Cowell hospital"]
      ] } } },
      { links: [
        { label: "Back to the module: Severe asthma: Paramedic First Response", href: "/microlearning/severe-asthma/" }
      ] }
    ] }
  ]
};
