// Shared case-night builder (1 Dec 2026). Used by the decks built from an existing module and walk-through with one
// settings file per deck (classroom/<topic>/data/deck.js sets window.DECK_CFG). The manifest loads the module
// (window.DECK_ML), the walk-through (window.DECK_WT), deck.js and this file, which turns them into the same five
// sections as the hand-built decks: Welcome, The protocol, The job (break points, decisions, MDT screens), The PCR and
// the debrief, Next week (stations, revision, feedback). It works with both module layouts (the shorthand keys:
// video, intro, keyPoints; and the older panels layout) and shows the AO version (items scoped "ar" are left out).
// Clinical wording all comes from the module and the walk-through. Slide order, section titles, MDT captions and
// presenter cues are DSY-written (owner to review).
(function () {
  var C = window.DECK_CFG, ML = window.DECK_ML, WT = window.DECK_WT;
  if (!C || !ML || !WT) return;
  function ao(o) {
    if (Array.isArray(o)) return o.filter(function (x) { return !(x && typeof x === 'object' && x.scope === 'ar'); }).map(function (x) {
      if (x && typeof x === 'object' && !Array.isArray(x) && x.scope && Object.keys(x).every(function (k) { return k === 'text' || k === 'scope'; })) return x.text;
      return ao(x);
    });
    if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function (k) { if (k !== 'ar') r[k] = ao(o[k]); }); return r; }
    return o;
  }
  var AR = ML.ar;
  ML = ao(ML); WT = ao(WT);
  var DSY = 'Slide order and presenter cues are DSY-written for review. The clinical content comes from the module and the walk-through.';
  var AUD = 'Volunteer Ambulance Officers';

  function find(list, test) { for (var i = 0; i < list.length; i++) if (test(list[i])) return list[i]; return null; }
  function panel(M, title) { return find(M.panels || [], function (p) { return p.title === title; }) || { blocks: [] }; }
  function boxIn(p, re) { var b = find(p.blocks, function (x) { return x.box && re.test(x.box.title || ''); }); return b ? b.box : null; }
  function step(t) { return typeof t === 'string' ? t : (t.text ? { h: t.t, t: t.text } : t.t); }
  function split(x) { var k = x.indexOf(': '); return k > 0 ? { h: x.slice(0, k), t: x.slice(k + 2) } : { h: x }; }
  function tableSlide(tb, extra) {
    var t = tb.table || tb, s = { type: 'table', title: tb.title || '', noStep: true, fs: 50 };
    if (t.rows.length === 1 && t.head.length > 4) { s.head = ['Observation', 'Value']; s.rows = t.head.map(function (h, i) { return [h, t.rows[0][i]]; }); s.fs = 46; }
    else { s.head = t.head; s.rows = t.rows; if (t.rows.length > 7) s.fs = 40; }
    for (var k in extra) s[k] = extra[k];
    return s;
  }
  function boxSlide(bx, kicker) {
    var notes = { time: 1 };
    if (bx.check) { notes.ask = [bx.check.q]; notes.say = ['Answer: ' + bx.check.a]; }
    if (bx.note) notes.tip = 'Note: ' + bx.note;
    if (bx.tiles && bx.steps) return { type: 'cards', kicker: kicker, title: bx.title, cols: 3, items: bx.steps.map(function (x) { return { h: x.t, t: x.text }; }), notes: notes };
    if (bx.steps) return { type: 'numbered', kicker: kicker, title: bx.title, items: bx.steps.map(step), notes: notes };
    if (bx.items) return { type: 'bullets', kicker: kicker, title: bx.title, points: bx.items, notes: notes };
    if (bx.text) return { type: 'statement', kicker: bx.title || kicker, text: bx.text, notes: notes };
    return null;
  }

  var order = WT.panels.map(function (p) { return p.title; });
  var overview = panel(WT, 'Overview');
  var prebrief = find(WT.panels, function (p) { return /^Pre-brief/.test(p.title); }) || { blocks: [] };
  var objectives = boxIn(overview, /^Learning objectives/), roles = boxIn(overview, /^Crew roles/);
  var debriefAt = order.indexOf('Debrief');
  var jobPanels = WT.panels.slice(order.indexOf('Dispatch and en route'), debriefAt > 0 ? debriefAt : WT.panels.length);
  var totalBP = 0;
  jobPanels.forEach(function (p) { p.blocks.forEach(function (b) { if (b.breakpoint) totalBP++; }); });

  /* ---------- Part 1: Welcome ---------- */
  var welcome = [
    { type: 'title', title: C.title, subtitle: 'Case night: ' + C.patient, lines: ['The intro video, the walk-through' + (C.mdt ? ' with the MDT screens' : '') + ', then the PCR', WT.protocol.code + ' ' + WT.protocol.name + (WT.protocol.version ? ' ' + WT.protocol.version : '')],
      notes: { time: 2, say: ['Welcome. Tonight is one job from start to finish: ' + C.job + '.'],
        tip: DSY + ' Before the night: check the video plays with sound, the projector shows the QR codes clearly, and everyone has signed in to dsytraining.com on their phone (the PCR page asks for a sign-in). Ambulance Responders can follow the AR version of the walk-through on their phones.' } },
    { type: 'numbered', title: 'Tonight', items: [
        'Intro video and the protocol',
        'The job: ' + C.patient + ', ' + C.place + '. ' + totalBP + ' break points' + (C.mdt ? ', with the MDT screens along the way' : ''),
        'Write the patient report card (PCR) and compare it with the model card',
        C.stations ? 'Next week: the ' + C.stations.title.charAt(0).toLowerCase() + C.stations.title.slice(1) : 'Before next week: revise on your own'],
      notes: { time: 1, tip: 'DSY-written overview. The skills stations are a separate session, as for the other case nights.' } }
  ];
  if (objectives) welcome.push({ type: 'bullets', title: objectives.title, points: objectives.items, notes: { time: 2, tip: 'Learning objectives from the walk-through (AO version).' } });
  if (roles) welcome.push({ type: 'cards', title: roles.title, cols: 2, items: roles.items.map(split), notes: { time: 1, say: ['Pick a Clinician and a Driver for the night, or swap at each break point.'] } });
  DRIVE_SECTIONS.push({ id: 'welcome', name: 'Part 1', title: 'Welcome', audience: AUD, slides: welcome });

  /* ---------- Part 2: The protocol ---------- */
  var kick = 'Key points (' + ML.protocol.code + ')', protoSlides = [], video, introText = [];
  if (ML.panels) {
    var intro = panel(ML, 'Introduction');
    var vb = find(intro.blocks, function (b) { return b.video; }); video = vb && vb.video;
    introText = intro.blocks.filter(function (b) { return typeof b.text === 'string'; }).map(function (b) { return b.text; });
    var mOrder = ML.panels.map(function (p) { return p.title; });
    var stop = mOrder.length;
    mOrder.forEach(function (t, i) { if (i && i < stop && /^(Reference|Knowledge check|Practical|Further learning)/.test(t)) stop = i; });
    ML.panels.slice(1, stop).forEach(function (p) {
      p.blocks.forEach(function (b) {
        if (protoSlides.length >= (C.maxProtocolSlides || 12)) return;
        var s = null;
        if (b.box) s = boxSlide(b.box, p.title);
        else if (b.table && b.table.table) s = tableSlide(b.table, { kicker: p.title, notes: { time: 1 } });
        if (s) protoSlides.push(s);
      });
    });
  } else {
    video = ML.video; introText = ML.intro || [];
    (ML.keyPoints || []).forEach(function (k) {
      var s, notes = { time: 1 };
      if (k.check) { notes.ask = [k.check.q]; notes.say = ['Answer: ' + k.check.a]; }
      if (k.tiles) s = { type: 'cards', title: k.title, cols: 3, items: k.steps.map(function (x) { return { h: x.t, t: x.text }; }) };
      else if (k.steps) s = { type: 'numbered', title: k.title, items: k.steps.map(step) };
      else if (k.items) s = { type: 'bullets', title: k.title, points: k.items };
      else if (k.text) s = { type: 'statement', text: k.text };
      if (!s) return;
      if (k.note) { if (s.type === 'bullets') s.callout = { head: 'Note', text: k.note }; else notes.tip = 'Note: ' + k.note; }
      s.kicker = kick; s.notes = notes; protoSlides.push(s);
    });
  }
  var part2 = [];
  if (video && video.src) part2.push({ type: 'mp4', title: video.title || C.title, length: C.videoLength || '2 min', src: '/microlearning/' + C.module + '/' + video.src, poster: '/microlearning/' + C.module + '/' + (video.poster || 'intro-poster.jpg'),
    notes: { time: 3, say: ['Watch the whole video, then we go through the protocol together.'], tip: 'The narrated intro video from the ' + C.title + ' microlearning module.' } });
  if (introText[0]) part2.push({ type: 'statement', kicker: 'In short', text: introText[0], sub: introText[1] || '', notes: { time: 1 } });
  part2 = part2.concat(protoSlides);
  var general = boxIn(prebrief, /^General teaching/);
  if (general) part2.push({ type: 'bullets', kicker: 'Background', title: general.title, points: general.items, notes: { time: 2 } });
  if (AR && !C.ar) C.ar = ['The module and the walk-through have an Ambulance Responder version: switch to AR at the top of the page', 'Follow the AR protocol (' + (AR.protocol ? AR.protocol.code : 'AR') + ') and the AR boxes in the module'];
  if (AR && C.ar) part2.push({ type: 'bullets', kicker: 'Ambulance Responders (' + (AR.protocol ? AR.protocol.code : 'AR') + ')', title: 'If you are an AR', points: C.ar,
    notes: { time: 1, tip: 'From the AR protocol. The module and the walk-through both have an AR version (AO / AR switch at the top).' } });
  DRIVE_SECTIONS.push({ id: 'protocol', name: 'Part 2', title: 'The protocol', audience: AUD, slides: part2 });

  /* ---------- Part 3: The job ---------- */
  function shot(n, title, points, say) {
    return { type: 'image', kicker: 'The MDT', title: title, img: 'img/mdt-' + n + '.png', alt: 'MDT screen: ' + title, points: points, fs: 48, wide: true,
      notes: { time: 1, say: say ? [say] : [], tip: 'Screenshot of the DSY MDT simulator (fictional data). Students can drill the same job later from Learn on your own.' } };
  }
  var M = C.mdt, mdtAt = {};
  if (M) {
    mdtAt.dispatch = [
      shot('1-dispatch', M.page + ': the job arrives', [M.summary, 'Tap Ack'], 'What does the MDT tell you before you even leave?'),
      shot('2-enroute', 'Enroute', ['F6 sends ENROUTE (no confirm)', 'The status bar shows what the EOC sees', 'The F6 button now offers Time Scene'], ''),
      shot('3-remarks', 'The remarks keep coming', (M.remarks || []).concat(['Newest at the top: check the REMARKS tab on the way']), M.remarksAsk || '')
    ];
    mdtAt.arrival = shot('4-confirm-scene', M.scene + ': Time Scene', ['F6, then Confirm', 'Press it when you arrive, not when you reach the patient'], '');
    if (M.noTransport) {
      mdtAt.end = [shot('6-hold-clear', 'Not transported? Hold MOBILE', ['Press and hold MOBILE for 2 seconds', 'It goes straight to Clear Event Confirm: no hospital list'], ''),
        shot('7-cleared', 'Cleared', ['The status bar shows the unit available', 'Then finish the PCR'], '')];
    } else {
      mdtAt.mobile = [shot('6-destination', 'Mobile: pick the hospital', ['F6 opens the destination list', M.hospital], ''),
        shot('7-confirm-mobile', 'Confirm the destination', ['Check it is the hospital the EOC Clinician agreed', 'Then Confirm'], '')];
      mdtAt.arrive = shot('8-arrive-dest', 'Arrive Dest', ['F6 sends ARRIVE DEST. (no confirm)', 'Status bar: arrived at the hospital'], '');
      mdtAt.end = [shot('9-clear', 'After handover: Clear', ['F6, then Confirm', 'Tick Direct Admission to Ward only if that is where they went'], '')];
    }
  }
  var job = [{ type: 'bullets', title: 'Before we start', points: ['This is a walk-through: we pause at each break point to talk it through', 'Vote on each decision before the answer shows', 'Anyone can call "real world" to stop for a genuine safety concern'],
    notes: { time: 1, tip: 'DSY-written (the walk-through has no safety brief box).' + (C.prep ? ' ' + C.prep : '') } }];
  var nBP = 0, mobileDone = false, arriveDone = false;
  jobPanels.forEach(function (p, pi) {
    var title = p.title, first = job.length;
    if (M && !mobileDone && C.mdt.mobileBefore && C.mdt.mobileBefore.test(title)) { job = job.concat(mdtAt.mobile || []); mobileDone = true; first = job.length; }
    if (M && !arriveDone && mdtAt.arrive && /^Handover/.test(title)) { if (!mobileDone) { job = job.concat(mdtAt.mobile); mobileDone = true; } job.push(mdtAt.arrive); arriveDone = true; first = job.length; }
    p.blocks.forEach(function (b) {
      if (typeof b.text === 'string') {
        job.push({ type: 'statement', kicker: b.muted ? 'In the scenario' : title, text: b.text, notes: /EOC Clinician/.test(b.text) && /story/.test(b.text) ? { time: 1, tip: 'The EOC Clinician replies are written by DSY for the scenario.' } : { time: 1 } });
      } else if (b.box) {
        var call = /EOC Clinician/.test(b.box.title || '');
        var s = boxSlide(b.box, title);
        if (s) { if (call) s.notes = { time: 3, activity: 'In pairs: one makes the call, the other plays the EOC Clinician and repeats the advice back. Swap.', tip: 'The EOC Clinician replies are written by DSY for the scenario.' }; job.push(s); }
        if (M && b.box.title === 'MDT display') job = job.concat(mdtAt.dispatch);
      } else if (b.steps) {
        job.push({ type: 'numbered', kicker: title, title: 'What the crew does', items: b.steps.map(step), notes: { time: 1 } });
      } else if (b.table) {
        job.push(tableSlide(b.table, { kicker: title, notes: { time: 1 } }));
      } else if (b.breakpoint) {
        var bp = b.breakpoint; nBP++;
        var tip = [bp.teachingNote, (bp.cards || []).map(function (c) { return 'Quick question: ' + c.q + ' (' + c.a + ')'; }).join(' ')].filter(Boolean).join(' ');
        job.push({ type: 'prompts', kicker: 'Break point ' + nBP + ' of ' + totalBP + ' · ' + bp.type, title: bp.title, prompts: bp.prompts,
          notes: { time: 4, listen: bp.expected, teach: bp.teaching, real: bp.realJob, tip: tip } });
        (bp.decisions || []).forEach(function (d) {
          job.push({ type: 'decision', kicker: 'Decision · break point ' + nBP, q: d.q, options: d.options, answer: d.answer, why: d.why,
            notes: { time: 1, say: ['Everyone picks A, B or C (hands up or fingers). Then click to show the answer.'] } });
        });
      }
    });
    if (M && pi === 1) job.splice(first, 0, mdtAt.arrival);
  });
  if (M) { if (!mobileDone && mdtAt.mobile) job = job.concat(mdtAt.mobile); if (!arriveDone && mdtAt.arrive) job.push(mdtAt.arrive); job = job.concat(mdtAt.end); }
  DRIVE_SECTIONS.push({ id: 'job', name: 'Part 3', title: 'The job: ' + C.patient, audience: AUD, slides: job });

  /* ---------- Part 4: The PCR and the debrief ---------- */
  var debrief = panel(WT, 'Debrief'), vars = panel(WT, 'Scenario variations');
  var reflect = boxIn(debrief, /^Reflective/), take = boxIn(debrief, /^Take-home/);
  var part4 = [];
  if (C.pcr) part4.push(
    { type: 'qr', kicker: 'PCR trainer', title: 'Write ' + C.pcr.name + '\'s patient report card', url: '/tools/pcr/#job=' + C.pcr.job,
      text: 'Scan the code and write the card for the job you just ran.',
      points: ['Tap any underlined heading to see what goes there'].concat(C.pcr.points || []),
      notes: { time: 10, say: ['On your own or in your crew pairs. About 10 minutes.'], tip: 'The work saves on each phone. Students need to be signed in.' + (C.pcr.arJob ? ' ARs can use the AR version of the job (' + C.pcr.arJob + ').' : '') } },
    { type: 'qr', kicker: 'PCR trainer', title: 'Compare with the model card', url: '/tools/pcr/#job=' + C.pcr.job, button: 'Open ' + C.pcr.name + '\'s card on the big screen',
      text: 'On the big screen, tap "Show model card" and go through it together.',
      points: ['What did you leave out?', 'Every time and every treatment there?', 'Does it show the trend?'],
      notes: { time: 5, tip: 'The model card is DSY-written (owner to review).' } });
  if (reflect) part4.push({ type: 'bullets', kicker: 'Debrief', title: reflect.title, points: reflect.items, notes: { time: 6, say: ['Pick three or four of these. Let the crew answer first.'] } });
  if (take) part4.push({ type: 'bullets', kicker: 'Debrief', title: take.title, points: take.items, notes: { time: 2 } });
  var varBoxes = vars.blocks.filter(function (b) { return b.box; });
  if (varBoxes.length) part4.push({ type: 'cards', kicker: 'If you have time', title: 'Scenario variations', cols: varBoxes.length > 4 ? 3 : 2,
    items: varBoxes.map(function (b) { return { h: b.box.title }; }),
    notes: { time: 1, say: varBoxes.map(function (b) { return b.box.title + ': ' + (b.box.text || (b.box.items || []).join('; ')); }), tip: 'Run one variation as a quick talk-through if time allows.' } });
  DRIVE_SECTIONS.push({ id: 'pcr', name: 'Part 4', title: 'The PCR and the debrief', audience: AUD, slides: part4 });

  /* ---------- Part 5: Next week ---------- */
  var part5 = [];
  if (C.stations) part5.push({ type: 'qr', kicker: 'Next week', title: C.stations.title, url: C.stations.url,
    text: 'Hands-on practice of tonight\'s job. The team can run the stations without the instructor.',
    points: C.stations.items.map(function (x, i) { return (i + 1) + ' ' + x; }),
    notes: { time: 1, tip: 'Facilitators: the instructor setup sheet and print pack are on the stations page (#setup, #print).' } });
  part5.push({ type: 'qr', kicker: 'Before next week', title: 'Revise on your own', url: '/microlearning/' + C.module + '/',
    text: 'The ' + C.title + ' module: the video again, the protocol and the knowledge check.',
    points: ['Learn on your own on dsytraining.com also has ' + C.pcr.name + '\'s walk-through' + (M ? ' and the MDT drill' : '')],
    notes: { time: 1 } });
  part5.push({ type: 'qr', kicker: 'Before you go', title: 'Tell us what you thought', url: '/feedback/?t=' + C.id + '&from=slides',
    text: 'Two minutes on your phone. Your name is optional.',
    points: ['Rate the night overall', 'Tick the parts you want to comment on: slides, walk-through, MDT, PCR trainer, microlearning', 'What worked, and what should we change'],
    notes: { time: 2, tip: 'Leave this up while people pack up. Facilitators can read the replies on Run a session (Feedback).' } });
  DRIVE_SECTIONS.push({ id: 'next', name: 'Part 5', title: 'Next week', audience: AUD, slides: part5 });
})();
