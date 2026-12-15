/* Multi-trauma at the roadside: Paramedic First Response. Content only: the layout lives in ../shared/module.js.
   Built 15 Dec 2026 as "paramedic single responder"; brought into Paramedic First Response the same day (owner;
   .claude/status/paramedic-first-response.md).
   Sources (all exported 31.08.2026 from the SAAS Clinical app; the guidelines show no review date):
     CPG-133-P Severe Haemorrhage - P v1.1 (30 June 2021)
     CPG-157-P Chest Trauma - P v1.0 (30 May 2023)
     CPG-024-P Spinal Injury - P v5.1 (25 November 2021)
     CPG-144-P Traumatic or Hypoxic Brain Injury - P v1.0 (30 June 2021)
     CPG-021-P Pain Management - P v6.3 (4 June 2025)
     CPG-137-P Universal Care and Life Support - P v1.1 (22 January 2025)
     CPG-181-P Prolonged Care - P v1.0 (15 January 2026)
     CPPRO-004 Arterial Tourniquet Application v1.1 (29/12/2016, no review date shown)
     CPPRO-024 External Abdominal Aortic Compression v1.1 (04/03/2020, review date 04/03/2023 passed)
     CPPRO-027 Needle Thoracostomy v3.0 (06/11/2023, review date April 2026 passed)
     CPPRO-037 Vented Chest Seal v1.0 (18/07/2023, review date April 2026 passed)
     CPPRO-045 SAM Pelvic Sling II v1.0 (31/01/2025, review 31/01/2028)
     CTL-042 Major Trauma Tool, CTL-069 Secondary Survey Aide Memoire
   ICP awareness only: CPG-134-ICP Severe Haemorrhage - ICP v2.1, Chest Trauma - ICP, Pain Management (Adult) - ICP,
   Traumatic or Hypoxic Brain Injury - ICP v6.1, CPPRO-034 Finger Thoracostomy v1.0 (review date 2025 passed).
   Doses not in the guideline text (TXA single dose, IN fentanyl 180 microg as 0.3 mL per nostril, the 25-50 microg IV
   fentanyl range) are from the SAAS app dose table. Eyre Peninsula notification (local hospital or trauma bypass,
   MedSTAR via the EOC) is the owner's local arrangement, as in the TBI module. The "only paramedic" box, the worked
   example and the quiz are written by DSY for the owner to review. */
