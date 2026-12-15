/* Severe and life-threatening asthma: Paramedic First Response (regional) microlearning.
   Content only: the layout lives in ../shared/module.js. Built 15 Dec 2026 as "paramedic single responder"; brought into
   the Paramedic First Response theme the same day (owner): .claude/status/paramedic-first-response.md.
   Sources (SAAS, exported 31.08.2026):
   - CPG-113-P Asthma (Adult) - P v3.0 (16 June 2022; no review date shown)
   - CPG-113-ICP Asthma (Adult) - ICP (no version shown in the export): ICP awareness box only
   - CTL-049 Asthma Severity Classification
   - CPG-181-P Prolonged Care - P v1.0 (15 January 2026): observations on a long transport
   - Doses and scope from the SAAS Clinical app medicine table (main.10d22172e56532ee.js, read 15 Dec 2026):
     DMO-028 salbutamol, DMO-016 ipratropium, DMO-027 prednisolone, DMO-002 adrenaline, DMO-029 saline,
     DMO-020 magnesium and DMO-015 hydrocortisone (ICP).
   Where the PDF and the app differ (saline aliquots and route, IM adrenaline by weight) the page says so.
   The "Before the crew" advice, scenarios, quiz wording and practical are written by DSY for training: labelled. */
var SA_TALK = [
  { value: "sentences", label: "Sentences" },
  { value: "phrases", label: "Phrases" },
  { value: "words", label: "Words only" },
  { value: "unable", label: "Unable to speak" }
];
function saValues(v) {                  // a scenario's answers: every yes/no "no" unless given
  var o = { anaph: false, talk: "words", wob: false, lt: false, spo2: null, on: null, worse: false, ippv: false, steroid: false, weight: null, crew: false };
  for (var k in v) o[k] = v[k];
  return o;
}

