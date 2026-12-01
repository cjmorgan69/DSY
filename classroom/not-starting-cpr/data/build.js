// Not starting CPR case night: builds the slide sections from the not-starting-CPR microlearning module (NS_ML) and Keith's
// walk-through (NS_WT), including all three endings (the presenter skips the endings not chosen). Clinical wording all comes from those two files. The slide order, section titles, MDT screenshot captions,
// the "Tonight" and "Next week" slides and the short presenter cues below are DSY-written (owner to review). Same layout
// as /classroom/asthma/data/build.js. Both files have an Ambulance Responder version; the deck shows the AO version
// (items marked scope "ar" are left out), with one AR slide at the end of the protocol part.
(function () {
  var ML = window.NS_ML, WT = window.NS_WT;
  if (!ML || !WT) return;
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

  function panel(title) {
    for (var i = 0; i < WT.panels.length; i++) if (WT.panels[i].title === title) return WT.panels[i];
    return { blocks: [] };
  }
  function boxIn(p, title) {
    var b = p.blocks.filter(function (x) { return x.box && x.box.title === title; })[0];
    return b ? b.box : null;
  }
  function step(t) { return t.text ? { h: t.t, t: t.text } : t.t; }
  function split(x) { var k = x.indexOf(': '); return k > 0 ? { h: x.slice(0, k), t: x.slice(k + 2) } : { h: x }; }
  function tableSlide(tb, extra) {
    var t = tb.table, s = { type: 'table', title: tb.title, noStep: true, fs: 50 };
    if (t.rows.length === 1 && t.head.length > 4) { s.head = ['Observation', 'Value']; s.rows = t.head.map(function (h, i) { return [h, t.rows[0][i]]; }); s.fs = 46; }
    else { s.head = t.head; s.rows = t.rows; }
    for (var k in extra) s[k] = extra[k];
    return s;
  }

  /* ---------- Part 1: Welcome ---------- */
  var overview = panel('Overview'), prebrief = panel('Pre-brief: not starting CPR');
  var objectives = boxIn(overview, 'Learning objectives'), roles = boxIn(overview, 'Crew roles');
  DRIVE_SECTIONS.push({
    id: 'welcome', name: 'Part 1', title: 'Welcome', audience: 'Volunteer Ambulance Officers',
    slides: [
      { type: 'title', title: 'Not starting CPR', subtitle: 'Case night: Keith, 79', lines: ['The intro video, the walk-through with the MDT screens, then the PCR', WT.protocol.code + ' ' + WT.protocol.name + ' ' + WT.protocol.version],
        notes: { time: 2, say: ['Welcome. Tonight is one job from start to finish: a man found unresponsive in bed by his wife. You will pick what the crew finds. This topic can stir up memories of real deaths: it is fine to step out.'],
          tip: DSY + ' Before the night: check the video plays with sound, the projector shows the QR codes clearly, and everyone has signed in to dsytraining.com on their phone (the PCR page asks for a sign-in). Ambulance Responders can follow the AR version of the walk-through on their phones.' } },
      { type: 'numbered', title: 'Tonight', items: [
          'Intro video and the protocol key points',
          'The job: Keith, 79, Wudinna. Two break points with the MDT screens, then one of three endings, then the family and SAPOL',
          'Write the patient report card (PCR) and compare it with the model card',
          'Next week: the not-starting-CPR skills stations'],
        notes: { time: 1, tip: 'DSY-written overview. The skills stations are a separate session, as for the other case nights.' } },
      { type: 'bullets', title: objectives.title, points: objectives.items, notes: { time: 2, tip: 'Learning objectives from the walk-through (AO version).' } },
      { type: 'cards', title: roles.title, cols: 2, items: roles.items.map(split), notes: { time: 1, say: ['Pick a Clinician and a Driver for the night, or swap at each break point.'] } }
    ]
  });

  /* ---------- Part 2: The protocol (video and key points) ---------- */
  var kp = ML.keyPoints.map(function (k) {
    var s, notes = { time: 1 }, kick = 'Key points (' + ML.protocol.code + ')';
    if (k.check) { notes.ask = [k.check.q]; notes.say = ['Answer: ' + k.check.a]; }
    if (k.tiles) s = { type: 'cards', title: k.title, cols: 3, items: k.steps.map(function (x) { return { h: x.t, t: x.text }; }) };
    else if (k.steps) s = { type: 'numbered', title: k.title, items: k.steps.map(step) };
    else if (k.items) s = { type: 'bullets', title: k.title, points: k.items };
    else s = { type: 'statement', text: k.text };
    if (k.note) { if (s.type === 'bullets') s.callout = { head: 'Note', text: k.note }; else notes.tip = 'Note: ' + k.note; }
    s.kicker = kick; s.notes = notes;
    return s;
  });
  var general = boxIn(prebrief, 'General teaching (not in the protocol)');
  var protoSlides = [
    { type: 'mp4', title: ML.video.title, length: '2 min', src: '/microlearning/not-starting-cpr/' + ML.video.src, poster: '/microlearning/not-starting-cpr/' + ML.video.poster,
      notes: { time: 3, say: ['Watch the whole video, then we go through the key points together.'], tip: 'The narrated intro video from the not-starting-CPR microlearning module.' } },
    { type: 'statement', kicker: 'In short', text: ML.intro[0], notes: { time: 1 } }
  ].concat(kp).concat([
    { type: 'bullets', kicker: 'Background', title: general.title, points: general.items, notes: { time: 2 } }
  ]);
  if (AR) protoSlides.push({ type: 'bullets', kicker: 'Ambulance Responders (' + AR.protocol.code + ')', title: 'If you are an AR', points: [
      'The same list of situations where CPR may not be appropriate',
      'CPP-040-AR adds: if CPR is not initiated, consult the EOC Clinician for advice',
      'Starting CPR follows the AR cardiac arrest protocol (CPP-028-AR)'],
    notes: { time: 1, tip: 'From CPP-040-AR v2.0. The module and the walk-through both have an AR version (AO / AR switch at the top).' } });
  DRIVE_SECTIONS.push({ id: 'protocol', name: 'Part 2', title: 'The protocol', audience: 'Volunteer Ambulance Officers', slides: protoSlides });

  /* ---------- Part 3: The job (walk-through break points, MDT screenshots) ---------- */
  var order = WT.panels.map(function (p) { return p.title; });
  var jobPanels = order.slice(order.indexOf('Dispatch and en route'), order.indexOf('Debrief'));
  // MDT screenshots (img/mdt-*.png, taken by /classroom/case-night/tools/mdt-shots.js not-starting-cpr with the walk-through's times).
  function shot(n, title, points, say) {
    return { type: 'image', kicker: 'The MDT', title: title, img: 'img/mdt-' + n + '.png', alt: 'MDT screen: ' + title, points: points, fs: 48, wide: true,
      notes: { time: 1, say: say ? [say] : [], tip: 'Screenshot of the DSY MDT simulator (fictional data). Students can drill the same job later from Learn on your own.' } };
  }
  var mdtAt = {
    dispatch: [
      shot('1-dispatch', '0659: the job arrives', ['Priority 1, ? cardiac arrest, Wudinna', 'Before 0800: WU181', 'Tap Ack'], 'What does the MDT tell you, and what doesn\'t it?'),
      shot('2-enroute', '0700: Enroute', ['F6 sends ENROUTE (no confirm)', 'The status bar shows what the EOC sees', 'The F6 button now offers Time Scene'], ''),
      shot('3-remarks', 'The remarks keep coming', ['The caller says he is cold', 'The caller is not doing CPR', 'Newest at the top: check the REMARKS tab on the way'], 'Does "he is cold" change what you take inside?')
    ],
    arrival: [shot('4-confirm-scene', '0704: Time Scene', ['F6, then Confirm', 'Press it when you arrive, not when you reach the patient'], '')],
    clear: [
      shot('6-hold-clear', 'Not transported? Hold MOBILE', ['Press and hold MOBILE for 2 seconds', 'It goes straight to Clear Event Confirm: no hospital list', 'Leave Direct Admission to Ward unticked, then Confirm'], 'When can the crew clear?'),
      shot('7-cleared', 'Cleared: WU181 available', ['After SAPOL have taken over', 'Then finish the PCR: findings, times, the advice'], '')
    ]
  };
  var nBP = 0, totalBP = 0;
  jobPanels.forEach(function (t) { panel(t).blocks.forEach(function (b) { if (b.breakpoint) totalBP++; }); });

  var job = [];
  jobPanels.forEach(function (title, pi) {
    var p = panel(title), first = job.length;
    p.blocks.forEach(function (b) {
      if (b.text) {
        job.push({ type: 'statement', kicker: b.muted ? 'In the scenario' : title, text: b.text, notes: b.muted && /EOC Clinician/.test(b.text) ? { time: 1, tip: 'The EOC Clinician replies are written by DSY for the scenario.' } : { time: 1 } });
      } else if (b.box && b.box.tiles) {
        job.push({ type: 'cards', kicker: title, title: b.box.title, cols: 3, items: b.box.steps.map(function (x) { return { h: x.t, t: x.text }; }), notes: { time: 2 } });
      } else if (b.box && b.box.text) {
        job.push({ type: 'statement', kicker: b.box.title, text: b.box.text, notes: { time: 2 } });
      } else if (b.links) {
        return;
      } else if (b.box) {
        job.push({ type: 'bullets', kicker: title, title: b.box.title, points: b.box.items, notes: { time: 1 } });
        if (b.box.title === 'MDT display') job = job.concat(mdtAt.dispatch);
      } else if (b.table) {
        job.push(tableSlide(b.table, { kicker: title, notes: { time: 1 } }));
      } else if (b.breakpoint) {
        var bp = b.breakpoint; nBP++;
        var tip = [bp.teachingNote, (bp.cards || []).map(function (c) { return 'Quick question: ' + c.q + ' (' + c.a + ')'; }).join(' ')].filter(Boolean).join(' ');
        var n = { time: 4, listen: bp.expected, teach: bp.teaching, real: bp.realJob, tip: tip };
        if (bp.title === 'The consult' || bp.title === 'The words') n.activity = 'In pairs: one speaks, the other plays the EOC Clinician or Joan. Swap.';
        job.push({ type: 'prompts', kicker: 'Break point ' + nBP + ' of ' + totalBP + ' · ' + bp.type, title: bp.title, prompts: bp.prompts, notes: n });
        (bp.decisions || []).forEach(function (d) {
          job.push({ type: 'decision', kicker: 'Decision · break point ' + nBP, q: d.q, options: d.options, answer: d.answer, why: d.why,
            notes: { time: 1, say: ['Everyone picks A, B or C (hands up or fingers). Then click to show the answer.'] } });
        });
      }
    });
    if (pi === 1) job.splice(first, 0, mdtAt.arrival[0]);                 // the panel after dispatch: arrival
    if (/^Ending A/.test(title)) job.splice(first, 0, { type: 'statement', kicker: 'Choose the ending', text: 'Ending A: obvious signs of death. Ending B: his Advance Care Directive. Ending C: no reason not to start, so CPR begins. Run the ending you chose, and skip the other two.', notes: { time: 1, tip: 'DSY-written. The walk-through link with ?ending=a, b or c shows students only that ending.' } });
    if (title === 'SAPOL and the record') job = job.concat(mdtAt.clear);
  });
  job.unshift({ type: 'bullets', title: 'Before we start', points: ['This is a walk-through: we pause at each break point to talk it through', 'Vote on each decision before the answer shows', 'Anyone can call "real world" to stop for a genuine safety concern'],
    notes: { time: 1, tip: 'DSY-written (the walk-through has no safety brief box). Have a manikin and an AED trainer out for ending C. This job can stir memories of real deaths: say so at the start, and check in at the end.' } });
  DRIVE_SECTIONS.push({ id: 'job', name: 'Part 3', title: 'The job: Keith, 79', audience: 'Volunteer Ambulance Officers', slides: job });

  /* ---------- Part 4: The PCR and the debrief ---------- */
  var debrief = panel('Debrief'), vars = panel('Scenario variations');
  var reflect = boxIn(debrief, 'Reflective questions'), take = boxIn(debrief, 'Take-home messages');
  DRIVE_SECTIONS.push({
    id: 'pcr', name: 'Part 4', title: 'The PCR and the debrief', audience: 'Volunteer Ambulance Officers',
    slides: [
      { type: 'qr', kicker: 'PCR trainer', title: 'Write Keith\'s patient report card', url: '/tools/pcr/#job=keith',
        text: 'Scan the code and write the card for ending A (obvious signs of death, CPR not started).',
        points: ['Tap any underlined heading to see what goes there', 'What you found, in plain words, with the time', 'The consult, the SAPOL request and the handover; no declaration of life extinct'],
        notes: { time: 10, say: ['On your own or in your crew pairs. About 10 minutes.'], tip: 'The work saves on each phone. Students need to be signed in. ARs can use the AR version of the job (keithAR). The card follows ending A.' } },
      { type: 'qr', kicker: 'PCR trainer', title: 'Compare with the model card', url: '/tools/pcr/#job=keith', button: 'Open Keith\'s card on the big screen',
        text: 'On the big screen, tap "Show model card" and go through it together.',
        points: ['Every time there: 2215, 0655, 0704, 0705, 0709, 0735', 'Rigor and lividity: where, in words', 'Not transported: why, who was consulted, who took over'],
        notes: { time: 5, tip: 'The model card is DSY-written (owner to review).' } },
      { type: 'bullets', kicker: 'Debrief', title: reflect.title, points: reflect.items, notes: { time: 6, say: ['Pick three or four of these. Let the crew answer first.'] } },
      { type: 'bullets', kicker: 'Debrief', title: take.title, points: take.items, notes: { time: 2 } },
      { type: 'cards', kicker: 'If you have time', title: 'Scenario variations', cols: 2,
        items: vars.blocks.map(function (b) { return { h: b.box.title }; }),
        notes: { time: 1, say: vars.blocks.map(function (b) { return b.box.title + ': ' + b.box.text; }), tip: 'Run one variation as a quick talk-through if time allows.' } }
    ]
  });

  /* ---------- Part 5: Next week ---------- */
  DRIVE_SECTIONS.push({
    id: 'next', name: 'Part 5', title: 'Next week', audience: 'Volunteer Ambulance Officers',
    slides: [
      { type: 'qr', kicker: 'Next week', title: 'Not starting CPR skills stations', url: '/stations/not-starting-cpr/',
        text: 'Hands-on practice of tonight\'s job. The team can run the stations without the instructor.',
        points: ['1 The first look: is this an obvious death?', '2 The patient\'s wishes', '3 In doubt: start, from a bed', '4 The consult, the family and SAPOL'],
        notes: { time: 1, tip: 'Facilitators: the instructor setup sheet and print pack are on the stations page (#setup, #print).' } },
      { type: 'qr', kicker: 'Before next week', title: 'Revise on your own', url: '/microlearning/not-starting-cpr/',
        text: 'The not-starting-CPR module: the four groups, the consult, what happens next, the checker and the knowledge check.',
        points: ['Learn on your own on dsytraining.com also has Keith\'s walk-through and the MDT drill'],
        notes: { time: 1 } },
      { type: 'qr', kicker: 'Before you go', title: 'Tell us what you thought', url: '/feedback/?t=not-starting-cpr&from=slides',
        text: 'Two minutes on your phone. Your name is optional.',
        points: ['Rate the night overall', 'Tick the parts you want to comment on: slides, walk-through, MDT, PCR trainer, microlearning', 'What worked, and what should we change'],
        notes: { time: 2, tip: 'Leave this up while people pack up. Facilitators can read the replies on Run a session (Feedback).' } }
    ]
  });
})();