var M = window.MODULE = {
  flow: true,
  draft: false,
  title: "Multi-trauma: Paramedic First Response",
  subtitle: "Paramedic microlearning: Paramedic First Response",
  headline: "Bleeding, a chest and a head: three guidelines, one patient, one paramedic",
  lead: "A motorcyclist hits a tree on a country road. You are the only paramedic for the whole job: there is no paramedic backup, and the transport crew are volunteer AOs or ARs. This module puts the paramedic trauma guidelines side by side: damage control resuscitation, the fluid target when bleeding meets a head injury, TXA, the chest, the spine, pain, and what to hand to the crew.",
  minutes: 25,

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
    "Also used: CPG-137-P Universal Care and Life Support v1.1, CPG-181-P Prolonged Care v1.0, CTL-042 Major Trauma Tool, CTL-069 Secondary Survey Aide Memoire, and CPPRO-004, -024, -027, -037 and -045. CPPRO-024 (review date March 2023), CPPRO-027 and CPPRO-037 (review date April 2026) are past their review dates: check the SAAS Clinical app for newer versions.",
    "The TXA single dose, the IN fentanyl 180 microg (0.3 mL per nostril) and the IV fentanyl 25 to 50 microg range are from the SAAS Clinical app dose table. The guidelines give the rest.",
    "ICP content is shown so a paramedic knows what clinical support adds. It is not paramedic scope: any ICP treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer.",
    "Eyre Peninsula notification (local hospital or trauma bypass, MedSTAR via the EOC) is the DSY lead instructor's local arrangement. The \"only paramedic\" box, the worked example and the quiz are written by DSY."
  ],

  panels: [
    { title: "Introduction", open: true, blocks: [
      { video: { src: "intro.mp4?v=3", poster: "intro-poster.jpg?v=3", title: "Multi-trauma: Paramedic First Response" } },
      { text: "Multi-trauma gives you competing priorities. The bleeding wants a low blood pressure. The head injury wants a high one. The chest may need a needle. The spine wants you to move slowly, and the bleeding wants you to move fast." },
      { text: "Each SAAS guideline answers its own question. This module shows where they meet, and what the guidelines say to do when they pull in different directions." },
      { text: "Being the only paramedic adds one more layer: you are the only paramedic from the first minute to the handover, and probably after it. Until the volunteer AO or AR crew arrive you have two hands; after that you have helpers, not another paramedic. Decide early what only you can do (IV access, TXA, a needle thoracostomy, opioids) and what the AO crew can take over." },
      { box: { title: "Request clinical support early", tone: "warn", items: [
        "CPG-133-P: request clinical support for severe haemorrhage",
        "CPG-144-P: consider clinical support, for example ICP or MedSTAR, and an EOC Clinician consult",
        "CPG-157-P: request clinical support for a flail chest with significant respiratory distress"
      ] } }
    ] },

    { title: "Damage control resuscitation", blocks: [
      { text: "CPG-133-P describes damage control resuscitation: haemorrhage control, temperature management, movement minimisation, access to early blood products, targeted fluid resuscitation and rapid transport to definitive care." },
      { text: "The reason is the lethal triad. Coagulopathy, hypothermia and acidosis each make bleeding worse, and together they make it worse again." },
      { box: { title: "Control haemorrhage by", tiles: true, steps: [
        { t: "Direct pressure", text: "To the bleeding site." },
        { t: "Indirect pressure", text: "Proximal to the site." },
        { t: "Arterial tourniquet", text: "Limbs only, as close to the bleeding as possible, never over a joint or the wound, never covered, never removed. Write the time on the strap and the PCR (CPPRO-004)." },
        { t: "Splint", text: "Immobilise fractures and splint the pelvis (SAM Pelvic Sling II, CPPRO-045)." },
        { t: "Aortic compression", text: "External abdominal aortic compression for life-threatening sub-umbilical bleeding when everything else has failed (CPPRO-024). It ties up one clinician until definitive care." }
      ] } },
      { boxes: [
        { title: "Temperature management", items: ["Warm the ambulance", "Remove wet clothing", "Insulate with cloth and foil blankets"] },
        { title: "Minimise", items: ["Scene time", "Patient movement: extrication and packaging should protect clots"] },
        { title: "Transport and notify", items: [
          "Early ISBAR notification with a detailed description of the haemorrhage, so the hospital can prepare (for example a massive transfusion pack and surgical capability)",
          "Where practical, do interventions en route"
        ] }
      ] },
      { box: { title: "The pelvic sling (CPPRO-045)", check: { q: "Your rider has hip pain, a GCS of 13 and an SBP of 88. Does he meet CPPRO-045 for a pelvic sling, and what must happen first?", a: "Yes: a mechanism that could fracture the pelvis plus altered GCS or haemodynamic compromise. He must be supine, and clothing comes off first: the sling goes directly on the skin. Don't rock or spring the pelvis." }, items: [
        "When: a mechanism that could fracture the pelvis, plus any of a suspected or obvious pelvic fracture, altered GCS, or haemodynamic compromise",
        "Remove clothing first: the sling goes on the skin, and releasing it to fix clothing is likely to cause harm",
        "Supine only: it can't be secured in the seated position. Don't rock or spring the pelvis",
        "Not over an open abdominal or long-bone injury near the sling, an impaled object, or a traumatic hip dislocation",
        "With a mid-shaft femur fracture, the sling goes on before the traction splint",
        "AOs and ARs can apply it: a good job to hand to the crew"
      ] } }
    ] },

    { title: "Fluids and TXA: when bleeding meets a head injury", blocks: [
      { text: "Three guidelines, three different fluid targets. All three use saline in aliquots up to 20 mL/kg. What changes is the target." },
      { table: { title: "Which target?", table: { head: ["Situation", "Target", "Saline"], rows: [
        ["Severe haemorrhage (CPG-133-P)", "Responds appropriately to verbal commands. If alertness may be affected by another cause: a radial pulse", "10 mL/kg aliquots (max 250 mL) up to 20 mL/kg. Consult the EOC Clinician if more than 20 mL/kg is needed"],
        ["Suspected or confirmed TBI, 14 and over (CPG-144-P)", "MAP 90 mmHg or more, or SBP 110 mmHg or more", "250 mL aliquots up to 20 mL/kg"],
        ["Isolated spinal cord injury with neurogenic shock, adult (CPG-024-P)", "MAP 80 mmHg or SBP 100 mmHg", "250 mL aliquots to 20 mL/kg. Request early clinical support"]
      ] } } },
      { box: { title: "The rule when they clash", tone: "warn", items: [
        "Permissive hypotension is not appropriate for confirmed or suspected TBI",
        "Where severe haemorrhage and TBI are both suspected, aim the fluid resuscitation at the TBI (CPG-133-P)",
        "Neurogenic shock is for an ISOLATED spinal cord injury. In multi-trauma, exclude haemorrhagic shock first (CPG-024-P)",
        "Permissive hypotension may not be appropriate for long periods: seek clinical advice when the delay to definitive care is expected to be more than an hour"
      ] } },
      { box: { title: "Tranexamic acid (TXA)", items: [
        "Blunt or penetrating trauma: consider IV TXA 1 g, slow push over 2 to 3 minutes, if 16 years or over, AND less than 3 hours since the injury, AND HR above 120 and/or SBP below 90 mmHg",
        "Single dose (SAAS app). The first dose must be within 3 hours of the injury",
        "TXA must not be prioritised over haemorrhage control or transport",
        "Hand it over clearly: drug, dose and time"
      ] } },
      { tool: {
        title: "Fluid target and TXA checker",
        intro: "For adults (16 and over). Enter what you know to see which guideline sets the fluid target, the next step, and whether the TXA criteria are met.",
        check: { q: "80 kg rider, GCS 13 after hitting a tree, bleeding from an open leg fracture. SBP 88, MAP 67. Which target do you resuscitate to?", a: "The TBI target: MAP 90 or more, or SBP 110 or more, with 250 mL aliquots up to 20 mL/kg (1600 mL). CPG-133-P says aim the fluids at the TBI when both are suspected." },
        fields: [
          { id: "tbi", type: "yesno", label: "Head injury (TBI) suspected or confirmed?" },
          { id: "bleed", type: "yesno", label: "Severe haemorrhage, or shock that could be from bleeding?" },
          { id: "neuro", type: "yesno", label: "Spinal cord injury with signs of neurogenic shock?", hint: "CPG-024-P: hypotension, bradycardia, temperature dysregulation" },
          { id: "kg", type: "number", label: "Weight (kg)", step: "1", placeholder: "e.g. 80" },
          { id: "given", type: "number", label: "Saline given so far (mL)", step: "50", placeholder: "0" },
          { id: "sbp", type: "number", label: "Systolic BP (mmHg)", step: "1", placeholder: "e.g. 88", optional: true },
          { id: "map", type: "number", label: "MAP (mmHg), if you have it", step: "1", placeholder: "e.g. 67", optional: true },
          { id: "verbal", type: "yesno", label: "Responds appropriately to verbal commands?", optional: true },
          { id: "other", type: "yesno", label: "Alertness affected by another cause (not the head), such as alcohol?", optional: true },
          { id: "radial", type: "yesno", label: "Radial pulse present?", optional: true },
          { id: "hr", type: "number", label: "Heart rate", step: "1", placeholder: "e.g. 128", optional: true },
          { id: "mins", type: "number", label: "Minutes since the injury", step: "5", placeholder: "e.g. 30", optional: true },
          { id: "txa", type: "yesno", label: "TXA already given?", optional: true }
        ],
        evaluate: function (v) {
          var max = Math.round(20 * v.kg), left = Math.max(0, max - v.given), why = [], actions = [], alerts = [], tone = "ok", headline;
          var path = v.tbi ? "tbi" : (v.neuro && !v.bleed ? "neuro" : (v.bleed ? "bleed" : "none"));
          if (v.neuro && v.bleed && !v.tbi) alerts.push("Neurogenic shock targets are for an isolated spinal cord injury. With bleeding, treat it as haemorrhagic shock first (CPG-024-P)");
          if (v.neuro && v.tbi) alerts.push("Head injury and a cord injury: the TBI target (MAP 90 or SBP 110) is higher than the neurogenic shock target, so meeting it meets both (DSY reading)");
          var met = null, targetText;
          if (path === "tbi" || path === "neuro") {
            var mapT = path === "tbi" ? 90 : 80, sbpT = path === "tbi" ? 110 : 100;
            targetText = "MAP " + mapT + " mmHg or more, or SBP " + sbpT + " mmHg or more";
            why.push(path === "tbi" ? (v.bleed ? "Bleeding and a head injury: CPG-133-P says aim the fluid at the TBI (CPG-144-P), not permissive hypotension" : "Head injury: CPG-144-P target") : "Isolated spinal cord injury with neurogenic shock: CPG-024-P target");
            if (v.sbp === null && v.map === null) return { tone: "warn", headline: "Enter the SBP or the MAP", why: why.concat(["Target: " + targetText]), alerts: alerts };
            met = (v.map !== null && v.map >= mapT) || (v.sbp !== null && v.sbp >= sbpT);
          } else if (path === "bleed") {
            targetText = v.other ? "a radial pulse (alertness affected by another cause)" : "an appropriate response to verbal commands";
            why.push("Severe haemorrhage without a head injury: targeted fluid resuscitation, the minimum saline to reach " + targetText + " (CPG-133-P)");
            if (v.other) { if (v.radial === null) return { tone: "warn", headline: "Is there a radial pulse?", why: why, alerts: alerts }; met = v.radial; }
            else { if (v.verbal === null) return { tone: "warn", headline: "Does he respond appropriately to verbal commands?", why: why, alerts: alerts }; met = v.verbal; }
          } else {
            return { tone: "warn", headline: "None of these three targets applies", why: ["No head injury, no severe haemorrhage and no neurogenic shock"], actions: ["Use the guideline that fits, for example Fluid Resuscitation in Medical Emergencies (CPG-011-P)"], alerts: alerts };
          }
          var aliquot = path === "bleed" ? Math.min(250, Math.round(10 * v.kg)) : 250;
          why.push("Saline " + (path === "bleed" ? "10 mL/kg aliquots (max 250 mL), so " + aliquot + " mL," : "250 mL aliquots") + " up to 20 mL/kg = " + max + " mL in total; " + v.given + " mL given");
          if (met) { tone = "ok"; headline = "Target met: no fluid right now";
            actions.push("Reassess often. If he falls short of the target (" + targetText + "), give the next aliquot (" + left + " mL left of the 20 mL/kg)");
          } else if (left <= 0) { tone = "no"; headline = "20 mL/kg reached";
            actions.push(path === "bleed" ? "Consult the EOC Clinician: CPG-133-P says consult if more than 20 mL/kg is needed" : path === "tbi" ? "Consider an EOC Clinician consult for advice on the treatment plan, and clinical support (ICP or MedSTAR)" : "Consider a consult with the SAAS Medical Practitioner via the EOC Clinician");
          } else { tone = "warn"; var next = Math.min(aliquot, left); headline = "Give " + next + " mL IV saline, then reassess";
            actions.push("Aim for " + targetText); if (next < aliquot) why.push("Only " + left + " mL left before 20 mL/kg");
          }
          actions.push("Keep the patient warm: cold saline and exposure feed the lethal triad");
          if (path === "neuro") actions.push("Request early clinical support and aim for a normal temperature");
          if (v.bleed) {
            if (v.txa) actions.push("TXA already given: a single dose only. Hand over the time");
            else if (v.hr === null || v.mins === null || v.sbp === null) alerts.push("Enter the heart rate, SBP and minutes since the injury to check the TXA criteria");
            else {
              var crit = (v.hr > 120 || v.sbp < 90), inTime = v.mins < 180;
              if (crit && inTime) actions.unshift("Consider IV TXA 1 g, slow push over 2 to 3 minutes: 16 or over, " + v.mins + " minutes since the injury, " + (v.hr > 120 ? "HR " + v.hr + " (above 120)" : "") + (v.hr > 120 && v.sbp < 90 ? " and " : "") + (v.sbp < 90 ? "SBP " + v.sbp + " (below 90)" : "") + ". Don't let it delay bleeding control or transport");
              else why.push("TXA criteria not met: " + (!inTime ? "3 hours or more since the injury" : "") + (!inTime && !crit ? "; " : "") + (!crit ? "HR not above 120 and SBP not below 90" : ""));
            }
          }
          return { tone: tone, headline: headline, why: why, actions: actions, alerts: alerts };
        },
        disclaimer: "Training aid only, adults 16 and over. Use the current guidelines, the SAAS Clinical app and the EOC Clinician for real patients.",
        scenariosNote: "Examples written by DSY from CPG-133-P, CPG-144-P and CPG-024-P. Decide before pressing the button.",
        scenarios: [
          { title: "Rider v tree, GCS 13", text: "80 kg. Open leg fracture bleeding. SBP 88, MAP 67, HR 128. 15 minutes since the crash. No fluid yet.", values: { tbi: true, bleed: true, neuro: false, kg: 80, given: 0, sbp: 88, map: 67, hr: 128, mins: 15, txa: false } },
          { title: "Talking sensibly, SBP 84", text: "70 kg, no head injury, pelvic fracture. Answers every question sensibly. HR 118. 40 minutes. No fluid yet.", values: { tbi: false, bleed: true, neuro: false, kg: 70, given: 0, sbp: 84, verbal: true, other: false, hr: 118, mins: 40, txa: false } },
          { title: "Drunk, radial present", text: "90 kg, stab wound to the thigh, very intoxicated, no head injury. Radial pulse present. SBP 92, HR 124. 25 minutes.", values: { tbi: false, bleed: true, neuro: false, kg: 90, given: 0, sbp: 92, other: true, radial: true, hr: 124, mins: 25, txa: false } },
          { title: "On the line", text: "75 kg, blunt abdominal trauma, no head injury, confused from blood loss. HR exactly 120, SBP exactly 90. 50 minutes. 250 mL given.", values: { tbi: false, bleed: true, neuro: false, kg: 75, given: 250, sbp: 90, verbal: false, other: false, hr: 120, mins: 50, txa: false } },
          { title: "Neurogenic shock", text: "75 kg, dived into shallow water, no bleeding found. SBP 86, MAP 62, HR 54. No fluid yet.", values: { tbi: false, bleed: false, neuro: true, kg: 75, given: 0, sbp: 86, map: 62 } },
          { title: "Too late for TXA", text: "65 kg, rolled a quad bike at dusk, found 3.5 hours later, head injury. SBP 94, HR 132. 500 mL given.", values: { tbi: true, bleed: true, neuro: false, kg: 65, given: 500, sbp: 94, hr: 132, mins: 210, txa: false } },
          { title: "Limit reached", text: "60 kg, head injury and bleeding. SBP 102, MAP 80. 1200 mL given. TXA given.", values: { tbi: true, bleed: true, neuro: false, kg: 60, given: 1200, sbp: 102, map: 80, txa: true } }
        ]
      } }
    ] },

    { title: "The chest", blocks: [
      { text: "CPG-157-P: all chest trauma gets a full look, listen and feel. Start with high-flow oxygen from a reservoir mask, then target SpO2 94 to 98% once it is safe to do so. Analgesia early: chest pain, especially a flail chest, can tip a patient into respiratory failure." },
      { box: { title: "Look, listen, feel", items: [
        "Look: open or penetrating wounds, bubbling or sucking wounds, asymmetry, paradoxical chest wall movement",
        "Listen: abnormal breath sounds, decreased air entry",
        "Feel: tenderness, crepitus, surgical emphysema, a flail segment, deformity"
      ] } },
      { boxes: [
        { title: "Tension pneumothorax", tone: "warn", check: { q: "Where do you put the needle, and what do you do if the patient deteriorates again ten minutes later?", a: "Affected side, 2nd intercostal space just above the 3rd rib, on or lateral to the mid-clavicular line (2MCL). Leave the first catheter in. If it fails, insert another about 1 cm lateral to it (CPPRO-027)." }, items: [
          "Suspect it in significant trauma with severe respiratory distress, reduced breath sounds on one side, hypoxia and/or shock. JVD, tracheal deviation and surgical emphysema are unreliable signs (CPPRO-027)",
          "Decompress as per CPPRO-027: affected side, 2nd intercostal space just above the 3rd rib, on or lateral to the mid-clavicular line. If in doubt, go more lateral, not medial",
          "Adults: 10 g x 8 cm ARS needle. Children 13 and under: 14 g InSyte cannula",
          "Draw back on the syringe: air bubbles confirm the pleural space. Leave the catheter in, tape it, and keep the area lateral to it clear",
          "If it fails or tension comes back, insert another needle-catheter about 1 cm lateral to the first",
          "PPV can turn a simple pneumothorax into a tension within a few breaths"
        ] },
        { title: "Open pneumothorax", items: [
          "Vented chest seal as per CPPRO-037, then reassess for tension",
          "If the seal blocks, replace it, or decompress as per CPPRO-027"
        ] },
        { title: "Flail chest", items: [
          "Let the patient support the fractured ribs if that helps. Do not actively splint",
          "Posture appropriately and give early analgesia",
          "Suspect an underlying lung injury such as pulmonary contusion",
          "Request clinical support for significant respiratory distress"
        ] },
        { title: "Cardiac tamponade, haemothorax, contusion", items: [
          "Tamponade: rapid transport; obstructive shock = Fluid Resuscitation in Medical Emergencies (CPG-011-P)",
          "Massive haemothorax and pulmonary contusion: treatment is limited pre-hospital. Rapid transport, high-flow oxygen, posture",
          "Impaled objects stay in: stabilise them unless they are pulsating"
        ] }
      ] }
    ] },

    { title: "The spine and the move", blocks: [
      { text: "CPG-024-P: consider a spinal injury in every trauma patient, and suspect a C-spine injury with any injury above the shoulders. Then choose the precaution that suits the patient." },
      { box: { title: "Spinal precautions (choose the most appropriate)", items: [
        "Manual stabilisation of the head: self-splinting",
        "Modified towel roll",
        "Vacuum mattress: for a suspected cord injury when the patient's condition allows",
        "A correctly fitted semi-rigid collar, UNLESS the airway is compromised, there is a spinal deformity, or you are concerned about raised intracranial pressure",
        "Document the decision and the technique on the PCR"
      ] } },
      { box: { title: "Time critical? Rapid extrication", tone: "warn", items: [
        "Rapid extrication for a patient who is time critical and at risk of deteriorating. Spinal immobilisation must not delay it",
        "Use the least complex, most familiar and quickest method. Keep log rolls few and the angle small",
        "Consider another method than controlled self-extrication if there are significant distracting injuries, reduced GCS, new motor or sensory deficits, or other risk factors"
      ] } },
      { box: { title: "The helmet", items: [
        "SAAS has no procedure for helmet removal that this module could find. Follow your training: a two-person technique, one person holding the head and neck in line",
        "A head injury raises the stakes: a collar is contraindicated if you are concerned about raised intracranial pressure, so plan the towel roll or vacuum mattress before the helmet comes off"
      ] }, note: "The helmet box is DSY teaching, not from a SAAS document. Ask your lead instructor for the local method." }
    ] },

    { title: "Pain in the shocked patient", blocks: [
      { text: "CPG-021-P: early, effective, multimodal analgesia. In multi-trauma the catch is the physiology: opioids should be used with caution in patients with physiological abnormalities (one or two red, or three yellow, RDR criteria after standard treatment)." },
      { box: { title: "Adults: moderate to severe pain, sedation score below 2", items: [
        "IV fentanyl up to 50 microg (the SAAS app gives 25 to 50 microg), over at least 1 minute, every 5 minutes as needed. Max 300 microg in the first hour, then 100 microg an hour",
        "OR IN fentanyl up to 200 microg (the SAAS app gives 180 microg: 0.3 mL per nostril), every 5 minutes as needed, max 400 microg",
        "OR IV morphine 2.5 to 5 mg (for example a long transport), max 30 mg. NOT if the SBP is below 100 mmHg",
        "Methoxyflurane 3 mL, repeat once: needs a patient who can self-administer",
        "SL ketamine 16 to 64 years: 25 to 50 mg, then 25 mg after 15 minutes for uncontrolled severe pain; not in psychiatric presentations",
        "Monitor the sedation score, RR, SpO2, HR and BP. Cease opioids if the sedation score is 2 or more. Avoid two opioids or two routes at once"
      ] } },
      { box: { title: "With a head injury", items: [
        "Sedatives and opiates act together on tidal volume, respiratory rate and the blood pressure: use them together judiciously (CPG-144-P)",
        "Capnography via a nasal sampling line is essential in the agitated head-injured patient",
        "Consider requesting clinical support or calling the EOC Clinician for advice"
      ] } }
    ] },

    { title: "The only paramedic", blocks: [
      { text: "Written by DSY for the Paramedic First Response theme, from the guidelines above. Check it with your lead instructor and your local arrangements." },
      { boxes: [
        { title: "Before the crew arrive: only what saves life", items: [
          "Dynamic risk assessment: traffic, the bike, fuel, the weather, the light. Get a bystander to warn traffic if it is safe",
          "Catastrophic bleeding first: direct pressure, then a tourniquet if a limb bleed won't stop. A tourniquet frees your hands",
          "Airway and breathing: high-flow oxygen from a reservoir mask, look-listen-feel the chest, decompress a tension pneumothorax",
          "Request clinical support and update the EOC early. There may be no paramedic backup: then clinical support is MedSTAR, and its clock starts when they are asked, not when you finish",
          "IV access, TXA if the criteria are met, the first aliquot. Warmth: a foil blanket between him and the wet ground"
        ] },
        { title: "Hand to the AO or AR crew", items: [
          "Manual stabilisation of the head while you work, and the vacuum mattress",
          "The SAM Pelvic Sling II (AOs and ARs can apply it)",
          "Direct pressure on wounds, oxygen, a full set of obs every 15 minutes, the Corpuls3",
          "Warming the ambulance, cutting off wet clothing, blankets",
          "Driving, and the radio to the EOC while your hands are busy"
        ] },
        { title: "On the road", items: [
          "You travel in the back with one crew member. The other drives. There is no second paramedic to call on",
          "Obs at least every 15 minutes, more often in a trigger zone (CPG-181-P). Write the times: tourniquet, TXA, each aliquot",
          "Know what you will do if he deteriorates: stop the vehicle for a needle thoracostomy",
          "Early ISBAR notification with a detailed description of the haemorrhage"
        ] },
        { title: "After handover", items: [
          "A small rural hospital may ask you to stay and help until the retrieval team arrive",
          "The doctor leads. Help under their direction, within your own scope and training",
          "Tell the EOC you are committed at the hospital: while you are there, the district may have no paramedic",
          "Have your times ready for MedSTAR: injury, tourniquet, TXA, any needle, fluids, opioids"
        ] }
      ] }
    ] },

    { title: "Intensive care paramedic scope (awareness)", blocks: [
      { text: "What an ICP can add when clinical support arrives or is consulted. This is not paramedic scope: any ICP treatment happens only on consult with the EOC Clinician or a SAAS Medical Officer." },
      { table: { title: "What the ICP guidelines add", table: { head: ["Guideline", "ICP adds"], rows: [
        ["Chest Trauma - ICP", "Finger thoracostomy, credentialed clinicians only (CPPRO-034)"],
        ["CPPRO-027 Needle Thoracostomy", "The lateral site, 4th or 5th intercostal space anterior to the mid-axillary line (ICP only)"],
        ["Pain Management (Adult) - ICP", "IV/IO ketamine infusion 0.3 mg/kg as a second-line agent; IV/IO midazolam if anxiety remains significant; ketamine sedation for extrication (16 to 64)"],
        ["Traumatic or Hypoxic Brain Injury - ICP v6.1", "Midazolam or ketamine for the agitated head-injured patient; EtCO2 30 to 35 mmHg for intubated patients; IO access"],
        ["Severe Haemorrhage - ICP v2.1", "The same damage control pathway, fluid target and TXA criteria as the paramedic guideline"]
      ] } } }
    ] },

    { title: "Reference", collapsed: true, blocks: [
      { table: { title: "Major Trauma Tool, adult Level 1 (CTL-042): any ONE", table: { head: ["Physiology", "Injury"], rows: [
        ["GCS 13 or less (or 2 points below normal)", "Flail chest or subcutaneous emphysema"],
        ["SBP 100 or less", "Ongoing uncontrolled significant haemorrhage"],
        ["HR below 50 or above 120", "Penetrating injury to the head, neck or torso"],
        ["RR below 10 or above 30", "Major pelvic fractures; spinal injury with neurological signs; femur plus another long bone fracture; amputation or severe crush proximal to the wrist or ankle"]
      ] }, items: ["Unstable patient: transport or divert to the closest trauma service or nearest ED, with early notification", "Level 2 includes a motorcyclist struck or falling at 30 km/h or more", "Eyre Peninsula (DSY local arrangement): notify the local hospital or trauma bypass. MedSTAR is notified via the EOC"] } },
      { table: { title: "Doses in this module", table: { head: ["Medicine", "Dose", "Source"], rows: [
        ["Saline 0.9%", "Aliquots up to 20 mL/kg (target depends on the injury)", "CPG-133-P, CPG-144-P, CPG-024-P"],
        ["TXA", "1 g IV slow push over 2 to 3 min, single dose", "CPG-133-P; single dose from the SAAS app"],
        ["Fentanyl IV", "Up to 50 microg (25 to 50), every 5 min; max 300 microg first hour", "CPG-021-P; range from the SAAS app"],
        ["Fentanyl IN", "Up to 200 microg (app: 180 microg, 0.3 mL per nostril); max 400 microg", "CPG-021-P; SAAS app"],
        ["Morphine IV", "2.5 to 5 mg, max 30 mg; not if SBP below 100", "CPG-021-P"],
        ["Methoxyflurane", "3 mL, repeat once; 2 doses in 24 hours", "CPG-021-P"],
        ["Ketamine SL", "25 to 50 mg, then 25 mg; 16 to 64 years", "CPG-021-P"]
      ] } } },
      { links: [
        { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" },
        { label: "CPG-133-P Severe Haemorrhage (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/home/Severe%20Haemorrhage%20-%20P.pdf" },
        { label: "CPG-157-P Chest Trauma (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/home/Chest%20Trauma%20-%20P.pdf" },
        { label: "CPG-024-P Spinal Injury (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/home/Spinal%20Injury%20-%20P.pdf" },
        { label: "CPG-021-P Pain Management (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/home/Pain%20Management%20-%20P.pdf" },
        { label: "CPPRO-027 Needle Thoracostomy (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-027%20Needle%20Thoracostomy.pdf" },
        { label: "CPPRO-045 SAM Pelvic Sling II (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/files/CPPRO-045%20SAM%20Pelvic%20Sling%20II.pdf" },
        { label: "CTL-042 Major Trauma Tool (PDF)", href: "https://clinical.saambulance.sa.gov.au/assets/pdf/checklists/Major%20Trauma%20Tool.pdf" }
      ] }
    ] },

    { title: "Knowledge check", blocks: [
      { quiz: { intro: "Questions written by DSY from the guidelines in this module.", questions: [
        { q: "A patient has severe haemorrhage AND a suspected head injury. What does CPG-133-P say about the fluid target?", options: ["Permissive hypotension: the minimum fluid for a response to voice", "Aim the fluid resuscitation at the TBI", "No fluid until the bleeding is controlled", "Aim for a radial pulse"], answer: 1, why: "Permissive hypotension is not appropriate for confirmed or suspected TBI. Where both are suspected, the strategy is aimed at the TBI: MAP 90 or SBP 110 (14 and over)." },
        { q: "Which patient meets the TXA criteria?", options: ["24 years, HR 120, SBP 90, 1 hour after a fall", "15 years, HR 140, SBP 80, 30 minutes after a crash", "40 years, HR 126, SBP 104, 2 hours after a crash", "50 years, HR 130, SBP 84, 3 hours 20 minutes after the injury"], answer: 2, why: "16 or over, under 3 hours, and HR above 120 and/or SBP below 90. HR 120 and SBP 90 are both on the line, not over it. 15 is too young; 3 hours 20 is too late." },
        { q: "Without a head injury, what is the fluid target for severe haemorrhage in a sober patient?", options: ["SBP 90 mmHg", "MAP 65 mmHg", "An appropriate response to verbal commands", "A normal heart rate"], answer: 2, why: "The minimum crystalloid to keep the patient responding appropriately to verbal commands (a radial pulse if alertness may be affected by another cause)." },
        { q: "Where is the needle thoracostomy site for a paramedic?", options: ["2nd intercostal space, just above the 3rd rib, on or lateral to the mid-clavicular line", "2nd intercostal space, just below the 2nd rib, beside the sternum", "5th intercostal space, mid-axillary line", "Any site the paramedic can reach"], answer: 0, why: "CPPRO-027: 2MCL, just above the 3rd rib (the vessels run under each rib). The 4th or 5th space anterior to the mid-axillary line is ICP only." },
        { q: "Your first needle worked, but 10 minutes later the tension is back. What does CPPRO-027 say?", options: ["Pull the first catheter out and reinsert it", "Insert another needle-catheter about 1 cm lateral to the first", "Wait for the ICP", "Flush the first catheter with 10 mL saline"], answer: 1, why: "The catheter stays in once inserted. Insert another about 1 cm lateral. A single 2 mL air flush of an occluded catheter can be considered after another patent catheter is in." },
        { q: "How should you manage a flail segment?", options: ["Splint it firmly with a pad and tape", "Let the patient support the ribs if it helps, don't actively splint, posture, early analgesia", "Lie the patient on the flail side", "Avoid analgesia until hospital"], answer: 1, why: "CPG-157-P: do not actively splint. Encourage self-support if comfortable, posture appropriately, early analgesia, suspect pulmonary contusion, and request clinical support for significant distress." },
        { q: "When is a semi-rigid collar contraindicated under CPG-024-P?", options: ["Compromised airway, spinal deformity, or concern about raised intracranial pressure", "Any patient over 65", "Any motorcyclist", "Neck pain"], answer: 0, why: "Those are the three contraindications. With a head injury, use manual stabilisation, a modified towel roll or a vacuum mattress instead." },
        { q: "After a dive into shallow water: can't move his legs, HR 58, SBP 84, MAP 60, no bleeding found. What is the adult fluid target?", options: ["MAP 90 or SBP 110", "MAP 80 or SBP 100", "Response to verbal commands", "No fluid: it's neurogenic"], answer: 1, why: "Isolated spinal cord injury with neurogenic shock: 250 mL aliquots to 20 mL/kg, aiming for MAP 80 or SBP 100, with early clinical support. Exclude haemorrhagic shock first." },
        { q: "SBP 92 after a crash, severe pain. Which opioid is NOT appropriate under CPG-021-P?", options: ["IV fentanyl 25 microg", "IN fentanyl", "IV morphine 5 mg", "None of them is ever appropriate"], answer: 2, why: "Morphine is not to be used when the SBP is below 100 mmHg. Fentanyl can be used with caution in physiological abnormality, with sedation scores and close monitoring." },
        { q: "A pelvic sling and a traction splint are both needed. Which goes on first?", options: ["The traction splint", "The pelvic sling", "Either", "Only one can be used"], answer: 1, why: "CPPRO-045: with a suspected pelvic fracture and a mid-shaft femur fracture, the sling goes on before the femur traction device." },
        { q: "Which of these is ICP scope only, on consult for a paramedic?", options: ["Needle thoracostomy at 2MCL", "Vented chest seal", "Finger thoracostomy", "TXA"], answer: 2, why: "Finger thoracostomy is ICP, credentialed clinicians only (CPPRO-034). Needle thoracostomy at 2MCL, the vented chest seal and TXA are paramedic scope." }
      ] } }
    ] },

    { title: "Further learning", optional: true, collapsed: true, chip: "Optional", blocks: [
      { text: "The Resus Room is a UK emergency medicine podcast. \"Trauma Primary Survey; Roadside to Resus\" (July 2023) and \"Traumatic Pneumothorax; Roadside to Resus\" (June 2023) follow the patient from the roadside to the resus room. Optional listening. They reflect UK practice: where they differ from the SAAS guidelines, follow the guidelines." },
      { links: [
        { label: "Trauma Primary Survey; Roadside to Resus", href: "https://theresusroom.libsyn.com/trauma-primary-survey-roadside-to-resus" },
        { label: "Traumatic Pneumothorax; Roadside to Resus", href: "https://theresusroom.libsyn.com/traumatic-pneumothorax-roadside-to-resus" }
      ] }
    ] }
  ]
};