var M = window.MODULE = {
  flow: true,                         // open sections that fade in, one tile row and a few quick checks (see ../README.md)
  draft: false,
  title: "Severe asthma: Paramedic First Response",
  subtitle: "Paramedic microlearning: Paramedic First Response",
  headline: "A refresher for regional paramedics: severe to life-threatening asthma",
  lead: "You're first on scene in the regions. The volunteer crew is still on the way, you'll often travel with them, and the patient can only speak in words. This module grades the asthma fast, sets out what the paramedic guideline has you do and give, what to hand to the AO or AR crew when they arrive, and where the Intensive Care Paramedic guideline goes further.",
  minutes: 20,

  protocol: {
    code: "CPG-113-P", name: "Asthma (Adult) - P", version: "v3.0 (16 June 2022)", exported: "31 August 2026",
    also: [
      { code: "CTL-049", name: "Asthma Severity Classification", version: "exported 31 August 2026" },
      { code: "CPG-113-ICP", name: "Asthma (Adult) - ICP", version: "no version shown in the export; awareness only" },
      { code: "CPG-181-P", name: "Prolonged Care - P", version: "v1.0 (15 January 2026)" }
    ]
  },
  footerNotes: [
    "Doses and scope are from CPG-113-P and the SAAS Clinical app medicine table. Always check the app.",
    "ICP treatments are shown for awareness only. Treatment beyond paramedic scope happens only on consult with the EOC Clinician or a SAAS Medical Officer.",
    "The \"Before the crew\" advice, the regional context lines, the scenarios, the practical and anything marked \"DSY\" were written for training by DSY. Check them with your lead instructor."
  ],

  panels: [
    { title: "Introduction", open: true, blocks: [
      { video: { src: "intro.mp4?v=2", poster: "intro-poster.jpg?v=2", title: "Severe asthma: Paramedic First Response" } },
      { text: "Severe asthma kills when it's under-called and under-treated. The paramedic guideline is short: high-flow oxygen, big nebs, early clinical support (out here, the EOC Clinician for advice), and adrenaline and fluids if it's life-threatening." },
      { text: "Until the crew arrives, it's just you: drawing up, watching the patient and making the calls, all at once. There's no clinical support to request, so decide early, and call the EOC Clinician early." },
      { box: { title: "Two key ideas (CPG-113-P)", items: [
        "Relieve the bronchospasm with bronchodilators",
        "Reduce the inflammation with steroids",
        "Could it be allergy or anaphylaxis? Then follow the anaphylaxis guideline (CPG-004-P): early adrenaline, and request clinical support early (out here, call the EOC Clinician)"
      ] } },
      { note: "Asthma symptoms can occur in patients with no history of asthma, especially with a chest infection or smoke inhalation (CPG-113-P). Follow the patient's own asthma plan if appropriate." }
    ] },

    { title: "Grade it fast", blocks: [
      { text: "Use the asthma severity table (CTL-049). For severe or life-threatening asthma, the patient only needs to show any one of the signs." },
      { box: { title: "Any one of these is enough (CTL-049)", tone: "no", check: { q: "She's speaking in words, sitting bolt upright, GCS 15, pink. SpO2 91% in air. What grade?", a: "Severe. Words only is a severe sign on its own, and so is SpO2 90 to 94% in air. She isn't drowsy, exhausted or cyanosed and her SpO2 isn't under 90%, so not life-threatening yet." }, items: [
        "Severe: speaking in words only, or visibly breathless or increased work of breathing, or SpO2 90 to 94% in air",
        "Life-threatening: drowsy, collapsed, exhausted, cyanosed, poor respiratory effort, or SpO2 under 90% in air"
      ] } },
      { table: { title: "Severe and life-threatening (CTL-049)", text: "The two right-hand columns of the table. Mild and moderate are in the full table in the SAAS Clinical app.", table: { head: ["Finding", "Severe", "Life-threatening"], rows: [
        ["Talks in", "Words", "Unable to speak"],
        ["Conscious state", "Agitated, distressed", "Drowsy, collapsed"],
        ["Exhaustion", "Visibly breathless, increased work of breathing", "Exhausted"],
        ["Accessory muscles", "Moderate", "Severe, or minimal due to tiring"],
        ["Pulse", "Tachycardia", "May have tachycardia, or pre-arrest bradycardia"],
        ["Resp rate", "May have tachypnoea", "Poor respiratory effort; may be apnoeic"],
        ["Wheeze", "May be quiet from poor air movement (a poor predictor of severity)", "May be quiet from poor air movement"],
        ["SpO2 on presentation", "90 to 94% in air", "Hypoxic, under 90% in air"],
        ["Central cyanosis", "May be present", "Present"],
        ["Posture", "Seated upright, can't lie flat, pursed lips, hyper-inflated chest", "Seated upright, can't lie flat, pursed lips, hyper-inflated chest"]
      ] } } },
      { note: "A quiet chest, a falling respiratory rate or a slowing pulse in a tired asthmatic are signs of a patient getting worse, not better (CTL-049: minimal accessory muscle use due to tiring, poor effort, pre-arrest bradycardia)." }
    ] },

    { title: "Severe asthma", blocks: [
      { box: { title: "Severe asthma (CPG-113-P)", steps: [
        { t: "High-flow oxygen", text: "Sit them upright. Don't lie them flat." },
        { t: "Early clinical support: the EOC Clinician", text: "The guideline says request early clinical support. In Paramedic First Response there is none, so call the EOC Clinician for advice as soon as you've graded it severe. Don't wait to see if the first neb works (regional context, lead instructor)." },
        { t: "Nebulised salbutamol 15 mg and ipratropium 500 microg", text: "Repeat salbutamol as needed. Repeat ipratropium every 20 minutes (total max 3 doses)." },
        { t: "Oral prednisolone 50 mg", text: "If tolerated, and no doses in the past 24 hours. The app adds: if any doubt, give it." },
        { t: "Treat as life-threatening", text: "If there's no improvement, or the patient deteriorates." },
        { t: "Transport", text: "Transport and notify the receiving facility." }
      ] } },
      { note: "15 mg of salbutamol is three 5 mg/2.5 mL nebules (SAAS app, DMO-028). Moderate asthma uses 5 mg: severe is three times that." }
    ] },

    { title: "Life-threatening asthma", blocks: [
      { box: { title: "Life-threatening asthma (CPG-113-P)", tone: "no", steps: [
        { t: "High-flow oxygen, and early clinical support", text: "Out here, the EOC Clinician, if you haven't called already." },
        { t: "Continuous nebulised salbutamol", text: "Keep it running. Refill before the bowl runs dry." },
        { t: "Nebulised ipratropium 500 microg", text: "Repeat every 20 minutes (max 3 doses)." },
        { t: "Consider IM adrenaline 500 microg", text: "Repeat every 5 minutes as needed. The guideline says consider it when severe asthma is deteriorating or not improving." },
        { t: "Consider IV saline", text: "250 mL aliquots up to 20 mL/kg. Stop if there are signs of fluid overload. Consult if more than 20 mL/kg is needed." },
        { t: "Priority transport", text: "And notify the receiving facility." }
      ], check: { q: "She's now drowsy with a quiet chest on continuous salbutamol. Do you need to call anyone before IM adrenaline?", a: "No. IM adrenaline 500 microg is in the paramedic guideline for life-threatening asthma (consider it, repeat every 5 minutes as needed). The consult in CPG-113-P is for saline over 20 mL/kg. You'll already have called the EOC Clinician." } } },
      { box: { title: "If IPPV is needed (CPG-113-P)", tiles: true, steps: [
        { t: "Inline neb", text: "Keep the salbutamol going through the bag circuit: inline nebulisation." },
        { t: "Small breaths", text: "Small tidal volumes. Just enough to see the chest rise." },
        { t: "Slow rate", text: "Slow ventilation rates." },
        { t: "Let it empty", text: "Allow adequate chest deflation before the next breath. Air trapping kills in asthma." }
      ] } },
      { note: "DSY note: over-bagging a tight chest traps air, raises the pressure in the chest and can drop the blood pressure. Watch the chest fall all the way before the next breath." }
    ] },

    { title: "Before the crew, and with them", blocks: [
      { text: "The guideline doesn't change because the crew isn't there yet. What changes is the order you do things in, and how early you call. These are DSY suggestions for the paramedic first on scene, with a volunteer AO or AR crew coming for transport." },
      { box: { title: "Before the crew arrives (DSY)", items: [
        "Grade it from the doorway: words, posture, colour, effort. Severe or worse? Call the EOC Clinician straight away",
        "Oxygen and the first neb go on before anything else. The history can come between breaths",
        "Ask the EOC for the crew's ETA, and tell them it's severe asthma so they come ready to carry, not walk, the patient",
        "Draw up the IM adrenaline early if the patient's tiring, so it's ready if the next look is worse",
        "A family member can hold the torch, fetch the patient's own inhalers and plan, and open the gates"
      ] } },
      { box: { title: "Hand to the AO or AR crew (DSY)", check: { q: "The AO crew walks in. You're bagging with an inline neb. What's the most useful job to give the first AO?", a: "Anything that frees your hands for the airway and the drugs: for example a set of obs every 5 minutes, called out loud, or two-person bagging with you on the mask. Give one clear job to each person, and say it back. (DSY)" }, items: [
        "Obs, called out loud, every 5 minutes while it's life-threatening",
        "Oxygen: a full cylinder for the carry and the trip, and a spare",
        "Nebs: keep the bowl topped up with salbutamol, and say when the next ipratropium is due",
        "The stretcher or carry chair to the patient. Severe asthma doesn't walk to the ambulance",
        "Calls: the EOC, and notifying the receiving facility, once you've said what to say",
        "On the road: one AO drives; the other is your second pair of hands in the back, with you"
      ] } },
      { box: { title: "A long transport (CPG-181-P)", tone: "warn", items: [
        "Obs at least every 15 minutes in the first hour: RR, SpO2, HR, BP, temperature, GCS. More often in the red or purple zones of the RDR chart, and escalate if they trend the wrong way",
        "Don't leave the patient unattended",
        "Keep the time of every dose: the next ipratropium, the next adrenaline, the steroid"
      ] } },
      { note: "Severe or life-threatening asthma will likely need specialist review in a facility with an intensive care unit (CPG-113-P). Where to go, and any retrieval, is agreed with the EOC Clinician. At a small hospital, the staff may want your help with ongoing care and the retrieval arrangements (DSY)." }
    ] },

    { title: "Intensive care paramedic scope (awareness)", blocks: [
      { box: { title: "What the ICP guideline adds (CPG-113-ICP)", tone: "warn", items: [
        "Severe: oral prednisolone 50 mg, or IV hydrocortisone 250 mg (single dose, if no steroids in the past 24 hours)",
        "Severe: IV saline 250 mL aliquots up to 20 mL/kg (paramedics: life-threatening only)",
        "Severe to life-threatening: IV or IO magnesium 10 mmol over at least 20 minutes, single dose. Consult if considering a repeat",
        "Life-threatening: IV or IO adrenaline infusion (consult if more than 50 microg/min). IM adrenaline 10 microg/kg, max 500 microg, also when IV access can't be obtained",
        "If intubated: discuss with a SAAS Medical Practitioner"
      ] } },
      { box: { title: "The rule", tone: "no", items: [
        "These are ICP treatments. A paramedic gives treatment beyond paramedic scope only on consult with the EOC Clinician or a SAAS Medical Officer",
        "Never as stand-alone paramedic practice. Knowing what the ICP can add helps you know what to raise with the EOC Clinician, and hand over well"
      ] } },
      { note: "SAAS app note on IM adrenaline for life-threatening asthma: ICPs prefer a magnesium infusion over adrenaline if appropriate. The CPG-113-ICP export shows no version number." }
    ] },

    { title: "Severe asthma checker", blocks: [
      { tool: {
        title: "Severe asthma checker",
        intro: "Enter what you find. The checker grades the asthma (CTL-049) and lists what the paramedic guideline (CPG-113-P) has you do, with reminders for before the crew arrives.",
        fields: [
          { id: "anaph", type: "yesno", label: "Could this be allergy or anaphylaxis?", hint: "A trigger such as food, a sting or a medicine, with skin signs, swelling or low BP." },
          { id: "talk", type: "choice", label: "Talks in", options: SA_TALK },
          { id: "wob", type: "yesno", label: "Visibly breathless, or increased work of breathing?" },
          { id: "lt", type: "yesno", label: "Drowsy, collapsed, exhausted, cyanosed, or poor respiratory effort?" },
          { id: "spo2", type: "number", label: "SpO2 (%)", optional: true, placeholder: "blank if not known", min: 40 },
          { id: "on", type: "choice", label: "SpO2 measured on", optional: true, options: [{ value: "air", label: "Air" }, { value: "oxygen", label: "Oxygen" }] },
          { id: "worse", type: "yesno", label: "Already on the severe treatment and not improving, or getting worse?" },
          { id: "ippv", type: "yesno", label: "Needs IPPV?", hint: "Apnoeic, or breathing too little to keep them alive." },
          { id: "steroid", type: "yesno", label: "Oral steroid (prednisolone) already taken in the past 24 hours?" },
          { id: "weight", type: "number", label: "Weight (kg)", optional: true, placeholder: "for the saline limit", min: 30, max: 250 },
          { id: "crew", type: "yesno", label: "Is the AO or AR crew on scene yet?" }
        ],
        evaluate: function (v) {
          var why = [], actions = [], alerts = [], s = v.spo2, onO2 = v.on === "oxygen";
          var lt = v.lt || v.ippv || v.talk === "unable" || (s !== null && s < 90);
          var sev = v.talk === "words" || v.wob || (s !== null && s >= 90 && s <= 94);
          var grade = lt ? "life" : sev ? "severe" : v.talk === "phrases" ? "moderate" : "mild";

          if (v.lt) why.push("Drowsy, collapsed, exhausted, cyanosed or poor effort: life-threatening");
          if (v.ippv) why.push("Needs IPPV: life-threatening");
          if (v.talk === "unable") why.push("Unable to speak: life-threatening");
          if (s !== null && s < 90) why.push("SpO2 " + s + "% (under 90%): life-threatening" + (onO2 ? ". Taken on oxygen: in air it would be the same or lower (DSY)" : ""));
          if (v.talk === "words") why.push("Speaking in words only: severe");
          if (v.wob) why.push("Visibly breathless or increased work of breathing: severe");
          if (s !== null && s >= 90 && s <= 94) why.push("SpO2 " + s + "% (90 to 94%): severe" + (onO2 ? ". Taken on oxygen: in air it would be the same or lower (DSY)" : ""));
          if (grade === "moderate") why.push("Talks in phrases, no severe or life-threatening sign: moderate");
          if (grade === "mild") why.push("Talks in sentences, no severe or life-threatening sign: mild");
          if (s !== null && s >= 95 && onO2) why.push("SpO2 " + s + "% on oxygen: the table uses SpO2 in air, so this reading doesn't grade them");
          if (grade === "severe" && v.worse) { grade = "life"; why.push("Severe, and not improving or getting worse on treatment: treat as life-threatening (CPG-113-P)"); }

          if (v.anaph) alerts.push("Could be allergy or anaphylaxis: follow the anaphylaxis guideline (CPG-004-P). In severe asthma with anaphylaxis, early adrenaline is indicated, and request clinical support early (CPG-113-P; out here, call the EOC Clinician)");

          var pred = v.steroid ? "Prednisolone: not this time, a dose was taken in the past 24 hours" : "If tolerated, oral prednisolone 50 mg (no doses in the past 24 hours)";
          if (grade === "mild") actions.push("Follow the patient's asthma plan if appropriate", "MDI and spacer salbutamol up to 12 puffs (1200 microg), repeat prn", "GP referral if appropriate");
          if (grade === "moderate") actions.push("Follow the patient's asthma plan if appropriate",
            "MDI and spacer (preferred): salbutamol 12 puffs, repeat every 20 min or earlier prn (max 3 doses), with ipratropium 8 puffs (168 microg). Or neb salbutamol 5 mg and ipratropium 500 microg",
            pred, "Consider consulting the GP, and transport as required to GP or hospital", "Escalate to the severe pathway if no improvement");
          if (grade === "severe") actions.push("High-flow oxygen", "Early clinical support: none out here, so call the EOC Clinician for advice",
            "Neb salbutamol 15 mg and ipratropium 500 microg. Repeat salbutamol prn; ipratropium every 20 min (total max 3 doses)",
            pred, "Treat as life-threatening if no improvement or the patient deteriorates", "Transport and notify the receiving facility");
          if (grade === "life") {
            actions.push("High-flow oxygen", "Call the EOC Clinician (if not already)", "Continuous nebulised salbutamol");
            if (v.ippv) actions.push("IPPV: inline nebulisation, small tidal volumes, slow rates, allow adequate chest deflation");
            actions.push("Neb ipratropium 500 microg every 20 min (max 3 doses)", "Consider IM adrenaline 500 microg, repeat every 5 min prn");
            var fl = "Consider IV saline 250 mL aliquots up to 20 mL/kg; stop if signs of fluid overload. Consult if more than 20 mL/kg is needed";
            if (v.weight) { var mx = Math.round(v.weight * 20), n = Math.floor(mx / 250), rest = mx - n * 250; fl += ". At " + v.weight + " kg, 20 mL/kg is " + mx + " mL (" + n + " aliquot" + (n === 1 ? "" : "s") + " of 250 mL" + (rest ? " and " + rest + " mL" : "") + ")"; }
            actions.push(fl, "Priority transport and notify the receiving facility");
            if (!v.steroid) actions.push("Steroid: prednisolone is in the severe section only, if tolerated (no doses in the past 24 hrs). IV hydrocortisone is ICP scope");
          }
          if (grade === "severe" || grade === "life") {
            alerts.push("ICP treatments (magnesium, hydrocortisone, an adrenaline infusion) are beyond paramedic scope: only on consult with the EOC Clinician or a SAAS Medical Officer");
            if (!v.crew) actions.push("Before the crew (DSY): ask the EOC for the crew's ETA and tell them it's severe asthma; keep the drugs and the next dose times in front of you");
            else actions.push("Crew on scene (DSY): give each AO or AR one job: obs out loud every 5 min, oxygen and nebs, the stretcher, the calls, the drive");
          }
          var head = { mild: "Mild asthma", moderate: "Moderate asthma", severe: "Severe asthma", life: "Life-threatening asthma" }[grade];
          return { tone: grade === "life" || grade === "severe" ? "bad" : grade === "moderate" ? "warn" : "good", headline: head, why: why, alerts: alerts, actions: actions,
            note: "Doses from CPG-113-P and the SAAS Clinical app. Crew lines are DSY suggestions." };
        },
        disclaimer: "Training aid only. Use the current guidelines, the SAAS Clinical app and the EOC Clinician for real patients.",
        scenariosNote: "Scenarios 1 and 2 are Nadia from the walk-through. All were written for training by DSY from the guideline criteria. Decide before pressing the button.",
        scenarios: [
          { title: "Nadia at the door", text: "31, known asthmatic, alone with her partner. Words only, sitting bolt upright, SpO2 91% in air. No prednisolone today. 65 kg. Crew 15 minutes away.", values: saValues({ talk: "words", wob: true, spo2: 91, on: "air", weight: 65 }) },
          { title: "Nadia, 15 minutes on", text: "After the first 15 mg neb and prednisolone: drowsy, quiet chest, SpO2 87% on the neb. The crew is just pulling up.", values: saValues({ talk: "unable", lt: true, spo2: 87, on: "oxygen", worse: true, steroid: true, weight: 65, crew: true }) },
          { title: "Not getting better", text: "58, asthmatic. Words only, breathless, SpO2 93% on the neb. Two 15 mg nebs and no change. Took prednisolone this morning. 80 kg. Crew not there yet.", values: saValues({ talk: "words", wob: true, spo2: 93, on: "oxygen", worse: true, steroid: true, weight: 80 }) },
          { title: "Tiring out", text: "24, barely breathing after an hour of wheeze: RR 6, GCS 8, SpO2 82% on oxygen. 70 kg. Crew on scene.", values: saValues({ talk: "unable", lt: true, ippv: true, spo2: 82, on: "oxygen", weight: 70, crew: true }) },
          { title: "Prawns at the pub", text: "40, asthmatic, wheezy and covered in hives after a seafood dinner. Phrases, SpO2 94% in air.", values: saValues({ anaph: true, talk: "phrases", wob: true, spo2: 94, on: "air" }) },
          { title: "Cold change", text: "45, asthmatic, a bit tight. Talking in sentences, SpO2 96% in air.", values: saValues({ talk: "sentences", spo2: 96, on: "air" }) }
        ]
      } }
    ] },

    { title: "Doses", collapsed: true, blocks: [
      { table: { title: "Adult doses: paramedic (CPG-113-P and the SAAS Clinical app)", table: { head: ["Medicine", "Severe and life-threatening asthma", "Source"], rows: [
        ["Oxygen", "High flow", "CPG-113-P"],
        ["Salbutamol neb (5 mg/2.5 mL)", "Severe: 15 mg, repeat prn. Life-threatening: continuous. If IPPV, inline", "CPG-113-P; app DMO-028"],
        ["Ipratropium neb (500 microg/1 mL)", "500 microg, repeat every 20 min, max 3 doses", "CPG-113-P; app DMO-016"],
        ["Prednisolone (25 mg tablets)", "50 mg oral, single dose, if tolerated and none in the past 24 hrs. If in doubt, give it", "CPG-113-P; app DMO-027"],
        ["Adrenaline IM (1 mg/1 mL)", "Life-threatening: consider 500 microg, repeat every 5 min prn. The app writes it as 10 microg/kg, single max 500 microg (the same dose from 50 kg up)", "CPG-113-P; app DMO-002"],
        ["Saline 0.9%", "Life-threatening: consider 250 mL aliquots up to 20 mL/kg, stop if fluid overload. Consult if more than 20 mL/kg. The app writes it as 10 mL/kg aliquots (max 250 mL), IV/IO; the PDF says IV", "CPG-113-P; app DMO-029"]
      ] } } },
      { table: { title: "ICP only: awareness (CPG-113-ICP and the SAAS Clinical app)", text: "Beyond paramedic scope: only on consult with the EOC Clinician or a SAAS Medical Officer.", table: { head: ["Medicine", "ICP dose", "Source"], rows: [
        ["Hydrocortisone", "250 mg IV/IO (or IM), single dose, if no steroids in the past 24 hrs", "CPG-113-ICP; app DMO-015"],
        ["Magnesium sulphate", "10 mmol over 20 min, single dose. Repeat: consult", "CPG-113-ICP; app DMO-020"],
        ["Adrenaline infusion", "From 5 microg/min by driver; consult if over 50 microg/min", "CPG-113-ICP; app DMO-002"]
      ] } } },
      { links: [
        { label: "SAAS Clinical app", href: "https://clinical.saambulance.sa.gov.au" }
      ] }
    ] },

    { title: "Knowledge check", blocks: [{ quiz: { questions: [
      { q: "How many severe signs does a patient need to be graded severe?", options: ["Any one", "At least two", "All of them"], answer: 0,
        why: "CTL-049: for severe or life-threatening asthma, patients only need to show any one of the signs." },
      { q: "Which single finding makes asthma life-threatening?", options: ["SpO2 92% in air", "Speaking in words only", "Drowsy"], answer: 2,
        why: "CTL-049: drowsy, collapsed, exhausted, cyanosed, poor respiratory effort or SpO2 under 90% each make it life-threatening. Words only and SpO2 90 to 94% are severe." },
      { q: "A loud wheeze that goes quiet in a tiring patient means:", options: ["The nebs are working", "Poor air movement: a warning sign", "Nothing on its own"], answer: 1,
        why: "CTL-049: with poor air movement the wheeze may be low volume. Wheeze is a poor predictor of severity." },
      { q: "Severe asthma: what's the nebulised salbutamol dose?", options: ["5 mg", "10 mg", "15 mg"], answer: 2,
        why: "CPG-113-P: severe asthma, nebulised salbutamol 15 mg and ipratropium 500 microg, repeat salbutamol prn. 5 mg is the moderate dose." },
      { q: "How often can nebulised ipratropium be repeated, and how many doses in total?", options: ["Every 5 min, no limit", "Every 20 min, max 3 doses", "Once only"], answer: 1,
        why: "CPG-113-P: repeat ipratropium every 20 minutes (total max 3 doses)." },
      { q: "The guideline asks for early clinical support in severe asthma. Out here, there isn't any. When do you call the EOC Clinician?", options: ["Early, as soon as it's graded severe", "After the third neb", "Only if they arrest"], answer: 0,
        why: "CPG-113-P: severe and life-threatening asthma both start with high-flow oxygen and request early clinical support. In Paramedic First Response there is none, so the EOC Clinician is the early call (regional context, lead instructor)." },
      { q: "Prednisolone 50 mg is given when:", options: ["Always, straight away", "If tolerated and no doses in the past 24 hrs", "Only on consult"], answer: 1,
        why: "CPG-113-P: if tolerated, oral prednisolone 50 mg, if no doses in the past 24 hrs. The app adds: if any doubt, give it." },
      { q: "Severe asthma not improving after the nebs. What next?", options: ["Repeat the same and wait", "Treat as life-threatening", "Stop and transport"], answer: 1,
        why: "CPG-113-P: treat as life-threatening if no improvement or the patient deteriorates." },
      { q: "Life-threatening asthma: the IM adrenaline dose for an adult is:", options: ["150 microg once", "500 microg, repeat every 5 min prn", "1 mg every 20 min"], answer: 1,
        why: "CPG-113-P: consider IM adrenaline 500 microg, repeat every 5 mins prn." },
      { q: "A 60 kg patient has had 1000 mL of saline. Can you give another 250 mL without calling?", options: ["Yes", "No: 20 mL/kg is 1200 mL, so consult before going past it", "No saline in asthma"], answer: 1,
        why: "CPG-113-P: IV saline 250 mL aliquots up to 20 mL/kg (1200 mL at 60 kg). Consult if requiring more than 20 mL/kg. Stop if signs of fluid overload." },
      { q: "Bagging a patient with life-threatening asthma, you use:", options: ["Fast rates to blow off CO2", "Small tidal volumes, slow rates, and let the chest deflate", "Big breaths to open the airways"], answer: 1,
        why: "CPG-113-P: if IPPV is required, use inline nebulisation, small tidal volumes and slow ventilation rates, allowing adequate chest deflation." },
      { q: "Magnesium for severe asthma is:", options: ["Paramedic scope", "ICP scope: for a paramedic, only on consult with the EOC Clinician or a SAAS Medical Officer", "Not used in asthma"], answer: 1,
        why: "IV/IO magnesium 10 mmol over 20 min is in CPG-113-ICP, not CPG-113-P. The app lists it for ICPs only." },
      { q: "The AO crew arrives. Which is the best first job for them? (DSY)", options: ["Start their own assessment from the beginning", "One clear task each: obs out loud, oxygen and nebs, the stretcher", "Wait outside until you're ready to move"], answer: 1,
        why: "A DSY suggestion: give each crew member one clear job and have them say it back, so your hands stay free for the airway and the drugs." }
    ] } }] },

    { title: "Practical: the first 15 minutes", optional: true, collapsed: true, chip: "Optional", blocks: [
      { text: "Optional. Do this in pairs at the station, in your own time: one plays the patient and the partner, one is the paramedic. A timer runs for 15 minutes before the \"crew\" walks in." },
      { box: { title: "What you need", items: ["Neb kit and mask, training salbutamol and ipratropium nebules (or labelled water)", "Oxygen cylinder and flow meter", "BVM with an inline neb set-up, if you have one", "IM injection pad and training adrenaline", "A notepad for dose times"] } },
      { steps: [
        { t: "The door", text: "The patient speaks in words and sits bolt upright. Grade it out loud, and say who you're calling." },
        { t: "First five minutes", text: "Oxygen and the 15 mg neb running. Call the EOC Clinician. Ask the crew's ETA." },
        { t: "Getting worse", text: "At 10 minutes the patient goes quiet and drowsy. Continuous salbutamol, adrenaline drawn up and given, IV and saline plan with the 20 mL/kg number for their weight." },
        { t: "The crew arrives", text: "Hand over in under 30 seconds and give each AO one job. Then hand over to the \"ED\" with every dose and time." }
      ] },
      { box: { title: "What good looks like", items: ["Severe called from the door, the EOC Clinician called in the first minutes", "15 mg, not 5 mg", "Ipratropium times and adrenaline times written down", "Adrenaline without waiting for a consult; consult before saline goes past 20 mL/kg", "One job per crew member, said back", "Magnesium and hydrocortisone named as ICP scope, on consult only"] } },
      { note: "Suggested activity written for training by DSY. Check it with your lead instructor." }
    ] },

    { title: "Further learning", optional: true, collapsed: true, chip: "Optional", blocks: [
      { text: "Walk-through: Nadia, 31, severe asthma on a farm south of Cowell, with you as the paramedic, first on scene until the AO crew arrives." },
      { links: [{ label: "Walk-through: Nadia, 31", href: "/modules/severe-asthma-p/" }] },
      { text: "The Resus Room is a UK emergency medicine podcast. Its \"Asthma; Roadside to Resus\" episodes (August 2017, part 1 about 30 minutes, part 2 about 24 minutes) follow acute asthma from the roadside to the resus room. Optional listening. They reflect UK practice: where they differ from the SAAS guidelines, follow SAAS." },
      { links: [
        { label: "Asthma; Roadside to Resus part 1", href: "https://theresusroom.libsyn.com/asthma-roadside-to-resus" },
        { label: "Asthma; Roadside to Resus part 2", href: "https://theresusroom.libsyn.com/asthma-roadside-to-resus-part-2" }
      ] }
    ] }
  ]
};
