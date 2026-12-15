/* Anaphylaxis: on your own - Paramedic single responder (regional) microlearning. Pairs with the walk-through
   /modules/anaphylaxis-p/ (Leah, 43). Content only: the layout lives in ../shared/module.js. Built 15 Dec 2026 for the
   paramedic single responder theme (.claude/status/paramedic-solo.md).
   Sources (SAAS, exported 31.08.2026):
   - CPG-004-P Anaphylaxis and Allergy - P v4.2 (25 November 2021; no review date shown; its "Appendix 1" table is not
     in the export, so CTL-045 is used)
   - CTL-045 Anaphylaxis Diagnostic Criteria
   - CPG-113-P Asthma (Adult) - P v3.0 (16 June 2022): the bronchospasm treatment CPG-004-P refers to
   - CPG-011-P Fluid Resuscitation in Medical Emergencies - P v3.2 (25 November 2021)
   - CPG-031-ICP Anaphylaxis and Allergy (Adult) - ICP v6.0 (18 March 2022 update): ICP awareness box only
   - Doses, presentations and routes from the SAAS Clinical app medicine table (read 15 Dec 2026): DMO-002 adrenaline,
     DMO-028 salbutamol, DMO-016 ipratropium, DMO-027 prednisolone, DMO-029 saline; ICP: DMO-002 infusion and bolus,
     DMO-015 hydrocortisone.
   The "Working alone" advice, scenarios, quiz wording and practical are written by DSY for training: labelled. */
function apValues(v) {                  // a scenario's answers: every yes/no "no" unless given
  var o = { anaph: true, weight: null, sbp: null, brons: false, uao: false, doses: 0, mins: null, saline: 0, overload: false, wheeze: false, resolved: false, itch: false, crew: false };
  for (var k in v) o[k] = v[k];
  return o;
}

