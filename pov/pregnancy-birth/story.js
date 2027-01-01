/* Pregnancy and birth, point of view (Emma, 29, ending A: an uncomplicated birth). Trial, 1 Jan 2027. AO crews only.
   Follows the walk-through /modules/pregnancy-birth-ao/ step by step: its questions, answers, obs and ISBAR are read from
   its content.js, so a correction there also corrects this page. Written for this page (DSY; script approved by the lead
   instructor, .claude/references/pov-birth-script.md): the spoken lines, and the questions and tasks marked DSY below.
   Emma is covered by a blanket throughout. The checks and the birth are in words; the picture stays on faces. */
(function () {
  "use strict";
  var P = window.POV, E, S = {};
  var V1 = { hr: 96, bp: "118/72", sp: 99, rr: 20, at: "0413" }, V2 = { hr: 92, bp: "112/70", sp: 99, rr: 18, at: "0450" };
  var PANEL = { go: "Dispatch and en route", look: "On arrival: is it imminent?", birth: "Ending A: the birth", end: "Transport and handover" };
  var pulse = function (off) { return function (t) { var p = (t * 1.5 + off) % 1; return p < .5 ? Math.pow(Math.sin(p * 2 * Math.PI * 2) * .5 + .5, 2) * .95 : 0; }; };
  S.cab = { dir: "../chest-pain/scenes/", file: "cab", point: "cab", pano: "cab.webp", alpha: true, occ: true, road: true, people: [{ who: "partner", look: null }], screens: ["mdt"], sound: "road", shadow: false };
  S.farm = { file: "farm", point: "farm", pano: "farm.jpg", people: ["ben"], glow: [{ pano: "beacon_red.jpg", level: pulse(0) }, { pano: "beacon_blue.jpg", level: pulse(.5) }], sound: "night", env: 1.9 };
  S.door = { file: "birth", point: "door", pano: "door.jpg", occ: true, people: ["emma", "ben"], sound: "room" };
  S.floor = { file: "birth", point: "floor", pano: "floor.jpg", occ: true, people: ["emma", "ben", "partner"], sound: "room" };
  S.baby = { file: "birth", point: "floor", pano: "baby.jpg", occ: true, people: [{ who: "emma", pose: "floorbaby" }, "ben", "partner"], sound: "room" };
  S.amb = { file: "mamb", point: "mamb", pano: "amb.jpg", occ: true, people: [{ who: "emma", pose: "stretcherbabyR" }], screens: ["screen"], sound: "road", env: .5 };
  S.ward = { file: "mat", point: "mat", pano: "ward.jpg", occ: true, people: ["emma", "midwife", "ben", "partner"], screens: ["screen"], sound: "ward", env: .48 };

  function mdt(x, w, h) {
    x.fillStyle = "#0a1420"; x.fillRect(0, 0, w, h); x.fillStyle = "#b3261e"; x.fillRect(0, 0, w, h * .15); x.fillStyle = "#fff"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = "700 " + h * .082 + "px system-ui"; x.fillText("PRIORITY 1   EL181", w * .03, h * .078); x.textAlign = "right"; x.fillText("0355", w * .97, h * .078); x.textAlign = "left";
    x.fillStyle = "#fff"; x.font = "700 " + h * .094 + "px system-ui"; x.fillText("Labour, 39 weeks", w * .03, h * .25); x.font = "500 " + h * .067 + "px system-ui"; x.fillStyle = "#c6d6e2";
    ["29 F, second baby, wants to push", "Contractions strong, close together", "Farmhouse, 20 km from Elliston", "Caller Ben. Clinical support requested"].forEach(function (s, i) { x.fillText(s, w * .03, h * (.38 + i * .105)); });
    x.fillStyle = "#12324a"; x.fillRect(w * .03, h * .82, w * .45, h * .13); x.fillStyle = "#1f5b43"; x.fillRect(w * .52, h * .82, w * .45, h * .13); x.fillStyle = "#fff"; x.font = "700 " + h * .066 + "px system-ui"; x.textAlign = "center"; x.fillText("Map", w * .255, h * .887); x.fillText("Responding", w * .745, h * .887);
  }
  var ppl = function (n) { return E.on[n]; };
  /* where the baby's face is, once she is in Emma's arms */
  function little() { return ppl("emma").at("spine_03", [E.def === S.amb ? -.05 : .05, .10, .21]); }
  /* Emma in labour: 1 is the height of a contraction, .2 is the rest in between */
  function labour(k) { var e = ppl("emma"); e.want.pain = k; e.want.sweat = .35 + k * .5; e.want.pale = 0; e.rr = k > .5 ? 26 : 20; e.show("baby", false); return e; }
  function mother() { var e = ppl("emma"); e.want.pain = 0; e.want.smile = .75; e.want.sweat = .35; e.U.sweat.value = .35; e.rr = 18; e.show(E.def === S.amb ? "babyR" : "baby", true); /* in the ambulance she is turned towards your seat */ e.lookAt(little()); return e; }
  function face(who, fov) { var p = ppl(who), h = p.at("head", [0, .02, 0]); E.focus(h, fov || 44); for (var k in E.on) if (k !== who && E.on[k].target !== null && !(k === "emma" && P.notes.born)) E.on[k].lookAt(h); p.lookAt("you"); if (E.def === S.cab) setTimeout(function () { p.lookAt(null); }, 1700); }
  function wide() { E.relax(); }
  function place(k, t, s) { return P.go(S[k], t, s).then(function () { if (E.screens.screen) E.screens.screen.draw = P.monitor; if (E.screens.mdt) E.screens.mdt.draw = mdt; }); }
  function next(k) { E.preload(S[k]).catch(function () {}); }
  var you = function (t) { return "You: “" + t + "”"; };

  /* ======================== 1. The drive ======================== */
  async function drive() {
    P.clock("0355", "En route"); await place("cab", "0355", "You and your crew partner are paged from home in Elliston."); next("farm"); next("door"); P.sfx("page"); await P.wait(500);
    await P.find("You are the Clinician, on call sign EL181. Look around by dragging. The job has come through on the MDT.", [{ id: "mdt", at: E.screens.mdt.at, label: "Read the job" }]);
    E.focus(E.screens.mdt.at, 26); await P.tell("The job", "", { list: P.box(PANEL.go, "MDT display"), next: "Got it" });
    face("partner", 50); await P.say("partner", "Second baby, and she already wants to push. This could be quick.");
    await P.ask(P.decision(PANEL.go));
    await P.say("partner", "I've turned the heater up in the back. What are we taking in?"); /* sort: DSY */
    await P.sort("What goes in with you now?", [{ t: "Maternity kit", a: 0 }, { t: "Newborn resuscitation kit", a: 0 }, { t: "Oxygen and suction", a: 0 }, { t: "Warm blankets and towels", a: 0 }, { t: "Carry chair", a: 1 }], ["Goes in", "Stays"], { why: "The maternity kit, newborn resuscitation kit, oxygen and suction, warm blankets and towels (CPP-059-AO). If birth is imminent you are staying, so the chair can wait." }); wide();
  }
  /* ======================== 2. Arrival ======================== */
  async function arrive() {
    P.clock("0410", "Farmhouse"); await place("farm", "0410", "A farmhouse in the dark, 20 km out of Elliston."); next("floor"); var b = ppl("ben"); b.want.frown = .7;
    var hd = b.at("head"); await P.find("Someone is waving from the front door.", [{ id: "b", at: b.at("head", [.45, .1, 0]), label: "Go to the door" }]);
    E.focus(hd, 34); b.pose("stand"); await P.say("ben", "She's in the lounge. Her waters broke about half past three. It's all happening really fast."); E.step(hd, 1500);
    await place("door", "", ""); var e = labour(.85), m = E.meta, at = PovEngine.b2t; ppl("ben").want.frown = .7; ppl("ben").lookAt(e.at("head")); e.U.sweat.value = .6;
    await P.explore("Take a few seconds in the doorway. Tap what catches your eye.", [
      { id: "e", at: e.at("head", [0, .27, 0]), label: "Emma", text: "Propped up against the couch with a blanket over her, breathing hard through a contraction. This is strong labour.", fov: 26 },
      { id: "b", at: at(m.book), label: "On the coffee table", text: "Her orange book: the antenatal record. 39 weeks and 2 days, one baby, no problems this pregnancy.", fov: 24 },
      { id: "h", at: at(m.heater), label: "The heater", text: "The room is warm, and there are towels to warm up. The baby will need both.", fov: 30 },
      { id: "n", at: ppl("ben").at("head", [0, .27, 0]), label: "Ben", text: "Worried, and holding her hand. He can help: give him a job.", fov: 28 }], "I've seen enough", 2);
    await P.find("Kneel down beside her.", [{ id: "go", at: e.at("spine_03"), label: "Go to Emma" }]); E.step(e.at("spine_03"), 1500);
  }
  /* ======================== 3. History, consent, stay or go ======================== */
  var WEEKS = { id: "weeks", q: "How many weeks are you?", a: [["emma", "Thirty-nine weeks and two days."]] };
  var ONE = { id: "one", q: "One baby? Any problems?", full: "Is it just the one baby? Any problems this pregnancy?", a: [["ben", "Just the one. No problems at all. It's all in the orange book."]] };
  async function contact() {
    P.clock("0411", "With Emma"); await place("floor", "", ""); next("baby"); var e = labour(.9), b = ppl("ben"), k = ppl("partner"); b.want.frown = .7; k.lookAt(e.at("head")); b.lookAt(e.at("head"));
    face("emma", 42); await P.say("emma", "It's coming. I need to push. I feel like I need to go to the toilet."); labour(.3);
    var qs = [WEEKS, ONE,
      { id: "first", q: "How long was your first labour?", a: [["emma", "Six hours with our first. This is way faster."]] },
      { id: "move", q: "Has the baby been moving?", full: "Has the baby been moving normally today?", a: [["emma", "Yes. Kicking all day, same as always."]] },
      { id: "waters", q: "How often are the contractions?", full: "How often are the contractions? And what colour were the waters?", a: [["ben", "Every two minutes. And the waters were clear."]] },
      { id: "alg", q: "Any allergies?", full: "Are you allergic to anything, Emma?", a: [["emma", "No. No allergies."]] }];
    qs.forEach(function (q) { q.on = function (i) { face(q.a[i - 1][0], q.a[i - 1][0] === "emma" ? 40 : 46); }; });
    P.notes.asked = await P.interview("The contraction eases. What do you ask?", qs, "That's enough history");
    for (var i = 0; i < 2; i++) { var q = [WEEKS, ONE][i]; if (P.notes.asked[q.id]) continue; P.missed = (P.missed || []).concat(i ? "one baby or more, and any problems" : "how many weeks"); face("partner", 46); await P.tell("Your partner catches your eye", i ? "You haven't asked if it's one baby, and if there have been any problems. You need both before the birth." : "You haven't asked how many weeks she is. Under 37 weeks the plan changes, so you need to know now.", { next: "Ask now" }); face(q.a[0][0], 42); await P.say(q.a[0][0], q.a[0][1], { sub: you(q.full || q.q) }); }
    /* consent: DSY */
    wide(); await P.ask({ q: "You need to see how close the birth is. What do you do?", options: ["Explain, ask for her consent, then look during a contraction", "Look straight away. There's no time to ask", "Leave it until the paramedics arrive"], answer: 0, why: "Explain, and gain her consent before any assessment. Then a visual perineal assessment during a contraction, with her permission and her privacy protected (CPP-059-AO)." });
    face("emma", 42); await P.say("emma", "Yes. Just do what you need to do.", { sub: you("Emma, can I have a look when the next one comes? I'll keep you covered.") });
    labour(1); E.focus(ppl("emma").at("head"), 36); await P.tell("The next contraction", "She gives you a nod, and you check under the blanket. With the contraction, the opening is bulging. She is pushing without meaning to.", { src: "Story detail (DSY).", next: "What does that mean?" }); labour(.3);
    wide(); await P.ask(P.decision(PANEL.look)); face("ben", 46); await P.say("ben", "Shouldn't we be going to the hospital?");
    await P.tell("You", "“The baby is coming soon, and it's two hours away. It's safer to stay here. We have what we need.”", { next: "Get her obs" });
    P.clock("0413", "With Emma"); face("partner", 46); P.vitals(V1); var t = P.blocks(PANEL.look).filter(function (x) { return x.table; })[0].table; await P.tell("Obs between contractions, 0413", "", { table: t.table.rows, src: "Recorded on the pregnancy RDR chart (CTL-065).", next: "Call the EOC Clinician" });
  }
  /* ======================== 4. The consult and setting up ======================== */
  async function consult() {
    P.clock("0414", "Calling the EOC Clinician"); P.sfx("radio"); wide(); /* DSY task, from the call in the walk-through */
    await P.pickAll("The EOC Clinician picks up. What do you tell them?", [{ t: "29 years old, 39 weeks and 2 days, second baby", yes: 1 }, { t: "One baby, and no complications", yes: 1 }, { t: "What colour the nursery is" }, { t: "Waters broke about 0330, clear", yes: 1 }, { t: "Contractions every 2 minutes, and an urge to push", yes: 1 }, { t: "Her obs, all normal on the pregnancy chart", yes: 1 }, { t: "The gate was hard to open" }, { t: "Birth looks imminent. Two hours from Port Lincoln Hospital, so we're staying", yes: 1 }], { sub: "Tap everything that belongs in the call.", go: "Make the call", why: "Who she is and how far along, one baby or more, the waters, the contractions, the obs, how far you are from the booked hospital, and your plan." });
    await P.say("eoc", "Agreed, stay on scene. Clinical support is a long way off, so stay on the line with me, on speaker. Tell me when the head is born, or straight away if anything isn't normal.");
    face("partner", 46); await P.say("partner", "Ben, can you put those towels by the heater, then come and hold her hand?");
    E.focus(PovEngine.b2t(E.meta.kit), 46); await P.ticks("Lay it out now. You won't have hands free in five minutes.", [["Warm combines", "For the perineum, and to dry the baby"], ["Cord clamps and scissors", "Three clamps"], ["Beanie", ""], ["Zip-lock bag", "For the placenta"], ["Newborn BVM", "Out of its packet, ready"], ["Suction", "On, and tested"], ["Warm towels and blankets", "By the heater"]], { sub: "Gloves and eye protection on. Tap each one as you set it out.", go: "Everything is ready" }); wide();
  }
  /* ======================== 5. The birth ======================== */
  async function birth() {
    P.clock("0424", "With Emma"); labour(1); face("emma", 38); await P.say("emma", "I can't do this. I can't."); face("ben", 44); await P.say("ben", "You are doing it, Em. You're doing it."); ppl("ben").lookAt(ppl("emma").at("head"));
    face("emma", 42); await P.ask({ q: "The head is crowning. What do you do?", options: ["Warm combine on the perineum, gentle pressure on the head, and ask her to pant", "Ask her to push as hard as she can", "Hold the head back until the paramedics arrive"], answer: 0, why: "Once crowning starts, guard the perineum with a warm combine. Consider gentle pressure on the top of the head with the flat tips of at least two fingers, but never under 37 weeks. Encourage panting, so the head is born slowly (CPP-059-AO)." }); /* DSY question */
    await P.tell("You", "“Little breaths, Emma. Pant, pant, pant.”", { next: "Then quiet. Let her body do it" }); P.clock("0426", "With Emma"); labour(.4);
    face("partner", 46); await P.say("partner", "Head's born. 0426.", { sub: "Your partner writes it down and tells the EOC Clinician, still on speaker." });
    face("emma", 42); await P.ask(P.decision(PANEL.birth, "The head is born")); labour(1); E.focus(ppl("emma").at("head"), 36); await P.say("emma", "Another one's coming!", { sub: "Support the head. Don't pull." });
    P.clock("0427", "With Emma"); P.cry(5); labour(.1); face("partner", 46); ppl("partner").want.smile = .8; await P.say("partner", "0427. It's a girl!", { sub: "The shoulders came with the contraction, and then all of her. She cries within seconds." });
    var b = ppl("ben"); b.want.frown = 0; b.want.smile = .9; face("ben", 42); b.lookAt(ppl("emma").at("head")); await P.say("ben", "She's here. Oh, Em, she's here.");
    wide(); await P.order("The first minute. Put these in order.", [{ k: "1", t: "Note the time: 0427" }, { k: "2", t: "Dry her, and take the wet towel away" }, { k: "3", t: "Skin-to-skin on Emma's chest" }, { k: "4", t: "Beanie on, and warm blankets over both" }], { hint: "Tap what you do first.", end: "Warm, dry and with her mum.", good: "Quick and calm.", why: "Note the time of birth. Dry her, skin-to-skin, remove wet towels, a beanie, and warm blankets over both (CPP-059-AO, CPP-012-AO). Skin-to-skin keeps her warm and helps the uterus contract." });
  }
  /* ======================== 6. The first minutes, cord and placenta ======================== */
  async function after() {
    P.notes.born = 1; P.clock("0427", "With Emma and the baby"); await place("baby", "0427", "A baby girl."); next("amb"); var e = mother(), b = ppl("ben"), k = ppl("partner"); b.want.smile = .9; k.want.smile = .5; b.lookAt(little()); k.lookAt(e.at("head"));
    E.focus(e.at("head", [0, -.14, 0]), 44); P.cry(2, .45); await P.say("emma", "Hello, little one. Is she all right?", { sub: you("She's pink, she's crying and she's strong.") });
    P.clock("0428", "With Emma and the baby"); face("partner", 46); await P.say("partner", "One minute. I've got APGAR eight."); /* APGAR scores: DSY */
    wide(); await P.ask({ q: "When is the cord cut?", options: ["Straight away", "More than 1 minute after the birth", "Only once the placenta has come"], answer: 1, why: "There are no immediate concerns, so delay cutting the cord for more than 1 minute (CPP-059-AO)." }); /* DSY question */
    var card = P.blocks(PANEL.birth).map(function (x) { return x.breakpoint && x.breakpoint.cards && x.breakpoint.cards[0]; }).filter(Boolean)[0];
    await P.ask({ q: card.q, options: ["One clamp at 10 cm. Cut anywhere past it", "As close to her tummy as you can", "10, 15 and 20 cm from her. Cut between the 2 clamps furthest from her"], answer: 2, why: card.a });
    P.clock("0429", "With Emma and the baby"); face("ben", 44); await P.say("ben", "Can I cut it?", { sub: you("Of course. Just here, between these two clamps.") }); b.lookAt(little());
    wide(); await P.say("eoc", "Lovely work. Keep them both warm, and keep checking Emma for bleeding.");
    await P.fade("0437", "Ten minutes old"); P.clock("0437", "With Emma and the baby"); await P.wait(900); await P.reveal(); E.focus(e.at("head", [0, -.14, 0]), 48);
    await P.tell("Ten minutes on", "Pink, warm and quiet on her mum's chest. APGAR 9 at 5 minutes. Her temperature is checked under the arm every 15 minutes. You look for tears and bleeding, with Emma's permission: only a little blood.", { src: "Temperature every 15 minutes: CPP-012-AO. Visual perineal assessment: CPP-059-AO. APGAR scores: DSY." });
    wide(); await P.ask(P.decision(PANEL.birth, "The placenta")); P.clock("0446", "With Emma and the baby"); e.want.smile = .1; e.want.pain = .45; face("emma", 42); await P.say("emma", "I need to push again. Is that normal?", { sub: you("Completely normal. That's the placenta. Go with it.") });
    e.want.pain = 0; e.want.smile = .7; e.lookAt(little()); await P.tell("The placenta", "A small gush of blood that stops, and the cord lengthens. The placenta comes with her own effort. Nobody pulls. It goes into the zip-lock bag for the hospital.", {});
    face("partner", 46); await P.say("partner", "About two hundred and fifty mils, and it's stopped. Placenta's bagged, 0446.", { sub: "The amount is part of the story (DSY)." });
    wide(); await P.ask({ q: "What would make you suspect a postpartum haemorrhage?", options: ["Any bleeding at all after the birth", "More than 500 mL, a continual trickle, or abnormal obs with no blood you can see", "Only if she faints"], answer: 1, why: "More than 500 mL, a continual trickle, or abnormal obs without external blood: postpartum haemorrhage, CPP-053-AO (CTL-128). So keep looking, and keep taking her obs." }); /* DSY question */
  }
  /* ======================== 7. The ambulance ======================== */
  async function transport() {
    P.notes.born = 1; P.clock("0450", "In the ambulance"); await place("amb", "0450", "Emma is on the stretcher, with warm blankets over both of them. Ben follows in the car."); next("ward"); P.beeps = true; var e = mother(); P.vitals(V2, true);
    await P.ask({ q: "How does Emma travel?", options: ["Flat on her back, legs raised", "Sitting in the seat, holding the baby", "Semi-recumbent or left lateral, more than 30 degrees"], answer: 2, why: "Semi-recumbent or left lateral, more than 30 degrees, never flat on her back (CPP-059-AO)." }); /* DSY question */
    await P.find("Before you leave, check her obs.", [{ id: "m", at: E.screens.screen.at, label: "Check the monitor" }]); E.focus(E.screens.screen.at, 32); P.sfx("cuff");
    var t = P.blocks(PANEL.end).filter(function (x) { return x.table; })[0].table; await P.tell("Obs, 0450", "", { table: t.table.rows.map(function (r) { return [r[0], r[1].replace(" (room air)", "") + ", now " + r[2]]; }), src: "On the pregnancy RDR chart. Story values (DSY).", next: "Steady" });
    E.focus(e.at("head", [0, -.14, 0]), 50); await P.ticks("Two hours to Port Lincoln Hospital. What do you keep checking?", [["Emma's bleeding", "Look at the pads, and say the amount out loud"], ["Emma's obs", "Watch the trend"], ["The baby's temperature", "Under the arm, every 15 minutes"], ["The heater", "25 degrees in the back, where possible"], ["The hospital knows", "Early notification, two patients"]], { sub: "Tap each one.", go: "On the way" });
    face("emma", 46); await P.say("emma", "She's so warm. We're calling her Ruby."); e.lookAt(little());
  }
  /* ======================== 8. Handover ======================== */
  async function handover() {
    P.notes.born = 1; P.clock("0705", "Port Lincoln Hospital"); await place("ward", "0705", "Port Lincoln Hospital"); var e = mother(), m = ppl("midwife"), b = ppl("ben"), k = ppl("partner"); b.want.smile = .7; b.lookAt(little()); k.lookAt(e.at("head")); m.want.smile = .6; P.vitals(V2, true);
    face("midwife", 46); await P.say("midwife", "Hello, Emma. Congratulations. Who can tell me what happened?");
    var rows = P.blocks(PANEL.end).filter(function (x) { return x.ending === "a" && x.table; })[0].table.table.rows, name = { I: "Introduction", S: "Situation", B: "Background", A: "Assessment", R: "The times, what was done, and what to watch" };
    wide(); m.lookAt("you"); await P.order("Give your handover", rows.map(function (r) { return { k: r[0], name: name[r[0]], t: r[1].replace(/^"|"$/g, "").replace("[name]", "your crew's Clinician") }; }), { why: "Two patients, so hand over both. The times (waters, head, birth, cord, placenta), the APGARs, the blood loss and Emma's trend. The placenta goes with her." });
    face("midwife", 46); m.want.smile = .9; await P.say("midwife", "Thank you. Born 0427, placenta in the bag, two hundred and fifty mils. We'll take them from here.", { next: "Finish" });
  }
  /* ======================== Debrief ======================== */
  function debrief() {
    P.beeps = false; P.clear(); E.clearSpots(); document.querySelector("#obs").hidden = true; document.querySelector("#hud").hidden = true; var el = P.el, R = P.results, good = R.filter(function (r) { return r.ok; }).length, s = document.querySelector("#sheet"), d = el("div", "in"); s.textContent = ""; s.className = "solid"; s.hidden = false;
    var sc = el("div", "score"); sc.appendChild(el("b", "", good + "/" + R.length)); sc.appendChild(el("span", "", "right first time")); [el("h1", "", "Debrief"), sc].forEach(function (x) { d.appendChild(x); });
    if (P.missed) d.appendChild(el("p", "lead", "Your partner had to prompt you to ask: " + P.missed.join(", and ") + ". Ask these before the birth, because the answers change the plan."));
    var miss = R.filter(function (r) { return !r.ok; }); d.appendChild(el("h2", "", miss.length ? "Your decisions" : "Your decisions: a clean run")); var v = el("div", "rev"); R.forEach(function (r) { var q = el("details"), m = el("summary"), i = el("span", "m" + (r.ok ? "" : " n"), r.ok ? "✓" : "✕"); m.appendChild(i); m.appendChild(el("span", "", r.q)); q.appendChild(m); if (!r.ok) q.appendChild(el("p", "", "You chose: " + r.pick)); q.appendChild(el("p", "", "Answer: " + r.right)); q.appendChild(el("p", "", r.why)); v.appendChild(q); }); d.appendChild(v);
    d.appendChild(el("h2", "", "Take-home messages")); d.appendChild(P.list(P.box("Debrief", "Take-home messages"))); d.appendChild(el("h2", "", "Think it over")); d.appendChild(P.list(P.box("Debrief", "Reflective questions").filter(function (x) { return x.indexOf("Which ending") < 0; })));
    d.appendChild(el("p", "", "This was an uncomplicated birth. The walk-through also has shoulder dystocia and breech endings."));
    var again = P.btn("Play again"); again.addEventListener("click", function () { location.reload(); }); d.appendChild(again); [["Full walk-through scenario", "/modules/pregnancy-birth-ao/?mode=student"], ["Pregnancy and birth microlearning", "/microlearning/pregnancy-birth/"]].forEach(function (l) { var a = el("a", "go alt", l[0]); a.href = (P.o.site || "") + l[1]; d.appendChild(a); });
    d.appendChild(el("p", "src", "Protocol: " + MODULE.protocol.code + " " + MODULE.protocol.name + ", " + MODULE.protocol.version + ". " + MODULE.footerNotes[0])); s.appendChild(d); s.scrollTop = 0; d.firstChild.tabIndex = -1; d.firstChild.focus();
  }

  var PARTS = { drive: drive, arrive: arrive, contact: contact, consult: consult, birth: birth, after: after, transport: transport, handover: handover };
  window.startStory = async function (o) {
    o.cast = { emma: ["Emma", "w"], ben: ["Ben", "g"], midwife: ["Midwife", "n"] }; o.strip = "spo2"; E = P.boot(o); var b = document.querySelector("#start"), bar = document.querySelector("#load i");
    E.preload(S.cab).then(function () { bar.style.width = "100%"; }).catch(function () {}); bar.style.width = "35%";
    await E.go(S.cab).then(function () { E.screens.mdt.draw = mdt; document.querySelector("#fade").classList.add("clear"); }).catch(function () { document.querySelector("#loadmsg").textContent = "The first scene did not load. Check your signal and reload the page."; }); document.querySelector("#load").hidden = true; b.disabled = false; b.textContent = "Start the shift";
    await P.tapped(b); document.querySelector("#sheet").hidden = true; document.querySelector("#hud").hidden = false; document.querySelector("#panel").hidden = false;
    var names = Object.keys(PARTS), from = Math.max(0, names.indexOf((/[?&]from=(\w+)/.exec(location.search) || [])[1]));
    if (from > 2) { P.vitals(V1, true); if (from < 5) { await place("floor", "", ""); labour(.3); } }
    for (var i = from; i < names.length; i++) await PARTS[names[i]](); await P.fade("Handover complete"); debrief(); await P.reveal();
  };
})();
