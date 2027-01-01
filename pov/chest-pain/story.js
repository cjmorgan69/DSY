/* Chest pain, point of view (Graham, 62). Trial, 29 Dec 2026. AO crews only.
   Follows the walk-through /modules/chest-pain/ step by step: the questions, answers and reasons are read from its
   content.js, so a correction there also corrects this page. Written for this page (DSY, for the lead instructor to review):
   the crew's and Graham's spoken lines, the crew-role sort, the EOC call and ISBAR tasks, how to take the aspirin,
   and moving Graham. */
(function () {
  "use strict";
  var P = window.POV, E, S = {};
  var V1 = { hr: 92, bp: "138/86", sp: 94, rr: 20, pn: "8/10", at: "2135" }, V2 = { hr: 88, bp: "118/74", sp: 96, rr: 18, pn: "6/10", at: "2142" }, V3 = { hr: 84, bp: "122/76", sp: 97, rr: 16, pn: "5/10", at: "2208" };
  var pulse = function (off) { return function (t) { var p = (t * 1.5 + off) % 1; return p < .5 ? Math.pow(Math.sin(p * 2 * Math.PI * 2) * .5 + .5, 2) * .95 : 0; }; };
  S.cab = { file: "cab", point: "cab", pano: "cab.webp", alpha: true, occ: true, road: true, people: [{ who: "partner", look: null }], screens: ["mdt"], sound: "road", shadow: false };
  S.drive = { file: "drive", point: "drive", pano: "drive.jpg", people: ["wife"], glow: [{ pano: "beacon_red.jpg", level: pulse(0) }, { pano: "beacon_blue.jpg", level: pulse(.5) }], sound: "night", env: 1.9 };
  S.door = { file: "lounge", point: "door", pano: "door.jpg", occ: true, tv: true, people: ["graham", "wife"], sound: "room" };
  S.chair = { file: "lounge", point: "chair", pano: "chair.jpg", occ: true, people: ["graham", "wife", "partner"], screens: ["screen"], sound: "room" };
  S.amb = { file: "amb", point: "amb", pano: "amb.jpg", occ: true, people: ["graham"], screens: ["screen"], sound: "road", env: .5 };
  S.ed = { file: "ed", point: "ed", pano: "ed.jpg", occ: true, people: ["graham", "nurse", "partner"], screens: ["screen"], sound: "ward", env: .48 };

  function mdt(x, w, h, t) {
    x.fillStyle = "#0a1420"; x.fillRect(0, 0, w, h); x.fillStyle = "#b3261e"; x.fillRect(0, 0, w, h * .15); x.fillStyle = "#fff"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = "700 " + h * .082 + "px system-ui"; x.fillText("PRIORITY 2", w * .03, h * .078); x.textAlign = "right"; x.fillText("2115", w * .97, h * .078); x.textAlign = "left";
    x.fillStyle = "#fff"; x.font = "700 " + h * .094 + "px system-ui"; x.fillText("Chest pain, cardiac history", w * .03, h * .25); x.font = "500 " + h * .067 + "px system-ui"; x.fillStyle = "#c6d6e2";
    ["62 M, chest pain for 30 minutes", "Known angina, has own GTN", "Not resolving with own GTN", "Wife on scene. Gate open, lights on"].forEach(function (s, i) { x.fillText(s, w * .03, h * (.38 + i * .105)); });
    x.fillStyle = "#12324a"; x.fillRect(w * .03, h * .82, w * .45, h * .13); x.fillStyle = "#1f5b43"; x.fillRect(w * .52, h * .82, w * .45, h * .13); x.fillStyle = "#fff"; x.font = "700 " + h * .066 + "px system-ui"; x.textAlign = "center"; x.fillText("Map", w * .255, h * .887); x.fillText("Responding", w * .745, h * .887);
  }
  function footy(x, w, h, t) {
    var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2d6b2f"); g.addColorStop(1, "#4c9a45"); x.fillStyle = g; x.fillRect(0, 0, w, h); var pan = Math.sin(t * .21) * 70;
    x.fillStyle = "rgba(255,255,255,.06)"; for (var i = -2; i < 9; i++) x.fillRect(i * 90 + pan, 0, 45, h); x.fillStyle = "#1b2430"; x.fillRect(0, 0, w, h * .16); x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 3; x.beginPath(); x.ellipse(w * .7 + pan, h * .75, 150, 55, 0, 0, 7); x.stroke();
    for (i = 0; i < 13; i++) { var a = i * 2.4, px = w * .5 + pan + Math.cos(a + t * .3 * (i % 3 - 1)) * (60 + i * 15), py = h * .55 + Math.sin(a * 1.7 + t * .4) * h * .24, s = 5 + py / h * 7; x.fillStyle = i % 2 ? "#f3e33a" : "#8c1d2f"; x.fillRect(px, py - s * 2.1, s, s * 1.2); x.fillStyle = i % 2 ? "#23304a" : "#eee"; x.fillRect(px, py - s, s, s * .9); }
    x.fillStyle = "rgba(8,14,22,.88)"; x.fillRect(16, 14, 168, 30); x.fillStyle = "#fff"; x.font = "700 17px system-ui"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Q4  9.8   8.11", 28, 30);
  }
  var ppl = function (n) { return E.on[n]; };
  /* Graham as he is now: pain on his face, breathing rate, what is attached */
  /* sweaty and pale while the pain is bad, easing as it settles */
  function ill(g, pain) { g.want.pain = pain; g.want.sweat = Math.min(1, pain * 1.2); g.want.pale = Math.min(1, .3 + pain * .8); }
  function graham(pain) { var g = ppl("graham"); ill(g, pain); g.U.sweat.value = g.want.sweat; g.U.pale.value = g.want.pale; g.rr = P.obs ? P.obs.rr : 20; g.show("cannula", !!P.notes.o2); g.show("cuff", !!P.notes.cuff); g.show("clip", !!P.notes.clip); return g; }
  function face(who, fov) { var p = ppl(who), h = p.at("head", [0, .02, 0]); E.focus(h, fov || 44); for (var k in E.on) if (k !== who && E.on[k].target !== null) E.on[k].lookAt(k === "wife" || k === "partner" ? h : "you"); p.lookAt("you"); if (E.def === S.cab) setTimeout(function () { p.lookAt(null); }, 1700); /* a glance, then eyes on the road */ }
  function wide() { E.relax(); }
  function place(k, t, s) { return P.go(S[k], t, s).then(function () { if (E.screens.screen) E.screens.screen.draw = P.monitor; if (E.screens.mdt) E.screens.mdt.draw = mdt; if (E.screens.tv) E.screens.tv.draw = footy; }); }
  /* get the next place ready while the player reads */
  function next(k) { E.preload(S[k]).catch(function () {}); }

  /* ======================== 1. The drive ======================== */
  async function drive() {
    P.clock("2115", "En route"); await place("cab", "Winter, 2115", "Dark and cold. The pager goes off."); next("drive"); next("door"); P.sfx("page"); await P.wait(500);
    await P.find("You are the Clinician tonight. Look around by dragging. The job has come through on the MDT.", [{ id: "mdt", at: E.screens.mdt.at, label: "Read the job" }]);
    E.focus(E.screens.mdt.at, 26); await P.tell("The job", "", { list: P.box("Dispatch and en route", "MDT display"), next: "Got it" });
    face("partner", 50); await P.say("partner", "Known angina, and his own spray isn't touching it. I don't love that.");
    await P.ask(P.decision("Dispatch and en route"));
    await P.sort("Who carries what to the door?", [{ t: "Corpuls3, on, with defib pads ready", a: 1 }, { t: "Red Kit, with aspirin and GTN", a: 0 }, { t: "Ambulance Response Bag", a: 0 }, { t: "Oxygen", a: 0 }], ["Me", "Partner"], { by: "partner", why: "Driver: Corpuls3 powered on with defib pads ready. Clinician: Red Kit, Response Bag and oxygen. Allocating kit en route saves time at the door." });
    await P.say("partner", "And if he arrests on us? Pads are within reach the whole time. I'll be on the monitor, you're with him. Two minutes out."); wide();
  }
  /* ======================== 2. Arrival ======================== */
  async function arrive() {
    P.clock("2132", "Rural farmhouse"); await place("drive", "2132", "The gate is open and the lights are on."); next("chair"); var w = ppl("wife"); w.want.frown = .9;
    var hd = w.at("head"); await P.find("Someone is waving from the front door.", [{ id: "w", at: w.at("head", [.45, .1, 0]), label: "Go to the door" }]);
    E.focus(hd, 34); w.pose("clasp"); await P.say("wife", "Thank God. He's in the lounge. He's had his spray and it's done nothing. Please, come through."); E.step(hd, 1500);
    await place("door", "", ""); var g = graham(.55); ppl("wife").want.frown = .8; g.lookAt("you");
    var m = E.meta, spray = PovEngine.b2t(m.spray);
    await P.explore("Take a few seconds in the doorway. Tap what catches your eye.", [
      { id: "g", at: g.at("head", [0, .27, 0]), label: "Graham", text: "Conscious and sitting upright. Pale and still, one hand pressed flat on his sternum. High concern for cardiac ischaemia.", fov: 26 },
      { id: "s", at: spray, label: "On the armrest", text: "A GTN spray. He has been treating himself, and it has not worked.", fov: 22 },
      { id: "w", at: ppl("wife").at("head", [0, .27, 0]), label: "His wife", text: "Anxious, and a useful historian. Give her a job and some reassurance.", fov: 28 },
      { id: "r", at: E.screens.tv.at, label: "The room", text: "A lounge room with good lighting. No hazards. The footy is still on.", fov: 40 }], "I've seen enough", 2);
    await P.ask(P.decision("On arrival")); await P.find("Go to him.", [{ id: "go", at: g.at("spine_03"), label: "Go to Graham" }]); E.step(g.at("spine_03"), 1500);
  }
  /* ======================== 3. History, monitoring, oxygen ======================== */
  var PDE = { id: "pde", q: "Ask about PDE-5 inhibitors", full: "Graham, I need to ask: do you take anything for erectile dysfunction, like Viagra or Cialis? It affects what we can give you.", a: [["graham", "No, I don't take any of those."], ["wife", "No, he doesn't."]] };
  var ALG = { id: "alg", q: "Any allergies?", full: "Are you allergic to anything, Graham? Aspirin, or any other medication?", a: [["graham", "None that I know of."]] };
  var lookers = function (a) { return a.map(function (x) { return x; }); };
  async function contact() {
    P.clock("2133", "With Graham"); await place("chair", "", ""); next("amb"); var g = graham(.8), w = ppl("wife"), k = ppl("partner"); w.want.frown = .8; g.lookAt("you"); w.lookAt(g.at("head")); k.lookAt(g.at("head"));
    P.preloadHands = E.loadHands().catch(function () {});
    face("graham", 40); await P.say("graham", "I've got this heavy pressure right across my chest. It's going down my left arm. Started about 45 minutes ago while I was watching the footy.");
    await P.say("partner", "I'll set up the monitor. You keep talking to him."); 
    var qs = [
      { id: "pain", q: "What does the pain feel like?", a: [["graham", "Heavy. Like a weight sitting on me. I wasn't doing anything, it just came on."]] },
      { id: "rad", q: "Does it go anywhere?", a: [["graham", "Down the left arm, and a little bit into my jaw."]] },
      { id: "usual", q: "Is it like your usual angina?", a: [["graham", "Worse than my usual angina. Normally my spray fixes it. Not tonight."]] },
      { id: "gtn", q: "What have you taken for it, and when?", a: [["graham", "Two sprays, over about half an hour. A little relief, then it came straight back."]] },
      { id: "sym", q: "Do you feel unwell in any other way?", a: [["graham", "Sick in the stomach, but I haven't thrown up. Sweaty. Bit short of breath."]] },
      { id: "hx", q: "What's your medical history?", a: [["graham", "Angina, four years now. High blood pressure and cholesterol."]] },
      { id: "meds", q: "What medications do you take?", a: [["wife", "He has his spray, aspirin 100 every day, atorvastatin, metoprolol and perindopril."]] },
      ALG, PDE, { id: "meal", q: "When did you last eat?", a: [["wife", "Dinner, about half past six."]] }];
    qs.forEach(function (q) { q.on = function (i) { face(q.a[i - 1][0], q.a[i - 1][0] === "graham" ? 40 : 46); }; });
    P.notes.asked = await P.interview("Take Graham's history", qs, "That's enough history");
    /* monitoring */
    wide(); P.clock("2135", "With Graham"); await P.say("partner", "Monitor's on. Can you get him connected while I do a manual pulse and resps?");
    var parts = [{ id: "ecg", at: function () { return g.at("spine_03", [-.09, .16, .13]); }, label: "ECG dots", flip: true }, { id: "clip", at: function () { return g.at("index_03_l"); }, label: "SpO2 clip" }, { id: "cuff", at: function () { return g.at("upperarm_l").lerp(g.at("lowerarm_l"), .6); }, label: "BP cuff" }];
    E.focus(g.at("spine_03", [.05, .05, 0]), 46); await new Promise(function (ok) { var n = 0; P.find("Connect the monitor to Graham: three things to attach.", []); parts.forEach(function (p) { var s = E.spot(p.id, p.at(), p.label, function () { P.sfx("yes"); P.notes[p.id] = 1; g.show("cuff", !!P.notes.cuff); g.show("clip", !!P.notes.clip); E.clearSpots(p.id); if (++n === 3) ok(); }, { follow: p.at, flip: p.flip }); }); });
    P.beeps = true; P.vitals(V1, true); g.rr = 20; E.focus(E.screens.screen.at, 30); await P.wait(1200);
    await P.tell("First observations, 2135", "", { table: [["Pulse", "92, regular"], ["BP", "138/86"], ["SpO2", "94% on air"], ["Respirations", "20"], ["Temp and BGL", "36.4 and 7.2"], ["GCS", "15"], ["Pain", "8 out of 10"], ["ECG", "Sinus rhythm"]], next: "Next" });
    face("graham", 42); await P.ask(P.decision("Patient contact and primary survey")); P.notes.o2 = 1; g.show("cannula", true); E.focus(g.at("head", [0, .02, 0]), 30);
    P.vitals(Object.assign({}, V1, { sp: 95 }), true); await P.wait(900); P.vitals(Object.assign({}, V1, { sp: 96 }), true); await P.say("graham", "Righto. That's easier.", { sub: "Nasal cannula on, and his SpO2 is above 94%." });
  }
  /* ======================== 4. Aspirin and GTN ======================== */
  async function missing(q, why) { if (P.notes.asked[q.id]) return; P.missed = (P.missed || []).concat(q.q); face("partner", 46); await P.say("partner", why); for (var i = 0; i < q.a.length; i++) { face(q.a[i][0], 42); await P.say(q.a[i][0], q.a[i][1], { sub: i ? "" : "You: “" + q.full + "”" }); } P.notes.asked[q.id] = 1; }
  async function treat() {
    var g = ppl("graham"); wide(); await P.tell("Working diagnosis", "Suspected cardiac ischaemia: central pressure into the arm and jaw, nausea and sweating, worse than his usual angina and not settled by his own GTN. You are working under Chest Pain - AO, CPP-007-AO.", { next: "Open the Red Kit" });
    await missing(ALG, "Before we give him anything, did we ask about allergies?");
    P.clock("2136", "With Graham"); await P.ticks("Aspirin 300 mg: check it with your partner", [["Right medication", "Aspirin"], ["Integrity", "Packet intact"], ["Expiry", "In date"], ["Dose", "300 mg, oral"], ["Allergies", "Nil known"]], { sub: "Say each check aloud and tap it off.", go: "Give the aspirin" });
    face("graham", 42); await P.preloadHands; E.hand("offer");
    await P.ask({ q: "What do you ask him to do with it?", options: ["Chew it, then swallow", "Swallow it whole with water", "Hold it under his tongue"], answer: 0, why: "SAAS aspirin is chewed before it is swallowed (CPPRO-009). His daily low-dose aspirin does not change the dose. Record the dose, route and time." });
    E.hand(null); g.talk(2.2); await P.say("graham", "Tastes awful. All right, it's down.", { sub: "Aspirin 300 mg oral, 2136." });
    face("partner", 46); await P.ask(P.decision("Working diagnosis and the protocol", "Graham has used two sprays"), { by: "partner" });
    await missing(PDE, "Hang on. We haven't asked about PDE-5 inhibitors. We can't give GTN until we have.");
    P.clock("2138", "With Graham"); E.focus(E.screens.screen.at, 34);
    await P.sort("Say the GTN limits aloud. Is Graham inside each one?", [{ t: "Systolic BP: 138", a: 0 }, { t: "Pulse rate: 92", a: 0 }, { t: "PDE-5 inhibitors: none", a: 0 }], ["Inside", "Outside"], { why: "His GTN is prescribed, so: systolic 100 or more, pulse 60 to 120, and no PDE-5 inhibitor within 24 hours (sildenafil, vardenafil, avanafil) or 48 hours (tadalafil). All must apply, before every dose (CPP-007-AO)." });
    face("partner", 46); await P.ask(P.decision("Working diagnosis and the protocol", "sildenafil"), { by: "partner", lead: "“All good. Quick what-if while you get it out: say his answer had been different.”" });
    face("graham", 40); E.hand("spray"); await P.tell("GTN, first crew dose", "Medication checks with your partner, then ask him to lift the tip of his tongue. Spray underneath without the nozzle touching his mouth.", { src: "CPPRO-008 and 009. A 300 microg tablet or the 400 microg spray are both acceptable (DSY lead instructor).", next: "Give the GTN" });
    g.m.jaw = .5; g.talk(1); P.sfx("tap"); await P.wait(700); E.hand(null); await P.tell("Given at 2138", "Vital signs every 3 to 5 minutes from here. GTN may have a profound effect on blood pressure, so watch him closely.", { next: "Watch him" });
    face("partner", 46); await P.ask(P.decision("Treatment phase"), { by: "partner", lead: "“So, what if his pressure drops on us?”" });
  }
  /* ======================== 5. Reassess and call ======================== */
  async function reassess() {
    P.clock("2142", "With Graham"); var g = ppl("graham"); E.focus(E.screens.screen.at, 32); P.vitals(V2); g.rr = 18; ill(g, .5);
    await P.tell("Four minutes after the GTN", "", { table: [["Pulse", "92, now 88"], ["BP", "138/86, now 118/74"], ["SpO2", "96% on nasal cannula"], ["Respirations", "20, now 18"], ["Pain", "8, now 6"], ["ECG", "Sinus rhythm"]] });
    face("graham", 40); await P.say("graham", "It's better, but still there. Bit of a headache now.", { sub: "Headache is an expected effect of GTN." });
    await P.ask(P.decision("Reassessment and escalation")); P.clock("2144", "Calling the EOC Clinician"); P.sfx("radio"); wide();
    await P.pickAll("The EOC Clinician picks up. What do you tell them?", [{ t: "Who you are, and that you're an AO crew", yes: 1 }, { t: "62-year-old man, 45 minutes of central chest pressure into the left arm and jaw", yes: 1 }, { t: "What he had for dinner" }, { t: "His own two GTN sprays before you arrived", yes: 1 }, { t: "Aspirin 300 mg at 2136 and one GTN dose at 2138", yes: 1 }, { t: "Pain 8 down to 6, not resolved, with the current obs", yes: 1 }, { t: "No PDE-5 inhibitors", yes: 1 }, { t: "The footy score" }, { t: "20 minutes from Cleve Hospital. Requesting a plan", yes: 1 }], { sub: "Tap everything that belongs in the call.", go: "Make the call", why: "Who you are, the patient, what you found, what you've given (his own sprays and your dose, with times), the current obs, and what you need." });
    await P.say("eoc", "Thanks. His two sprays and your dose make three doses, so no further GTN. Transport now and notify the hospital. Call me back if his BP or pulse fall outside the limits, or the pain changes.", { sub: "They agree that transport is faster than waiting for the paramedic crew, who are 55 minutes away. Repeat the advice back." });
    face("partner", 46); await P.ask({ q: "How are we getting him out to the ambulance?", options: ["Green carry chair: he only stands and pivots", "Walk him out slowly, one of us each side", "Leave him in the recliner and wait for the paramedic crew"], answer: 0, why: "Walking increases the heart's workload, so avoid exertion. Carry chair from the recliner, stand and pivot only, then onto the stretcher. Monitor and oxygen stay on, defib pads within reach." }, { by: "partner" });
    await P.say("partner", "Chair's here. I've got the cables, you guide him. Nice and slow.");
  }
  /* ======================== 6. Transport and handover ======================== */
  async function transport() {
    P.clock("En route", "To Cleve Hospital"); await place("amb", "Loaded", "Carry chair, stretcher, blanket on. Your partner is driving. Cleve Hospital is 20 minutes."); next("ed"); var g = graham(.4); g.lookAt("you"); g.rr = 18;
    face("graham", 48); await P.say("graham", "Is it a heart attack?", { sub: "You: “It could be your heart, so we're treating it that way. The hospital knows you're coming, and I'm staying right here with you.”" }); wide();
    await P.find("Vital signs every 3 to 5 minutes. Check the monitor.", [{ id: "m", at: E.screens.screen.at, label: "Check the monitor" }]); E.focus(E.screens.screen.at, 32); P.sfx("cuff");
    await P.tell("Steady so far", "You are watching for more pain, a rhythm change, BP or pulse outside the limits, or a change in conscious state. If any occur, consult the EOC Clinician.", { next: "Keep watching" });
    face("graham", 46); await P.ask(P.decision("Extrication and transport"), { lead: "What if it gets worse on the way?" });
    P.clock("2208", "Two minutes out"); P.vitals(V3); g.rr = 16; ill(g, .28); await P.say("graham", "Five out of ten, I reckon. It's easing.", { sub: "Pulse 84, BP 122/76, SpO2 97% on nasal cannula, still in sinus rhythm." });
  }
  async function handover() {
    P.clock("2210", "Cleve Hospital ED"); await place("ed", "2210", "Cleve Hospital"); var g = graham(.25), n = ppl("nurse"), k = ppl("partner"); n.lookAt("you"); k.lookAt(g.at("head")); g.rr = 16;
    face("nurse", 46); await P.say("nurse", "Hi, who have you brought us?"); await P.ask(P.decision("Handover"));
    var rows = P.blocks("Handover").filter(function (b) { return b.table && b.table.title === "ISBAR"; })[0].table.table.rows, name = { I: "Introduction", S: "Situation", B: "Background", A: "Assessment", R: "What you've given, and the plan so far" };
    wide(); n.lookAt("you"); await P.order("Give your handover", rows.map(function (r) { return { k: r[0], name: name[r[0]], t: r[1].replace(/^"|"$/g, "").replace("[name]", "your crew's Clinician").replace("[station]", "your station") }; }), { why: "Every medication with its dose and time, the total GTN count, and the trend rather than only the latest numbers. A good handover takes 60 to 90 seconds." });
    face("nurse", 46); n.want.smile = .7; await P.say("nurse", "Got it. Three GTN in total, the last at 2138. We'll take him from here. Thanks, team.", { next: "Finish" });
  }
  /* ======================== Debrief ======================== */
  function debrief() {
    P.beeps = false; P.clear(); E.clearSpots(); document.querySelector("#obs").hidden = true; document.querySelector("#hud").hidden = true; var el = P.el, R = P.results, good = R.filter(function (r) { return r.ok; }).length, s = document.querySelector("#sheet"), d = el("div", "in"); s.textContent = ""; s.className = "solid"; s.hidden = false;
    var sc = el("div", "score"); sc.appendChild(el("b", "", good + "/" + R.length)); sc.appendChild(el("span", "", "right first time")); [el("h1", "", "Debrief"), sc].forEach(function (x) { d.appendChild(x); });
    if (P.missed) d.appendChild(el("p", "lead", "Your partner had to prompt you: " + P.missed.map(function (x) { return x === ALG.q ? "allergies before the aspirin" : "PDE-5 inhibitors before the GTN"; }).join(", and ") + ". Ask these before you open the kit."));
    var miss = R.filter(function (r) { return !r.ok; }); d.appendChild(el("h2", "", miss.length ? "Your decisions" : "Your decisions: a clean run")); var v = el("div", "rev"); R.forEach(function (r) { var q = el("details"), m = el("summary"), i = el("span", "m" + (r.ok ? "" : " n"), r.ok ? "✓" : "✕"); m.appendChild(i); m.appendChild(el("span", "", r.q)); q.appendChild(m); if (!r.ok) q.appendChild(el("p", "", "You chose: " + r.pick)); q.appendChild(el("p", "", "Answer: " + r.right)); q.appendChild(el("p", "", r.why)); v.appendChild(q); }); d.appendChild(v);
    d.appendChild(el("h2", "", "Take-home messages")); d.appendChild(P.list(P.box("Debrief", "Take-home messages"))); d.appendChild(el("h2", "", "Think it over")); d.appendChild(P.list(P.box("Debrief", "Reflective questions")));
    var again = P.btn("Play again"); again.addEventListener("click", function () { location.reload(); }); d.appendChild(again); [["Full walk-through scenario", "/modules/chest-pain/?mode=student"], ["Chest pain microlearning", "/microlearning/chest-pain/"]].forEach(function (l) { var a = el("a", "go alt", l[0]); a.href = (P.o.site || "") + l[1]; d.appendChild(a); });
    d.appendChild(el("p", "src", "Protocol: " + MODULE.protocol.code + " " + MODULE.protocol.name + " " + MODULE.protocol.version + ". " + MODULE.footerNotes[0])); s.appendChild(d); s.scrollTop = 0; d.firstChild.tabIndex = -1; d.firstChild.focus();
  }

  var PARTS = { drive: drive, arrive: arrive, contact: contact, treat: treat, reassess: reassess, transport: transport, handover: handover };
  window.startStory = async function (o) {
    E = P.boot(o); var b = document.querySelector("#start"), bar = document.querySelector("#load i"), n = 0; S.cab.people[0].look = null;
    [E.preload(S.cab)].forEach(function (p) { p.then(function () { bar.style.width = "100%"; }).catch(function () {}); }); bar.style.width = "35%";
    await E.go(S.cab).then(function () { E.screens.mdt.draw = mdt; document.querySelector("#fade").classList.add("clear"); }).catch(function () { document.querySelector("#loadmsg").textContent = "The first scene did not load. Check your signal and reload the page."; }); document.querySelector("#load").hidden = true; b.disabled = false; b.textContent = "Start the shift";
    await P.tapped(b); document.querySelector("#sheet").hidden = true; document.querySelector("#hud").hidden = false; document.querySelector("#panel").hidden = false;
    var names = Object.keys(PARTS), from = Math.max(0, names.indexOf((/[?&]from=(\w+)/.exec(location.search) || [])[1]));
    if (from) { P.notes = from > 2 ? { asked: { alg: 1, pde: 1 }, o2: 1, cuff: 1, clip: 1 } : {}; if (from > 2) { P.vitals(from > 4 ? V2 : Object.assign({}, V1, { sp: 96 }), true); P.beeps = true; P.preloadHands = E.loadHands(); } if (from === 3 || from === 4) { await place("chair", "", ""); graham(.7); } }
    for (var i = from; i < names.length; i++) await PARTS[names[i]](); await P.fade("Handover complete"); debrief(); await P.reveal();
  };
})();