var M = window.MODULE = {
  flow: true,
  draft: true,                        // intro video slot shows "coming soon" until the video is built
  title: "Anaphylaxis, on your own",
  subtitle: "Paramedic microlearning: single responder",
  headline: "Anaphylaxis that doesn't settle, when you're the only paramedic",
  lead: "You're a single paramedic responder in the regions. The volunteer crew is still on the way, and the first adrenaline hasn't worked. This module sets out the whole paramedic anaphylaxis guideline: adrenaline first and often, the bronchospasm, the airway, the blood pressure, the adjuncts and when to consult. Then what to hand to the AO or AR crew, and where the Intensive Care Paramedic guideline goes further.",
  minutes: 20,

  protocol: {
    code: "CPG-004-P", name: "Anaphylaxis and Allergy - P", version: "v4.2 (25 November 2021)", exported: "31 August 2026",
    also: [
      { code: "CTL-045", name: "Anaphylaxis Diagnostic Criteria", version: "exported 31 August 2026" },
      { code: "CPG-113-P", name: "Asthma (Adult) - P", version: "v3.0 (16 June 2022)" },
      { code: "CPG-011-P", name: "Fluid Resuscitation in Medical Emergencies - P", version: "v3.2 (25 November 2021)" },
      { code: "CPG-031-ICP", name: "Anaphylaxis and Allergy (Adult) - ICP", version: "v6.0 (18 March 2022 update); awareness only" }
    ]
  },
  footerNotes: [
    "Doses and scope are from CPG-004-P, CPG-113-P and the SAAS Clinical app medicine table. Always check the app.",
    "CPG-004-P shows no review date; its latest version is from November 2021. It refers to an Appendix 1 table that is not in the exported PDF: this page uses CTL-045 instead.",
    "ICP treatments are shown for awareness only. Treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer.",
    "The \"Working alone\" advice, the scenarios, the practical and anything marked \"DSY\" were written for training by DSY. Check them with your lead instructor."
  ],

  panels: [
    { title: "Introduction", open: true, blocks: [
      { video: { src: "", title: "Anaphylaxis, on your own", notes: "Narrated intro video on the way." } },
      { text: "Anaphylaxis responds best early, before shock sets in. The paramedic guideline is built around one drug: IM adrenaline, given first and repeated every 5 minutes while it's needed." },
      { text: "Working alone, it's easy to get busy with everything else. The neb, the cannula, the phone. So put the adrenaline in first, set a timer, and let the rest fit around it." },
      { box: { title: "From the principles (CPG-004-P)", tone: "warn", items: [
        "There are no absolute contraindications to adrenaline in anaphylaxis. IM is the preferred route",
        "Prioritise early IM adrenaline over all other treatments",
        "Bronchodilators, steroids and antihistamines are adjuncts. They don't relieve upper or lower airway obstruction, hypotension or shock, so they're never the first or only treatment",
        "Up to 35% of the circulating volume can move out of the vessels within minutes"
      ] } }
    ] },

    { title: "Is it anaphylaxis?", blocks: [
      { text: "Anaphylaxis is likely when any ONE of these three criteria is met (CTL-045). It can mimic asthma, a faint or a panic attack (CPG-004-P)." },
      { box: { title: "Any one criteria (CTL-045)", check: { q: "After peanuts: hives, a loud wheeze, SpO2 89% in air, BP 76/44. Which criteria?", a: "All three. Criteria 1: skin signs with respiratory compromise and hypotension. Criteria 2: two or more groups after a likely allergen. Criteria 3: SBP under 100 after a known allergen." }, items: [
        "Criteria 1: acute onset (minutes to hours) involving the skin, mucosa or both (hives, itch, flushing, swollen lips, tongue or uvula), AND respiratory compromise (dyspnoea, bronchospasm, stridor, hypoxaemia) or hypotension or end-organ dysfunction (collapse, syncope, incontinence)",
        "Criteria 2: within minutes to hours of a likely allergen, TWO or more of: skin reactions; respiratory features; hypotension or end-organ dysfunction; persistent gastrointestinal symptoms (abdominal cramps, vomiting)",
        "Criteria 3: reduced blood pressure after a known allergen for that patient. Adults: SBP under 100 mmHg. Children: low SBP for age (paediatric RDR charts)"
      ] } },
      { note: "Mild or moderate allergy (no anaphylaxis): consider oral fexofenadine 180 mg (12 years and over), transport, or refer or self-care (CPG-004-P). Mild reactions don't always come before anaphylaxis." }
    ] },

    { title: "Adrenaline first", blocks: [
      { box: { title: "IM adrenaline (CPG-004-P; SAAS app DMO-002)", tone: "no", steps: [
        { t: "10 microg/kg IM", text: "Single maximum dose 500 microg. From 50 kg up, that's 500 microg: 0.5 mL of adrenaline 1 mg in 1 mL." },
        { t: "Repeat every 5 minutes as needed", text: "The guideline sets no maximum number of doses." },
        { t: "Before everything else", text: "Prioritise early IM adrenaline over all other treatments. No absolute contraindications in anaphylaxis." }
      ] } },
      { box: { title: "The 5 minute cycle (DSY)", tiles: true, steps: [
        { t: "Dose", text: "IM adrenaline in. Note the time. Alternate thighs." },
        { t: "Timer", text: "Set 5 minutes on your phone or watch." },
        { t: "Look", text: "BP, HR, SpO2, the chest, the voice, the skin." },
        { t: "Decide", text: "Still hypotensive, wheezy or swelling? Repeat the dose." },
        { t: "Write", text: "Every dose and time. You'll need the total at the consult and the handover." }
      ] } }
    ] },

    { title: "The rest of the pathway", blocks: [
      { box: { title: "After the adrenaline (CPG-004-P)", steps: [
        { t: "Request clinical support", text: "Adults: consider. Children: must request." },
        { t: "Bronchospasm", text: "Bronchodilators and ventilation support as per CPG-113-P Asthma (Adult). Grade it with CTL-049 and treat to the grade." },
        { t: "Upper airway angioedema", text: "Nebulised adrenaline 5 mg in 5 mL (6 months and over, including adults). IM adrenaline comes first." },
        { t: "Hypotension", text: "IV saline 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg. Adults: aim for SBP of 100 mmHg or more. Stop if signs of fluid overload." },
        { t: "Not at target after 20 mL/kg?", text: "Consult the EOC Clinician." },
        { t: "Persistent wheeze", text: "Oral prednisolone, if tolerated: adult 50 mg." },
        { t: "Persistent itch", text: "Only after the systemic signs have resolved: oral fexofenadine 180 mg (12 years and over)." },
        { t: "Prompt transport", text: "To an appropriate facility, with early notification." }
      ], check: { q: "70 kg, BP 82/50 after two doses of adrenaline. How much saline, and when do you call?", a: "250 mL aliquots (10 mL/kg, max 250 mL), reassessing after each, up to 20 mL/kg: 1400 mL. Still under SBP 100 after 1400 mL? Consult the EOC Clinician. Stop at any point if there are signs of fluid overload." } } },
      { box: { title: "Bronchospasm in anaphylaxis (CPG-113-P; doses from the SAAS app)", items: [
        "Severe: high-flow oxygen, neb salbutamol 15 mg and ipratropium 500 microg; repeat salbutamol prn, ipratropium every 20 min (max 3 doses)",
        "Life-threatening: high-flow oxygen, continuous neb salbutamol, ipratropium 500 microg every 20 min (max 3 doses)",
        "If IPPV is needed: inline nebulisation, small tidal volumes, slow rates, allow the chest to deflate",
        "CPG-113-P: if severe asthma occurs with anaphylaxis, early adrenaline is indicated and clinical support is requested early"
      ] } },
      { note: "The airway: early swelling of the upper airway, including a change in voice, means rapidly developing airway compromise. Consider early clinical support and MedSTAR via the EOC Clinician, as cricothyroidotomy may be needed with marked stridor or respiratory arrest (CPG-004-P principle)." },
      { note: "Saline route: the SAAS app lists saline for anaphylaxis by the IV route at paramedic level; IV/IO is the ICP line (DMO-029)." }
    ] },

    { title: "Working alone", blocks: [
      { text: "The guideline doesn't change because you're alone. What changes is the order, and how early you ask for help. These are DSY suggestions for a single responder with a volunteer AO or AR crew coming for transport." },
      { box: { title: "Before the crew arrives (DSY)", items: [
        "Adrenaline drawn up as you walk in. It's the first thing the patient gets",
        "Then oxygen and the neb if there's a wheeze. The timer runs the whole time",
        "Then the call: clinical support, the obs and the dose times, the crew's ETA. Tell the EOC it's anaphylaxis so the crew come ready to carry",
        "IV access between doses, while the neb runs",
        "A family member can find the allergy history, any auto-injector or action plan, and open the gates. Keep the patient lying down; no standing or walking"
      ] } },
      { box: { title: "Hand to the AO or AR crew (DSY)", check: { q: "The AO crew walks in. You've given three doses and the saline is running. What's the most useful first job for an AO?", a: "Obs every 5 minutes called out loud, and a written log of every dose and time. The drugs stay with you. (DSY)" }, items: [
        "Obs every 5 minutes, called out loud, and a written log of every drug, dose and time",
        "Oxygen: a full cylinder for the carry and the trip (a continuous neb empties one fast)",
        "The stretcher to the patient. Anaphylaxis doesn't walk to the ambulance",
        "Calls: the EOC and the hospital notification, once you've said what to say",
        "On the road: one AO drives; the other is your second pair of hands in the back",
        "The drugs, the airway and the decisions stay with you"
      ] } },
      { note: "Long transports: observations at least every 15 minutes in the first hour, more often in the yellow, red or purple zones of the RDR chart (CPG-181-P Prolonged Care). Symptoms can return after treatment: keep the next adrenaline dose ready (DSY)." }
    ] },

    { title: "Intensive care paramedic scope (awareness)", blocks: [
      { box: { title: "What the ICP guideline adds (CPG-031-ICP v6.0)", tone: "warn", items: [
        "If more adrenaline is needed after 2 or more IM doses: continue IM adrenaline, or IV/IO adrenaline titrated to effect. Syringe driver from 5 microg/min, up by 5 microg/min as needed (consult above 50 microg/min); manual infusion from 0.1 microg/kg/min; or 25 microg boluses",
        "After 2 to 3 IM doses without a response, a slow IV infusion is preferred to boluses, to reduce extreme hypertension and ventricular arrhythmias",
        "Hypotension: IV/IO saline 250 mL aliquots up to 30 mL/kg",
        "Persistent wheeze: IV/IO/IM hydrocortisone 250 mg, or oral prednisolone 50 mg (no steroids in the past 24 hours)",
        "Upper airway angioedema: prepare for a possible surgical cricothyroidotomy"
      ] } },
      { box: { title: "The rule", tone: "no", items: [
        "These are ICP treatments. A paramedic gives treatment beyond paramedic scope only on consult with the EOC Clinician or a SAAS Medical Officer",
        "Never as stand-alone paramedic practice. Knowing what the ICP can add helps you ask for the right help early, and hand over well"
      ] } }
    ] },

    { title: "Anaphylaxis checker", blocks: [
      { tool: {
        title: "Anaphylaxis checker (adult)",
        intro: "Enter what you find. The checker works out the adrenaline and saline numbers and lists what the paramedic guideline (CPG-004-P) has you do next, with working-alone reminders. Adults only: children follow the same guideline with different targets.",
        fields: [
          { id: "anaph", type: "yesno", label: "Anaphylaxis suspected (any one CTL-045 criteria)?" },
          { id: "weight", type: "number", label: "Weight (kg)", optional: true, placeholder: "for the dose and saline limit", min: 30, max: 250 },
          { id: "sbp", type: "number", label: "Systolic BP (mmHg)", optional: true, placeholder: "blank if not known", min: 30, max: 260 },
          { id: "brons", type: "yesno", label: "Wheeze or bronchospasm?" },
          { id: "uao", type: "yesno", label: "Upper airway swelling: voice change, stridor, swollen tongue or throat?" },
          { id: "doses", type: "number", label: "IM adrenaline doses given so far", optional: true, placeholder: "0", min: 0, max: 30 },
          { id: "mins", type: "number", label: "Minutes since the last dose", optional: true, placeholder: "blank if none yet", min: 0, max: 240 },
          { id: "saline", type: "number", label: "Saline given so far (mL)", optional: true, placeholder: "0", min: 0, max: 5000 },
          { id: "overload", type: "yesno", label: "Signs of fluid overload?", hint: "For example new crackles or worse breathing." },
          { id: "wheeze", type: "yesno", label: "Wheeze persisting despite treatment?" },
          { id: "resolved", type: "yesno", label: "Have the systemic signs (breathing, BP, airway) resolved?" },
          { id: "itch", type: "yesno", label: "Persistent itch?" },
          { id: "crew", type: "yesno", label: "Is the AO or AR crew on scene yet?" }
        ],
        evaluate: function (v) {
          var why = [], actions = [], alerts = [], w = v.weight, doses = v.doses || 0, given = v.saline || 0;
          if (!v.anaph) {
            if (v.itch) actions.push("Mild or moderate allergy: consider oral fexofenadine 180 mg (12 years and over)");
            actions.push("Consider transport, or refer or self-care (CPG-004-P)", "Mild reactions don't always come before anaphylaxis: if any CTL-045 criteria appears, treat as anaphylaxis");
            return { tone: "good", headline: "Mild or moderate allergy", why: ["No CTL-045 criteria met"], alerts: alerts, actions: actions,
              note: "Doses from CPG-004-P and the SAAS Clinical app." };
          }
          var low = v.sbp !== null && v.sbp < 100;
          var dose = w ? Math.min(Math.round(w * 10), 500) : 500;
          var vol = (dose / 1000).toFixed(2).replace(/0$/, "");
          var doseTxt = "IM adrenaline " + dose + " microg (" + vol + " mL of 1 mg in 1 mL)" + (w ? ": 10 microg/kg at " + w + " kg" + (w * 10 > 500 ? ", capped at the single maximum of 500 microg" : "") : ": 10 microg/kg, single max 500 microg (500 microg from 50 kg; enter the weight to work it out)");
          var needs = low || v.brons || v.uao;
          if (doses === 0) { actions.push(doseTxt + ", now. Before every other treatment"); why.push("Anaphylaxis: IM adrenaline first (CPG-004-P)"); }
          else if (!needs && !v.wheeze) { actions.push("No further adrenaline needed now. Keep reassessing; repeat " + dose + " microg every 5 min if signs return"); why.push(doses + " dose" + (doses === 1 ? "" : "s") + " given; no hypotension, bronchospasm or airway swelling entered"); }
          else if (v.mins !== null && v.mins < 5) { actions.push("Next IM adrenaline " + dose + " microg due in " + (5 - v.mins) + " min if still needed (repeat every 5 min prn)"); why.push(doses + " dose" + (doses === 1 ? "" : "s") + " given; signs still present"); }
          else { actions.push("Repeat now: " + doseTxt + ". Signs persist and 5 minutes have passed"); why.push(doses + " dose" + (doses === 1 ? "" : "s") + " given; signs still present"); }
          actions.push("Request clinical support (adults: consider)");
          if (v.brons) { actions.push("Bronchospasm: bronchodilators and ventilation support as per CPG-113-P (grade it with CTL-049: severe 15 mg salbutamol neb + ipratropium 500 microg; life-threatening continuous salbutamol)"); why.push("Bronchospasm"); }
          if (v.uao) { actions.push("Upper airway angioedema: nebulised adrenaline 5 mg in 5 mL, after the IM dose"); alerts.push("Early upper airway swelling means rapidly developing airway compromise: consider early clinical support and MedSTAR via the EOC Clinician (CPG-004-P)"); why.push("Upper airway swelling"); }
          if (low) {
            why.push("SBP " + v.sbp + " mmHg: hypotension (adult target 100 or more)");
            if (v.overload) actions.push("Signs of fluid overload: stop the saline (CPG-004-P)");
            else if (w) {
              var max = Math.round(w * 20), ali = Math.min(Math.round(w * 10), 250), left = max - given;
              if (left <= 0) actions.push("20 mL/kg (" + max + " mL) given and SBP still under 100: consult the EOC Clinician");
              else actions.push("IV saline " + Math.min(ali, left) + " mL now (10 mL/kg aliquots, max 250 mL), reassess after each. Limit 20 mL/kg = " + max + " mL; " + left + " mL left before you consult");
            } else actions.push("IV saline 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg; enter the weight for the numbers. Consult the EOC Clinician if not at target after 20 mL/kg");
          } else if (v.sbp !== null && given > 0) actions.push("SBP " + v.sbp + ": at target. Hold the next aliquot and keep reassessing");
          if (v.wheeze) actions.push("Persistent wheeze: oral prednisolone 50 mg, if tolerated");
          if (v.itch) actions.push(v.resolved ? "Persistent itch, systemic signs resolved: oral fexofenadine 180 mg" : "Itch: no fexofenadine yet. Only once the systemic signs have resolved");
          actions.push("Prompt transport with early notification");
          if (doses >= 2 && needs) alerts.push("2 or more IM doses and still not settled: the ICP guideline would consider an adrenaline infusion (CPG-031-ICP). Beyond paramedic scope: only on consult with the EOC Clinician or a SAAS Medical Officer");
          if (!v.crew) actions.push("Working alone (DSY): timer on, write every dose and time, ask the EOC for the crew's ETA");
          else actions.push("Crew on scene (DSY): one job each: obs out loud every 5 min with a written log, oxygen, the stretcher, the drive. The drugs stay with you");
          return { tone: needs ? "bad" : "warn", headline: needs ? "Anaphylaxis: still needs treatment" : (doses ? "Anaphylaxis: settling" : "Anaphylaxis"), why: why, alerts: alerts, actions: actions,
            note: "Doses from CPG-004-P, CPG-113-P and the SAAS Clinical app. Working-alone lines are DSY suggestions." };
        },
        disclaimer: "Training aid only. Use the current guidelines, the SAAS Clinical app and the EOC Clinician for real patients.",
        scenariosNote: "Scenarios 1 to 3 are Leah from the walk-through. All were written for training by DSY from the guideline criteria. Decide before pressing the button.",
        scenarios: [
          { title: "Leah at the door", text: "43, peanut satay. Hives, swollen lips, loud wheeze, SpO2 89% in air, BP 76/44. 70 kg. No adrenaline yet. On your own.", values: apValues({ weight: 70, sbp: 76, brons: true }) },
          { title: "Leah, 10 minutes on", text: "Two doses in, the last 5 minutes ago. BP 82/50, wheeze still loud. 250 mL of saline in. Still on your own.", values: apValues({ weight: 70, sbp: 82, brons: true, doses: 2, mins: 5, saline: 250 }) },
          { title: "Leah at 20 mL/kg", text: "Seven doses, the last 4 minutes ago. 1400 mL in, BP 94/62, still wheezy, no crackles. Crew on board.", values: apValues({ weight: 70, sbp: 94, brons: true, wheeze: true, doses: 7, mins: 4, saline: 1400, crew: true }) },
          { title: "A hoarse voice", text: "55, bee sting. Hives, voice going hoarse, BP 110/70, no wheeze. 90 kg. One dose given 6 minutes ago.", values: apValues({ weight: 90, sbp: 110, uao: true, doses: 1, mins: 6 }) },
          { title: "Settled but itchy", text: "30, after a new antibiotic. Two doses earlier; now BP 118/76, no wheeze, no swelling, but very itchy. 60 kg.", values: apValues({ weight: 60, sbp: 118, doses: 2, mins: 20, resolved: true, itch: true }) },
          { title: "Just hives", text: "25, hives after a new soap. No breathing trouble, normal BP, no swelling, no vomiting. Itchy.", values: apValues({ anaph: false, sbp: 124, itch: true }) }
        ]
      } }
    ] },

    { title: "Doses", collapsed: true, blocks: [
      { table: { title: "Adult doses: paramedic (CPG-004-P, CPG-113-P and the SAAS Clinical app)", table: { head: ["Medicine", "Anaphylaxis (adult)", "Source"], rows: [
        ["Adrenaline IM (1 mg/1 mL)", "10 microg/kg, single max 500 microg (0.5 mL from 50 kg). Repeat every 5 min prn", "CPG-004-P; app DMO-002"],
        ["Adrenaline neb (1 mg/1 mL)", "Upper airway angioedema: 5 mg in 5 mL, repeat prn. IM adrenaline first", "CPG-004-P; app DMO-002"],
        ["Salbutamol neb (5 mg/2.5 mL)", "Severe: 15 mg, repeat prn. Life-threatening: continuous (inline if IPPV)", "CPG-113-P; app DMO-028"],
        ["Ipratropium neb (500 microg/1 mL)", "500 microg, repeat every 20 min, max 3 doses", "CPG-113-P; app DMO-016"],
        ["Saline 0.9% (IV)", "10 mL/kg aliquots (max 250 mL) up to 20 mL/kg; SBP 100 or more; stop if fluid overload; consult if not at target after 20 mL/kg", "CPG-004-P; app DMO-029"],
        ["Prednisolone (25 mg tablets)", "Persistent wheeze: 50 mg oral, if tolerated. The app adds: if no steroids in the past 24 hrs (if any doubt, give it)", "CPG-004-P; app DMO-027"],
        ["Fexofenadine", "180 mg oral (12 years and over): mild or moderate allergy, or persistent itch only after systemic signs resolved", "CPG-004-P"]
      ] } } },
      { table: { title: "ICP only: awareness (CPG-031-ICP and the SAAS Clinical app)", text: "Beyond paramedic scope: only on consult with the EOC Clinician or a SAAS Medical Officer.", table: { head: ["Medicine", "ICP dose", "Source"], rows: [
        ["Adrenaline infusion", "Driver from 5 microg/min, up by 5 microg/min prn, consult above 50 microg/min; manual from 0.1 microg/kg/min", "CPG-031-ICP; app DMO-002"],
        ["Adrenaline IV/IO bolus", "25 microg prn, only if no response to at least 2 IM doses; infusion preferred", "CPG-031-ICP; app DMO-002"],
        ["Saline IV/IO", "250 mL aliquots up to 30 mL/kg", "CPG-031-ICP; app DMO-029"],
        ["Hydrocortisone", "250 mg IV/IO/IM, single dose, if no steroids in the past 24 hrs", "CPG-031-ICP; app DMO-015"]
      ] } } },
      { links: [{ label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" }] }
    ] },

    { title: "Knowledge check", blocks: [{ quiz: { questions: [
      { q: "How many CTL-045 criteria must be met for anaphylaxis to be likely?", options: ["Any one", "Two", "All three"], answer: 0,
        why: "CTL-045: there is a high likelihood of anaphylaxis when any ONE of the three criteria is met." },
      { q: "An adult has an SBP of 92 after a bee sting, and they know they're allergic to bees. Is that enough on its own?", options: ["Yes: criteria 3", "No: there must be skin signs too", "Only with a wheeze"], answer: 0,
        why: "CTL-045 criteria 3: reduced blood pressure after exposure to a known allergen. Adults: SBP under 100 mmHg." },
      { q: "What comes first in suspected anaphylaxis?", options: ["The salbutamol neb", "IM adrenaline", "IV access and saline"], answer: 1,
        why: "CPG-004-P: prioritise early IM adrenaline administration over all other treatments." },
      { q: "A 70 kg adult: the IM adrenaline dose is:", options: ["700 microg", "500 microg", "300 microg"], answer: 1,
        why: "CPG-004-P: 10 microg/kg, single max dose 500 microg. 70 kg x 10 = 700, so 500 microg (0.5 mL of 1 mg in 1 mL)." },
      { q: "How often can IM adrenaline be repeated, and how many doses?", options: ["Every 5 min prn, no maximum number stated", "Every 20 min, max 3", "Twice only"], answer: 0,
        why: "CPG-004-P: repeat every 5 mins prn. The guideline sets no maximum number of doses." },
      { q: "Which is NOT a contraindication to adrenaline in anaphylaxis?", options: ["Age over 70", "Known heart disease", "Neither: there are no absolute contraindications"], answer: 2,
        why: "CPG-004-P principle: there are no absolute contraindications to adrenaline use in anaphylaxis." },
      { q: "Adult anaphylaxis with hypotension: the saline plan is:", options: ["500 mL stat, then consult", "10 mL/kg aliquots (max 250 mL) up to 20 mL/kg, aiming for SBP 100 or more", "Up to 30 mL/kg"], answer: 1,
        why: "CPG-004-P: IV saline 10 mL/kg aliquots (max 250 mL) up to 20 mL/kg, adults SBP of 100 or more, stop if fluid overload. 30 mL/kg is the ICP guideline." },
      { q: "SBP still 90 after 20 mL/kg of saline. What does the guideline say?", options: ["Another 250 mL", "Consult the EOC Clinician", "Nothing more can be done"], answer: 1,
        why: "CPG-004-P: consult the EOC Clinician if unable to achieve target SBPs following saline up to 20 mL/kg." },
      { q: "A hoarse voice and stridor after the first IM dose. What's added?", options: ["Nebulised adrenaline 5 mg in 5 mL", "Fexofenadine", "Nebulised ipratropium"], answer: 0,
        why: "CPG-004-P: upper airway angioedema, nebulised adrenaline 5 mg/5 mL (6 months and over, including adults). The principle advises early clinical support and MedSTAR via the EOC Clinician." },
      { q: "When does prednisolone fit?", options: ["First, with the adrenaline", "Persistent wheeze, if tolerated: adult 50 mg", "Never in anaphylaxis"], answer: 1,
        why: "CPG-004-P: persistent wheeze, oral prednisolone (if tolerated), adult 50 mg. Steroids are adjuncts, never the first or only treatment." },
      { q: "Still hypotensive and wheezy, and itchy. Fexofenadine now?", options: ["Yes, for the itch", "No: only after the systemic signs have resolved", "Yes, instead of more adrenaline"], answer: 1,
        why: "CPG-004-P: persistent itch, oral fexofenadine 180 mg only after the systemic signs have resolved." },
      { q: "An adrenaline infusion after two IM doses is:", options: ["Paramedic scope", "ICP scope: for a paramedic, only on consult with the EOC Clinician or a SAAS Medical Officer", "Not used in anaphylaxis"], answer: 1,
        why: "The IV/IO adrenaline infusion is in CPG-031-ICP, not CPG-004-P. The app lists it for ICPs only." }
    ] } }] },

    { title: "Practical: the 5 minute cycle", optional: true, collapsed: true, chip: "Optional", blocks: [
      { text: "Optional. In pairs at the station: one plays the patient and the partner, one is the single paramedic. A timer runs for 15 minutes before the \"crew\" walks in." },
      { box: { title: "What you need", items: ["IM injection pad, training adrenaline ampoules (or labelled water), syringes and needles", "Neb kit and mask, training salbutamol and ipratropium nebules", "IV training arm, giving set and a 500 mL bag", "Oxygen cylinder", "A notepad for dose times"] } },
      { steps: [
        { t: "The door", text: "Hives, a wheeze and BP 76/44 after peanuts. Say the CTL-045 criteria out loud, and the dose for the weight." },
        { t: "First dose", text: "Draw up 0.5 mL, give it, set the timer. Then oxygen and the neb." },
        { t: "Every 5 minutes", text: "Obs, chest, decide, dose, write. The patient stays hypotensive for four cycles." },
        { t: "Saline", text: "IV access between doses. Work out 20 mL/kg for the weight and run 250 mL at a time." },
        { t: "The crew arrives", text: "Brief them in under 30 seconds, one job each. Then hand over with the total adrenaline and the time of the last dose." }
      ] },
      { box: { title: "What good looks like", items: ["Adrenaline in within the first minute or two", "Doses on time, every 5 minutes, alternating thighs", "The 20 mL/kg number said out loud, and the consult when it's reached", "Prednisolone and fexofenadine at the right time, or not at all", "One job per crew member, said back", "The adrenaline infusion named as ICP scope, on consult only"] } },
      { note: "Suggested activity written for training by DSY. Check it with your lead instructor." }
    ] },

    { title: "Further learning", optional: true, collapsed: true, chip: "Optional", blocks: [
      { text: "Walk-through: Leah, 43, peanut anaphylaxis on a farm near Cleve that doesn't settle, with you as the single paramedic until the AO crew arrives." },
      { links: [{ label: "Walk-through: Leah, 43", href: "/modules/anaphylaxis-p/" }] },
      { text: "The Resus Room is a UK emergency medicine podcast. \"Reframing Anaphylaxis; Roadside to Resus\" (May 2026, about 45 minutes) and \"Anaphylaxis; Roadside to Resus\" (November 2020, about an hour) follow anaphylaxis from the roadside to the resus room. Optional listening. They reflect UK practice: where they differ from the SAAS guidelines, follow SAAS." },
      { links: [
        { label: "Reframing Anaphylaxis; Roadside to Resus", href: "https://theresusroom.libsyn.com/reframing-anaphylaxis-roadside-to-resus" },
        { label: "Anaphylaxis; Roadside to Resus", href: "https://theresusroom.libsyn.com/anaphylaxis-roadside-to-resus" }
      ] }
    ] }
  ]
};
