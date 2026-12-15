/* Multi-trauma: motorcycle v tree - Paramedic First Response walk-through (Matt, 29, Tumby Bay-Ungarra Road).
   Student version only (self-directed, no facilitator view: studentOnly). Built 15 Dec 2026 as "paramedic
   single responder" with /microlearning/motorcycle-trauma/; now Paramedic First Response (.claude/status/paramedic-first-response.md).
   Built on SAAS CPG-133-P Severe Haemorrhage - P v1.1, CPG-157-P Chest Trauma - P v1.0, CPG-144-P Traumatic or Hypoxic
   Brain Injury - P v1.0, CPG-024-P Spinal Injury - P v5.1, CPG-021-P Pain Management - P v6.3, CPG-137-P Universal Care
   v1.1, CPG-181-P Prolonged Care v1.0, CTL-042 Major Trauma Tool, CPPRO-004, CPPRO-027, CPPRO-045 (all exported
   31.08.2026). The story, scene, people, observations, timings, the crew's names and the EOC Clinician's replies are a
   new training scenario written by DSY for the owner to review. */
window.MODULE = {
  flow: true,
  scenario: true,
  studentOnly: true,                  // self-directed: no Facilitator / Student switch (Paramedic First Response theme)
  studentOnlyNote: "Self-directed walk-through for paramedics: answer each break point with the tiles and flash cards, then read the debrief at the end.",
  draft: false,
  title: "Multi-trauma: motorcycle v tree - Paramedic First Response",
  subtitle: "Walk-through scenario: Paramedic First Response, volunteer AO/AR crew for transport",
  headline: "Matt, 29: motorcycle into a tree on a wet country road west of Tumby Bay, 1625",
  lead: "You are the only paramedic for the whole job, from the page to the hospital and after the handover. A rider has hit a sugar gum on a bend: an arterial bleed, a flail chest, a head injury and a sore pelvis. The Tumby Bay volunteer crew (AOs or ARs) are about 12 minutes behind you for transport. Nine break points.",
  minutes: 45,

  protocol: {
    code: "CPG-133-P", name: "Severe Haemorrhage - P", version: "v1.1 (30 June 2021)", exported: "31 August 2026",
    also: [
      { code: "CPG-157-P", name: "Chest Trauma - P", version: "v1.0 (30 May 2023)" },
      { code: "CPG-144-P", name: "Traumatic or Hypoxic Brain Injury - P", version: "v1.0 (30 June 2021)" },
      { code: "CPG-024-P", name: "Spinal Injury - P", version: "v5.1 (25 November 2021)" },
      { code: "CPG-021-P", name: "Pain Management - P", version: "v6.3 (4 June 2025)" }
    ]
  },
  relatedCodes: ["CPG-144-P", "CPG-157-P", "CPG-024-P", "CPG-021-P"],
  footerNotes: [
    "This is a new training scenario written by DSY: the patient, story, observations, timings, the crew and the EOC Clinician's replies are fictional. Check it with your lead instructor.",
    "The destination and clinical support arrangements in this story are an example. On the day, the EOC Clinician decides with you.",
    "CPPRO-027 Needle Thoracostomy is past its April 2026 review date: check the SAAS Clinical app for a newer version. Practise procedures on training equipment only."
  ],

  panels: [
    { title: "Overview", blocks: [
      { text: "A 29 year old man rides with a friend on a Sunday afternoon in May. On a wet bend on the Tumby Bay-Ungarra Road, about 12 km west of Tumby Bay, he runs wide and hits a roadside sugar gum. You are the paramedic in Tumby Bay, first on scene in the response vehicle, and the only paramedic for the whole job. The Tumby Bay volunteer AO/AR crew (TB81) are paged at the same time for transport." },
      { box: { title: "Learning objectives", items: [
        "Work a multi-trauma patient as the only paramedic: catastrophic bleeding, airway, breathing and circulation before anything else",
        "Apply damage control resuscitation from CPG-133-P: bleeding control, warmth, minimal movement, targeted fluids, rapid transport",
        "Choose the fluid target when bleeding meets a head injury, and decide on TXA against its criteria",
        "Recognise a flail chest and a tension pneumothorax, and decompress as per CPPRO-027",
        "Choose spinal precautions when a collar is contraindicated, and extricate a time-critical patient",
        "Give analgesia safely to a shocked, head-injured patient",
        "Hand tasks to the volunteer AO or AR crew, request clinical support early, and notify the hospital with a clear ISBAR",
        "Work with a small rural hospital after handover, when there is no paramedic backup"
      ] } },
      { box: { title: "Resources (DSY scenario)", items: [
        "You: the paramedic, first response from Tumby Bay. Response vehicle with response bag, Corpuls3, oxygen, IV kit, drugs, SOF tourniquet, needle decompression kit, vented chest seals, foil blankets",
        "TB81: the Tumby Bay volunteer crew (Jenny and Mick, AOs or ARs: the jobs in this story suit either), with the ambulance, stretcher, scoop, vacuum mattress and SAM Pelvic Sling II. About 12 minutes behind you",
        "Tumby Bay Hospital: about 12 minutes. Port Lincoln Hospital: about 50 minutes",
        "No paramedic backup: no ICP or second paramedic is available. Clinical support is MedSTAR, requested through the EOC",
        "EOC Clinician: by phone"
      ] } },
      { box: { title: "The guidelines behind it", items: [
        "CPG-133-P Severe Haemorrhage, CPG-157-P Chest Trauma, CPG-144-P Traumatic or Hypoxic Brain Injury, CPG-024-P Spinal Injury, CPG-021-P Pain Management",
        "CPG-137-P Universal Care and Life Support, CPG-181-P Prolonged Care, CTL-042 Major Trauma Tool",
        "CPPRO-004 Arterial Tourniquet, CPPRO-027 Needle Thoracostomy, CPPRO-045 SAM Pelvic Sling II",
        "New to these? Read the module first: Multi-trauma: Paramedic First Response"
      ] } },
      { links: [{ label: "Module: Multi-trauma: Paramedic First Response", href: "/microlearning/motorcycle-trauma/" }] }
    ] },

    { title: "Dispatch and en route", blocks: [
      { text: "Sunday in May, 1628. 13 degrees, light rain, about an hour of daylight left. Your pager goes off in Tumby Bay." },
      { box: { title: "MDT display (DSY example)", items: [
        "Priority 1, motorcycle accident, 29 year old male",
        "Caller: riding partner (Luke). \"He ran wide on the bend, about 80, and hit a tree. He's awake but not making sense. His leg's bleeding bad\"",
        "Tumby Bay-Ungarra Road, on a bend about 12 km west of Tumby Bay",
        "TB81 also paged for transport"
      ] } },
      { breakpoint: { title: "Twelve minutes to plan", type: "Planning",
        prompts: ["What is likely, from the mechanism alone?", "You are the only paramedic for the whole job. What can only you do, and what can the volunteer crew take over when they arrive?", "What do you ask the EOC for now, before you arrive?", "Where will you park, and what kit is in your hands when you walk up?"],
        decisions: [
          { q: "What do you ask the EOC for while you are still driving?", options: ["Nothing yet: assess first, then call", "Clinical support (MedSTAR) now, and confirm TB81 is responding", "Ask SAPOL to close the road, then decide", "Ask for a second paramedic to take the patient"], answer: 1,
            why: "A rider into a tree at speed, bleeding and confused, is already a likely major trauma patient. CPG-133-P says request clinical support for severe haemorrhage, and CPG-144-P says consider it for a head injury. There is no paramedic backup, so clinical support means MedSTAR, and the retrieval clock starts when you ask. You can always stand them down." }
        ],
        cards: [{ q: "On the Major Trauma Tool (CTL-042), which Level 2 mechanism fits a motorcyclist?", a: "Cyclist (pedal or motor) struck, or fall from, at 30 km/h or more. Level 1 depends on what you find: physiology or injuries." }],
        realJob: "The only paramedic's best early decision is often a phone call: clinical support requested early is the one resource that takes longest to arrive." } }
    ] },

    { title: "On scene: catastrophic bleeding", blocks: [
      { text: "1640. You park behind the scene with your beacons on, uphill of the bend. The bike is against the tree; there is a smell of fuel. Luke has parked his bike on the verge and is kneeling beside Matt, pressing a T-shirt on Matt's right shin. The T-shirt is soaked, and bright red blood is pulsing out from under it into the wet grass." },
      { text: "Matt is on his back on the verge, about 5 m from the tree, full-face helmet on, visor up. He is moaning and says \"what happened?\" twice." },
      { breakpoint: { title: "The first 60 seconds", type: "Decision",
        prompts: ["What hazards are here for you and for Luke?", "What do you do first, and why that before the airway?", "How will you know the bleeding is controlled?"],
        decisions: [
          { q: "Direct pressure from Luke isn't holding an arterial bleed from the shin. What now?", options: ["Take over direct pressure yourself for 10 minutes", "Arterial tourniquet: proximal to the wound, as close as possible, not over the knee, tightened until the bleeding stops, time written", "Elevate the leg and pack the wound", "Leave it for the AO crew and assess the airway"], answer: 1,
            why: "Life-threatening limb bleeding that direct pressure won't control: a tourniquet (CPPRO-004). Tighten until the bleeding is controlled and the distal pulse is gone, write the time (1643) on the strap and the PCR, never cover it, never remove it. It also frees your hands: you are the only clinician here." }
        ],
        cards: [{ q: "Name the four things CPPRO-004 says a tourniquet must not be or have done.", a: "Not over a joint or the wound; not covered with bandage or clothing; not removed once fitted; and the time must be noted and handed over." }],
        realJob: "Give Luke a job too: watching for traffic from a safe place, or holding Matt's head still. A calm bystander is a resource before the crew arrives." } }
    ] },

    { title: "Primary survey", blocks: [
      { text: "1644. Tourniquet on at 1643, bleeding controlled. Your primary survey:" },
      { box: { title: "Findings (DSY scenario)", items: [
        "Airway: talking in short phrases through the open visor. No noises, no blood in the mouth that you can see",
        "Breathing: RR 30, shallow. A segment of the left lateral chest moves in when he breathes in. Crepitus over the left ribs. Reduced air entry at the left base. SpO2 89% on air",
        "Circulation: HR 128, weak radial pulse. BP 88/56 (MAP 67). Pale, cool, central capillary refill 4 seconds",
        "Disability: GCS 13 (E3 V4 M6). Pupils 4 mm, equal and reacting. Moves both arms and his left leg. BGL 6.8",
        "Exposure: leathers soaked through, lying on wet grass. Says his left hip and groin hurt. Pain 8 out of 10, \"my chest and my leg\". Temperature 35.6"
      ] } },
      { breakpoint: { title: "What have you got?", type: "Decision",
        prompts: ["Which findings put him in Level 1 on the Major Trauma Tool?", "What does CPG-157-P say about the flail segment?", "What does the oxygen look like right now?"],
        decisions: [
          { q: "How do you manage the flail segment?", options: ["Strap a pad firmly over it to stop the movement", "High-flow oxygen from a reservoir mask; let him support the ribs if it helps; don't actively splint; posture; early analgesia; suspect pulmonary contusion", "Roll him onto the left side to splint it", "Prepare for a needle thoracostomy now"], answer: 1,
            why: "CPG-157-P: don't actively splint the area. Major trauma starts on high-flow oxygen from a reservoir mask (CPG-137-P), targeting 94 to 98% once it is safe. There is no sign of tension yet: SpO2 89% and reduced air entry fit a flail with contusion. Watch for the change." },
          { q: "Is he a Level 1 major trauma patient (CTL-042)?", options: ["No: Level 2 on mechanism only", "Yes: GCS 13, SBP 100 or less, HR above 120, a flail chest and ongoing significant haemorrhage", "Only if the RR goes above 30", "Can't tell until the secondary survey"], answer: 1,
            why: "Any one Level 1 criterion is enough, and he has five. He is also unstable: the tool says transport or divert to the closest trauma service or nearest ED, with early notification." }
        ],
        cards: [{ q: "Which pelvic sling criteria (CPPRO-045) does Matt meet?", a: "A mechanism that could fracture the pelvis, plus hip and groin pain, an altered GCS and haemodynamic compromise. It goes on the skin with him supine, so the leathers must come off first." }] } }
    ] },

    { title: "IV access, fluid and TXA", blocks: [
      { text: "1648. Non-rebreather mask on at 15 L/min: SpO2 92%. A foil blanket is tucked under and over him. You get an IV in his left forearm on the first go. Matt weighs about 80 kg, Luke says." },
      { breakpoint: { title: "Which target, and TXA?", type: "Decision",
        prompts: ["He is bleeding AND head-injured. Which fluid target applies?", "Does he meet the TXA criteria? How long since the crash?", "What could the saline itself do to him in this weather?"],
        decisions: [
          { q: "What is your fluid target?", options: ["Permissive hypotension: the minimum saline for a response to voice", "The TBI target: MAP 90 or more, or SBP 110 or more, with 250 mL aliquots up to 20 mL/kg (1600 mL)", "A radial pulse", "SBP 100, as for neurogenic shock"], answer: 1,
            why: "CPG-133-P: permissive hypotension is not appropriate with a suspected TBI. Where both are suspected, aim the fluid at the TBI (CPG-144-P). Reassess after each 250 mL." },
          { q: "TXA?", options: ["Not yet: wait for MedSTAR", "Yes: 1 g IV slow push over 2 to 3 minutes. He is 29, 25 minutes from injury, HR 128 and SBP 88", "No: TXA is contraindicated with a head injury", "Only once the bleeding has stopped"], answer: 1,
            why: "16 or over, under 3 hours, HR above 120 and/or SBP below 90: he meets all of them. A single dose (SAAS app). It must not delay bleeding control or transport, and the time (1651) goes in the handover." }
        ],
        cards: [{ q: "Why does CPG-133-P warn against unnecessary crystalloid?", a: "It can worsen all three parts of the lethal triad: dilution (coagulopathy), cold fluid (hypothermia) and acidosis. Give the minimum to meet the target, and keep him warm." }],
        realJob: "First aliquot running at 1649, TXA at 1651. Write the times on your glove or tape as you go: you will need them for the notification and the handover." } }
    ] },

    { title: "The crew arrive", blocks: [
      { text: "1653. TB81 pulls up: Jenny and Mick, the Tumby Bay volunteers. You are still the only paramedic, and you will be for the rest of the job. Obs at 1654: HR 124, BP 94/60 (MAP 71), RR 30, SpO2 93% on the mask, GCS 13." },
      { breakpoint: { title: "Two more pairs of hands", type: "Teamwork",
        prompts: ["What do you hand to Jenny, and what to Mick?", "How does the helmet come off, and what replaces it?", "How do you get him from the wet grass into the ambulance with the least movement?"],
        decisions: [
          { q: "The helmet is off (two-person technique, Mick holding the head). What spinal precaution do you choose?", options: ["A semi-rigid collar, then the scoop", "No collar: concern about raised intracranial pressure. Manual stabilisation, then a vacuum mattress (or a modified towel roll)", "No precautions: he is moving all four limbs", "Controlled self-extrication: ask him to roll onto the stretcher"], answer: 1,
            why: "CPG-024-P: a collar is contraindicated when there is concern about raised intracranial pressure. A vacuum mattress suits a suspected cord injury when the patient's condition allows. He is time critical: rapid extrication, and spinal immobilisation must not delay it." },
          { q: "Which job fits the volunteer crew best right now?", options: ["Jenny cuts off the wet leathers and applies the SAM Pelvic Sling II with you; Mick holds the head, then readies the vacuum mattress and warms the ambulance", "The AOs give the TXA while you do the obs", "Both AOs wait in the ambulance until you are ready", "Mick drives to the hospital to warn them"], answer: 0,
            why: "AOs and ARs can apply the SAM Pelvic Sling II (CPPRO-045). Clothing off, sling on the skin, no springing the pelvis. You keep the tasks only a paramedic can do: drugs, IV, decompression." }
        ],
        cards: [{ q: "When does CPG-024-P say to consider another method than controlled self-extrication?", a: "Significant distracting injuries, drugs or alcohol, reduced GCS or uncooperative, thoracolumbar pain, new motor or sensory deficits, previous spinal injury or disease, or any high-risk factor on the C-spine tool. Matt has several." }],
        realJob: "Brief the crew in one breath: what's wrong, what's been done, the job each of them has. \"Tourniquet at 43, TXA at 51, head injury so no collar, pelvis next.\"" } }
    ] },

    { title: "Pain and the EOC Clinician", blocks: [
      { text: "1702. He is in the vacuum mattress with the pelvic sling on, being loaded. Second aliquot in at 1658. Obs: HR 120, BP 98/62 (MAP 74), RR 28, SpO2 94%, GCS 13. Pain 8 out of 10, worse on every breath. Sedation score 0." },
      { breakpoint: { title: "Analgesia and the destination", type: "Decision",
        prompts: ["Which analgesic, by which route, and how much?", "What are you watching after each dose?", "What do you ask the EOC Clinician?"],
        decisions: [
          { q: "Which analgesia fits best right now?", options: ["IV morphine 5 mg for the long run", "IV fentanyl 25 microg, slowly, repeated every 5 minutes if needed, with sedation scores, RR, SpO2, HR and BP", "Methoxyflurane: it doesn't affect the BP", "No analgesia with a head injury"], answer: 1,
            why: "Morphine is out: SBP below 100 (CPG-021-P). Methoxyflurane needs a patient who can self-administer: a confused man on a reservoir mask can't do that reliably. IV fentanyl is in scope with caution for physiological abnormality: small doses, every 5 minutes as needed, stop if the sedation score reaches 2. Pain on breathing makes his chest worse, so treating it matters." },
          { q: "The EOC Clinician asks where you want to go. The MTT says unstable = closest trauma service or nearest ED. What do you say?", options: ["Port Lincoln, 50 minutes, because it has a surgeon", "Discuss it: unstable Level 1 patient; nearest ED is Tumby Bay, 12 minutes; ask about clinical support meeting you and the retrieval", "Wait on scene for MedSTAR", "Adelaide by road"], answer: 1,
            why: "This is a consult, not a solo call. CTL-042 says an unstable patient goes to the closest trauma service or nearest ED with early notification. In this story the EOC Clinician sends you to Tumby Bay Hospital, has the on-call doctor called in, and tasks MedSTAR to retrieve from there (DSY example). There is no ICP to meet you." }
        ],
        cards: [{ q: "What makes a patient 'physiologically abnormal' in CPG-021-P?", a: "One or two red, or three yellow, criteria on the RDR chart (excluding pain) after standard treatment. Use opioids with caution, and consider calling the EOC Clinician." }],
        realJob: "IV fentanyl 25 microg at 1702 and 25 microg at 1708 (DSY example). Notify Tumby Bay Hospital early with a detailed description of the bleeding, so they can prepare (CPG-133-P)." } }
    ] },

    { title: "En route: he changes", blocks: [
      { text: "1712. Mick drives; you and Jenny are in the back. Third aliquot finished at 1706. Six minutes out, Matt becomes more restless and can't finish a word. Jenny reads the Corpuls3: SpO2 82%, HR 142, BP 76/48. RR 38. You listen: almost nothing on the left. His neck veins look full, but the light in the back is poor." },
      { breakpoint: { title: "Decompress?", type: "Skills",
        prompts: ["What is the most likely cause, and why now?", "What do you ask Mick to do?", "Where exactly does the needle go, and how do you know it worked?"],
        decisions: [
          { q: "What now?", options: ["Another 250 mL and drive faster", "Ask Mick to stop. Needle thoracostomy, left side, 2nd intercostal space just above the 3rd rib, on or lateral to the mid-clavicular line, 10 g x 8 cm ARS needle", "Remove the vented chest seal", "Bag-valve-mask ventilation to raise the SpO2"], answer: 1,
            why: "Significant trauma, severe respiratory distress, one-sided absent air entry, hypoxia and shock: tension pneumothorax (CPPRO-027). JVD is unreliable, so don't wait for it. Stopping makes the landmarks and a sterile technique possible. Draw back: bubbles confirm the pleural space. Leave the catheter in and tape it, keeping the area lateral to it clear. And avoid bag-valve-mask ventilation if you can: CPG-157-P warns that positive pressure can turn a pneumothorax into a tension within a few breaths." }
        ],
        cards: [
          { q: "1716: he deteriorates again. The catheter may be blocked or kinked. What does CPPRO-027 say?", a: "Don't remove the first catheter. Insert another needle-catheter about 1 cm lateral to it. A single 2 mL air flush of the occluded one can be considered once another patent catheter is in." }
        ],
        realJob: "In this story: a hiss of air at 1713. Two minutes later SpO2 91%, HR 128, BP 94/60, RR 30, and he finishes his sentences again. Fourth aliquot at 1716 (1000 mL in total). Update the hospital: the needle thoracostomy is new information." } }
    ] },

    { title: "Handover", blocks: [
      { text: "1724. Tumby Bay Hospital. The on-call doctor and two nurses meet you at the door. MedSTAR is about an hour away." },
      { table: { title: "Observations (DSY scenario)", table: { head: ["Time", "HR", "BP (MAP)", "RR", "SpO2", "GCS", "Notes"], rows: [
        ["1644", "128", "88/56 (67)", "30", "89% air", "13", "Tourniquet 1643"],
        ["1654", "124", "94/60 (71)", "30", "93% NRB", "13", "250 mL 1649, TXA 1 g 1651"],
        ["1702", "120", "98/62 (74)", "28", "94%", "13", "250 mL 1658, pelvic sling, fentanyl 25 microg"],
        ["1712", "142", "76/48 (57)", "38", "82%", "12", "250 mL 1706; fentanyl 25 microg 1708; tension"],
        ["1715", "128", "94/60 (71)", "30", "91%", "13", "NT left 2MCL 1713"],
        ["1722", "122", "100/64 (76)", "28", "93%", "13", "250 mL 1716 (total 1000 mL). Temp 35.4"]
      ] } } },
      { breakpoint: { title: "ISBAR", type: "Communication",
        prompts: ["What are the times they must hear?", "What has he had, and how much is left of the 20 mL/kg?", "What are you still worried about?"],
        decisions: [
          { q: "Which detail is most important to hand over clearly, according to the guidelines?", options: ["The make of the motorcycle", "The TXA (dose and time) and the tourniquet time", "Luke's phone number", "The weather"], answer: 1,
            why: "CPG-133-P says the pre-hospital TXA must be clearly handed over, and CPPRO-004 says the tourniquet time must be noted and handed over. The needle thoracostomy, the fluids and the opioids follow." }
        ],
        cards: [{ q: "Give the ISBAR in 30 seconds.", a: "I: Matt, 29, motorcyclist v tree at about 80 km/h, 1625. S: Level 1 major trauma, unstable. B: no history known. A: arterial bleed right shin, tourniquet 1643; left flail chest, tension decompressed 1713 left 2MCL; GCS 13, head injury; pelvic pain, sling on; HR 122, BP 100/64, SpO2 93%, temp 35.4. R: TXA 1 g at 1651, saline 1000 mL, fentanyl 50 microg total; MedSTAR tasked, about an hour. (DSY example.)" }] } }
    ] },

    { title: "After handover", blocks: [
      { text: "1735. Matt is on the hospital trolley. The doctor has your handover, the nurses have a second IV in, and MedSTAR is still about 50 minutes away. The doctor asks you to stay and help until the retrieval team arrive. Jenny and Mick have restocked the ambulance and are waiting outside." },
      { breakpoint: { title: "Staying to help", type: "Discussion",
        prompts: ["Who is in charge of Matt's care now?", "What do you tell the EOC, and why does it matter for the district?", "What could you usefully do in a small rural ED for the next hour?", "What do TB81 do now?"],
        decisions: [
          { q: "After handover, the doctor asks you to stay and help. How do you work?", options: ["You keep running the resuscitation: you know him best", "The doctor leads. You help under their direction, within your own scope and training, and keep the EOC informed that you are committed at the hospital", "You leave: the job finished at handover", "You start ICP treatments because MedSTAR is delayed"], answer: 1,
            why: "Once care is handed over, the hospital leads. A small hospital may need another pair of experienced hands until MedSTAR arrives: obs, reassessing the chest and the tourniquet, helping move him, keeping the times. Tell the EOC: you are the only paramedic in the area, so while you are at the hospital, the district has no paramedic. (DSY example: follow local arrangements.)" }
        ],
        cards: [{ q: "What will MedSTAR want to know when they arrive?", a: "The same times again: crash 1625, tourniquet 1643, TXA 1651, needle thoracostomy 1713, the fluid totals, the opioids, and every set of obs since. Your PCR and your notes are their history." }],
        realJob: "Note in your PCR when you handed over and that you stayed to assist afterwards. Look after yourself and the crew too: a job like this deserves a check-in afterwards." } }
    ] },

    { title: "Debrief", blocks: [
      { box: { title: "What went right in this story", items: [
        "Clinical support (MedSTAR) requested before arrival, knowing there was no paramedic backup",
        "Catastrophic bleeding first: a tourniquet freed the only paramedic's hands",
        "The TBI fluid target, not permissive hypotension, because bleeding and a head injury were both suspected",
        "TXA inside the criteria, without delaying anything else",
        "No collar with a head injury: manual stabilisation, then the vacuum mattress",
        "The volunteer crew got the jobs AOs and ARs do well: the pelvic sling, the head, warmth, obs, driving",
        "Small doses of IV fentanyl, not morphine, with an SBP below 100",
        "The tension pneumothorax was expected, recognised and decompressed with the vehicle stopped",
        "After handover, you stayed to help the hospital until MedSTAR arrived, and the EOC knew where you were"
      ] } },
      { box: { title: "Questions to ask yourself", items: [
        "If TB81 had been 40 minutes away, what would you have done differently? And if the crew were ARs, what would change in the jobs you handed over?",
        "There was no ICP. What would one have added (see the ICP box in the module)? Remember: ICP treatment for a paramedic is only on consult",
        "He was cold at 35.4. What else could have kept him warm?",
        "What would make you choose Port Lincoln over Tumby Bay, and who decides?"
      ] } },
      { box: { title: "Written by DSY: please check", tone: "warn", items: [
        "The whole story: Matt, Luke, Jenny and Mick, the place, the times, the observations, the injuries and the EOC Clinician's decisions",
        "The helmet removal (no SAAS procedure was found) and stopping the vehicle for the needle",
        "Staying to help at the hospital after handover: what you do there, and what you tell the EOC"
      ] } },
      { links: [{ label: "Back to the module", href: "/microlearning/motorcycle-trauma/" }, { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" }] }
    ] }
  ]
};
