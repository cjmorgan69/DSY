/* DSY point-of-view scenarios: panel, questions, scoring, monitor display and sound. The story lives in each
   scenario's story.js. Questions come from the walk-through's own content.js (window.MODULE), so the clinical wording
   is kept in one place. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); }, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  var G = window.POV = { results: [], notes: {}, scope: "ao" }, E, panel;

  /* ---------- the walk-through's content ---------- */
  var inScope = function (x) { return !x || !x.scope || x.scope === G.scope; }, plain = function (x) { return typeof x === "string" ? x : x.text; };
  G.blocks = function (title) { var p = MODULE.panels.filter(function (p) { return p.title === title; })[0]; if (!p) throw new Error("No panel: " + title); return p.blocks.filter(inScope); };
  G.box = function (panelTitle, title) { var b = G.blocks(panelTitle).filter(function (b) { return b.box && b.box.title === title; })[0]; if (!b) throw new Error("No box: " + title); return b.box.items.filter(inScope).map(plain); };
  G.decision = function (panelTitle, match) {
    var out; G.blocks(panelTitle).forEach(function (b) { ((b.breakpoint && b.breakpoint.decisions) || []).filter(inScope).forEach(function (d) { if (!out && (!match || d.q.indexOf(match) >= 0)) out = d; }); });
    if (!out) throw new Error("No decision: " + panelTitle + " / " + match); return out;
  };

  /* ---------- panel ---------- */
  function cover() { var r = panel.getBoundingClientRect(), side = r.left > 40, away = panel.classList.contains("away"); $("#hud").classList.toggle("side", side && !away); E.cover(away ? 0 : side ? panel.offsetWidth : 0, away ? 0 : side ? 0 : panel.offsetHeight - 14); }
  G.clear = function () { panel.classList.add("away"); cover(); };
  function open(nodes) { panel.textContent = ""; nodes.forEach(function (n) { if (n) panel.appendChild(n); }); panel.classList.remove("away"); panel.scrollTop = 0; cover(); }
  function btn(t, cls) { var b = el("button", cls || "go", t); b.type = "button"; return b; }
  var tapped = function (b) { return new Promise(function (ok) { b.addEventListener("click", function () { G.sfx("tap"); ok(b); }, { once: true }); }); };
  var CAST = { graham: ["Graham", "g"], wife: ["Graham's wife", "w"], partner: ["Your partner", ""], nurse: ["ED nurse", "n"], eoc: ["EOC Clinician, on the phone", "e"], you: ["You", ""] };
  function speaker(who) { var c = (G.o.cast || {})[who] || CAST[who]; return c ? el("p", "who " + c[1], c[0]) : null; }
  /* Say a line: the recording if there is one, with the mouth following the sound; otherwise the mouth just moves for a while. */
  var clips = {}, now = null, turn = 0;
  function clip(f) { return clips[f] || (clips[f] = fetch((G.o.voices || "voice/") + f + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { return new Promise(function (y, n) { A.decodeAudioData(b, y, n); }); }).catch(function () { delete clips[f]; return null; })); }
  G.loadVoices = function () { if (!A || !window.POV_VOICE || G.voicesAsked) return; G.voicesAsked = 1; var L = Object.keys(POV_VOICE).map(function (k) { return POV_VOICE[k]; }); (function nx() { var f = L.shift(); if (f) clip(f).then(nx); })(); };
  function hush() { turn++; if (now) { try { now.stop(); } catch (e) {} now = null; } for (var k in E.on) { E.on[k].talkT = 0; E.on[k].voice = null; } }
  function speak(who, text) {
    hush(); if (keep && !keep.loop) { keep.pause(); keep.onended = null; quiet(); wake(); } var p = E.on && E.on[who], f = window.POV_VOICE && POV_VOICE[text], me = turn, plain = function () { if (p) p.talk(Math.min(9, .6 + text.length * .052)); }; if (!f || !A) return plain();
    clip(f).then(function (b) {
      if (me !== turn) return;
      if (!b || A.state !== "running") { plain(); if (keep && !muted) { keep.loop = false; keep.src = (G.o.voices || "voice/") + f + ".mp3"; keep.onended = function () { keep.onended = null; quiet(); keep.play().catch(function () {}); }; keep.play().catch(function () {}); } return; }
      var s = A.createBufferSource(), an = A.createAnalyser(), T = new Float32Array(512), F = new Uint8Array(256), out = s; an.fftSize = 512; an.smoothingTimeConstant = .4; s.buffer = b;
      if (who === "eoc") { var h = A.createBiquadFilter(), l = A.createBiquadFilter(); h.type = "highpass"; h.frequency.value = 380; l.type = "lowpass"; l.frequency.value = 3100; s.connect(h); h.connect(l); out = l; }
      out.connect(an); an.connect(voiceGain); if (p) p.voice = function () {
        an.getFloatTimeDomainData(T); an.getByteFrequencyData(F); for (var i = 0, e = 0; i < 512; i++) e += T[i] * T[i]; e = Math.sqrt(e / 512); var hz = A.sampleRate / 512, sum = function (a, z) { for (var i = Math.round(a / hz), n = 0, t = 0; i <= z / hz; i++) { t += F[i]; n++; } return t / (n || 1) / 255; };
        var lo = sum(250, 900), mid = sum(1600, 3200), on = Math.min(1, Math.max(0, e - .012) * 7.5), tilt = (mid - lo * .72) * 3; return { open: Math.pow(on, .75) * .46 * (tilt > 0 ? .75 : 1), ou: on * Math.min(.7, Math.max(0, -tilt)), ee: on * Math.min(.8, Math.max(0, tilt)) };
      };
      s.onended = function () { if (me === turn && p) p.voice = null; }; s.start(A.currentTime + .12); now = s;
    });
  }
  G.hush = hush;
  G.say = function (who, text, o) {
    o = o || {}; speak(who, text); var b = btn(o.next || "Continue"); open([speaker(who), el("p", "line", text), o.sub ? el("p", "sub", o.sub) : null, b]); return tapped(b).then(function (x) { hush(); return x; });
  };
  G.tell = function (title, text, o) { o = o || {}; var b = btn(o.next || "Continue"); open([title ? el("h2", "", title) : null, text ? el("p", "line", text) : null, o.list ? list(o.list) : null, o.table ? kv(o.table) : null, o.src ? el("p", "src", o.src) : null, b]); return tapped(b); };
  function list(a) { var u = el("ul", "facts"); a.forEach(function (x) { u.appendChild(el("li", "", x)); }); return u; }
  function kv(rows) { var t = el("table", "kv"), b = el("tbody"); rows.forEach(function (r) { var tr = el("tr"), th = el("th", "", r[0]); th.scope = "row"; tr.appendChild(th); tr.appendChild(el("td", "", r[1])); b.appendChild(tr); }); t.appendChild(b); return t; }
  /* wait for the player to tap something in the room */
  G.find = function (hint, spots) {
    open([el("p", "sub", hint)]);
    return new Promise(function (ok) { spots.forEach(function (s) { E.spot(s.id, s.at, s.label, function () { G.sfx("tap"); E.clearSpots(); ok(s.id); }, s); }); });
  };
  /* tap several things, each says something, then move on */
  G.explore = function (hint, spots, done, min) {
    var seen = {}, res; function menu() {
      var n = Object.keys(seen).length, left = spots.length - n, b = n >= (min || 1) ? btn(done) : null;
      open([el("p", "sub", n ? (left ? "Seen " + n + " of " + spots.length + ". Keep looking, or move on when you are ready." : "You have seen everything.") : hint), b]); if (b) tapped(b).then(function () { E.clearSpots(); res(seen); });
    }
    return new Promise(function (ok) { res = ok; spots.forEach(function (s) { var sp = E.spot(s.id, s.at, s.label, function () { G.sfx("tap"); seen[s.id] = 1; sp.el.classList.add("done"); E.focus(sp.follow ? sp.follow() : sp.at, s.fov || 40, 800); var b = btn("Keep looking"); speak(s.who, s.text); open([speaker(s.who), el("p", "line", s.text), b]); tapped(b).then(function () { E.relax(700); menu(); }); }, s); }); menu(); });
  };

  /* ---------- questions ---------- */
  function option(text, small) { var b = el("button", "opt"); b.type = "button"; b.appendChild(el("span", "k")); var s = el("span", "", text); if (small) s.appendChild(el("small", "", small)); b.appendChild(s); return b; }
  var mark = function (q, ok, pick, right, why) { G.results.push({ q: q, ok: ok, pick: pick, right: right, why: why }); G.sfx(ok ? "yes" : "no"); };
  G.ask = function (d, o) {
    o = o || {}; var by = o.by, order = d.options.map(function (x, i) { return i; }), s = d.q.length;   /* same order every time, but not the content's order */
    for (var i = order.length - 1; i > 0; i--) { s = (s * 7 + 13) % 101; var j = s % (i + 1), t = order[i]; order[i] = order[j]; order[j] = t; }
    if (by) speak(by, d.q);
    return new Promise(function (ok) {
      var box = el("div", "opts"), B = []; order.forEach(function (i) { var b = option(d.options[i]); b.addEventListener("click", function () { pick(i); }); B[i] = b; box.appendChild(b); });
      open([by ? speaker(by) : null, o.lead ? el("p", "sub", o.lead) : null, el("h2", "", d.q), box]);
      function pick(i) {
        var good = i === d.answer; B.forEach(function (b, k) { b.disabled = true; if (k === d.answer) { b.classList.add("right"); b.firstChild.textContent = "✓"; } else if (k === i) { b.classList.add("wrong"); b.firstChild.textContent = "✕"; } else b.hidden = true; });
        mark(d.q, good, d.options[i], d.options[d.answer], d.why); var go = btn("Continue"); [el("p", "verdict " + (good ? "y" : "n"), good ? "That's it." : "Not this one."), el("p", "", d.why), go].forEach(function (n) { panel.appendChild(n); }); cover(); go.scrollIntoView({ block: "nearest" }); tapped(go).then(function () { ok(good); });
      }
    });
  };
  /* pick every line that belongs */
  G.pickAll = function (q, items, o) {
    return new Promise(function (ok) {
      var box = el("div", "opts"), go = btn(o.go || "Done"), B = items.map(function (it) { var b = option(it.t); b.setAttribute("aria-pressed", "false"); b.addEventListener("click", function () { var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.firstChild.textContent = on ? "✓" : ""; G.sfx("tap"); go.disabled = !B.some(function (x) { return x.getAttribute("aria-pressed") === "true"; }); }); box.appendChild(b); return b; });
      go.disabled = true; open([el("h2", "", q), o.sub ? el("p", "sub", o.sub) : null, box, go]);
      tapped(go).then(function () {
        var miss = [], extra = []; B.forEach(function (b, i) { var on = b.getAttribute("aria-pressed") === "true", yes = items[i].yes; b.disabled = true; b.removeAttribute("aria-pressed"); if (yes) { b.classList.add(on ? "right" : "wrong"); b.firstChild.textContent = on ? "✓" : "+"; if (!on) miss.push(items[i].t); } else if (on) { b.classList.add("wrong"); b.firstChild.textContent = "✕"; extra.push(items[i].t); } else b.classList.add("dimmed"); });
        var good = !miss.length && !extra.length; mark(q, good, good ? "All of it" : (miss.length ? "Left out: " + miss.join("; ") : "") + (extra.length ? (miss.length ? ". " : "") + "Not needed: " + extra.join("; ") : ""), items.filter(function (i) { return i.yes; }).map(function (i) { return i.t; }).join("; "), o.why);
        go.remove(); var g2 = btn("Continue"); [el("p", "verdict " + (good ? "y" : "n"), good ? "Complete." : miss.length ? "You left something out (marked +)." : "One of those isn't needed."), el("p", "", o.why), g2].forEach(function (n) { panel.appendChild(n); }); cover(); g2.scrollIntoView({ block: "nearest" }); tapped(g2).then(function () { ok(good); });
      });
    });
  };
  /* sort each line into one of two answers */
  G.sort = function (q, rows, two, o) {
    return new Promise(function (ok) {
      var u = el("ul", "swap"), go = btn(o.go || "Done"), val = rows.map(function () { return null; }), L = [];
      rows.forEach(function (r, i) { var li = el("li"), s = el("div", "seg"), t = el("span", "", r.t); s.setAttribute("role", "group"); s.setAttribute("aria-label", r.t); two.forEach(function (name, k) { var b = el("button", "", name); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.addEventListener("click", function () { G.sfx("tap"); val[i] = k; [].forEach.call(s.children, function (c, n) { c.setAttribute("aria-pressed", n === k); }); go.disabled = val.indexOf(null) >= 0; }); s.appendChild(b); }); li.appendChild(t); li.appendChild(s); u.appendChild(li); L.push(li); });
      go.disabled = true; open([o.by ? speaker(o.by) : null, el("h2", "", q), o.sub ? el("p", "sub", o.sub) : null, u, go]);
      tapped(go).then(function () {
        var bad = []; rows.forEach(function (r, i) { var y = val[i] === r.a; L[i].classList.add(y ? "right" : "wrong"); if (!y) bad.push(r.t); [].forEach.call(L[i].querySelectorAll("button"), function (b, k) { b.disabled = true; b.setAttribute("aria-pressed", k === r.a); }); });
        mark(q, !bad.length, bad.length ? "Mixed up: " + bad.join("; ") : "All correct", rows.map(function (r) { return r.t + ": " + two[r.a]; }).join("; "), o.why); go.remove(); var g2 = btn("Continue"); [el("p", "verdict " + (bad.length ? "n" : "y"), bad.length ? "Not quite: corrected above." : "That's it."), el("p", "", o.why), g2].forEach(function (n) { panel.appendChild(n); }); cover(); g2.scrollIntoView({ block: "nearest" }); tapped(g2).then(function () { ok(!bad.length); });
      });
    });
  };
  /* put lines in order: used for ISBAR */
  G.order = function (q, rows, o) {
    return new Promise(function (ok) {
      var n = 0, slips = 0, box = el("div", "opts"), head = el("p", "sub"), mix = rows.map(function (r, i) { return i; }); mix = [3, 0, 4, 2, 1].filter(function (i) { return i < rows.length; });
      function sub() { head.textContent = n < rows.length ? o.hint || "Next: " + rows[n].name : o.end || "Handover given."; }
      mix.forEach(function (i) { var b = option(rows[i].t); b.addEventListener("click", function () {
        if (i === n) { b.disabled = true; b.classList.remove("wrong"); b.classList.add("right"); b.firstChild.textContent = rows[i].k; G.sfx("tap"); n++; box.appendChild(b); [].slice.call(box.children).sort(function (x, y) { return (x.dataset.o || 99) - (y.dataset.o || 99); }); b.dataset.o = i; for (var k = 0; k < rows.length; k++) { var c = box.querySelector('[data-o="' + k + '"]'); if (c) box.insertBefore(c, box.children[k]); } sub();
          if (n === rows.length) { mark(q, slips === 0, slips ? slips + (slips === 1 ? " line" : " lines") + " out of order" : "In order", rows.map(function (r) { return r.k + ": " + (r.name || r.t); }).join(", "), o.why); var g2 = btn("Continue"); [el("p", "verdict " + (slips ? "n" : "y"), slips ? "All there, with " + slips + " out of order along the way." : o.good || "Clear and in order."), el("p", "", o.why), g2].forEach(function (x) { panel.appendChild(x); }); cover(); g2.scrollIntoView({ block: "nearest" }); tapped(g2).then(function () { ok(!slips); }); }
        } else { slips++; b.classList.add("wrong"); G.sfx("no"); setTimeout(function () { b.classList.remove("wrong"); }, 700); } }); box.appendChild(b); });
      sub(); open([el("h2", "", q), head, box]);
    });
  };
  /* free questioning: ask in any order, leave when ready */
  G.interview = function (title, qs, done) {
    var asked = {}; return new Promise(function (ok) {
      function menu() {
        var box = el("div", "opts"); qs.forEach(function (x) { if (asked[x.id]) return; var b = option(x.q); b.addEventListener("click", function () { G.sfx("tap"); asked[x.id] = 1; answer(x); }); box.appendChild(b); });
        var n = Object.keys(asked).length, go = n >= 3 ? btn(done, n === qs.length ? "go" : "go alt") : null; open([el("h2", "", title), el("p", "sub", n ? "Asked " + n + " of " + qs.length + "." : "Ask in any order. Decide when you have enough."), go, box]); if (go) tapped(go).then(function () { ok(asked); }); if (n === qs.length) box.remove();
      }
      function answer(x) { var i = 0; (function nxt() { var a = x.a[i++]; if (!a) return menu(); if (x.on) x.on(i); G.say(a[0], a[1], { sub: i === 1 ? "You: “" + (x.full || x.q) + "”" : "", next: x.a[i] ? "Continue" : "Next question" }).then(nxt); })(); }
      menu();
    });
  };
  G.ticks = function (q, items, o) {
    return new Promise(function (ok) { var box = el("div", "opts"), n = 0, go = btn(o.go); go.disabled = true; items.forEach(function (t) { var b = option(t[0], t[1]); b.setAttribute("aria-pressed", "false"); b.addEventListener("click", function () { if (b.getAttribute("aria-pressed") === "true") return; b.setAttribute("aria-pressed", "true"); b.firstChild.textContent = "✓"; G.sfx("tap"); go.disabled = ++n < items.length; }); box.appendChild(b); }); open([el("h2", "", q), o.sub ? el("p", "sub", o.sub) : null, box, go]); tapped(go).then(ok); });
  };

  /* ---------- clock, observations, places ---------- */
  G.clock = function (t, where) { $("#clock b").textContent = t; if (where) $("#clock span").textContent = where; };
  G.obs = null; G.target = null;
  G.vitals = function (v, quick) {
    G.target = v; if (!G.obs || quick) G.obs = Object.assign({}, v); $("#obs").hidden = false;
    Object.keys(v).forEach(function (k) { var d = $("#obs ." + k); if (!d) return; var old = d.textContent, n = String(v[k]); d.textContent = n; if (old !== n) { d.classList.remove("chg"); void d.offsetWidth; d.classList.add("chg"); } }); if (!quick) G.sfx("cuff"); G.obs = Object.assign({}, v);
  };
  G.fade = function (t, small) { var f = $("#fade"), p = f.firstElementChild; p.textContent = t || ""; if (small) p.appendChild(el("small", "", small)); f.classList.remove("clear"); return wait(calm ? 50 : 560); };
  G.reveal = function () { $("#fade").classList.add("clear"); return wait(calm ? 30 : 420); };
  var wait = G.wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  G.go = function (def, title, small) {
    G.clear(); E.clearSpots(); E.hand(null); var t0 = Date.now();
    var load = function () { return E.go(def).catch(function () { return new Promise(function (ok) { var f = $("#fade"), p = f.firstElementChild; p.textContent = "This scene did not load."; p.appendChild(el("small", "", "Check your signal, then try again.")); var b = btn("Try again"); b.style.marginTop = "18px"; f.style.pointerEvents = "auto"; p.appendChild(b); b.addEventListener("click", function () { f.style.pointerEvents = ""; p.textContent = title || ""; load().then(ok); }); }); }); };
    return G.fade(title, small).then(load).then(function () { G.sfxPlace(def.sound); return wait(Math.max(0, (title && !calm ? 1500 : 100) - (Date.now() - t0))); }).then(G.reveal);
  };

  /* ---------- monitor picture ---------- */
  var bump = function (x, m, s, a) { var d = (x - m) / s; return a * Math.exp(-d * d / 2); };
  var ecg = G.ecg = function (p) { return bump(p, .18, .022, .13) + bump(p, .305, .0075, -.13) + bump(p, .33, .0095, 1) + bump(p, .357, .009, -.24) + bump(p, .55, .040, .26); };
  var ple = function (p) { return bump(p, .42, .075, 1) + bump(p, .62, .09, .42); }, ph = { t: 0, b: 0 }, last = 0;
  function beat(t) { var hr = (G.obs && G.obs.hr) || 80, dt = Math.max(0, Math.min(.2, t - ph.t)); ph.t = t; ph.b += dt * hr / 60; var n = Math.floor(ph.b - .33); if (n !== last) { last = n; G.sfx("beep"); } return ph.b; }
  function trace(x, w, y, h, f, t, col, sec, lw) { /* sweeping trace with an erase gap, like a real screen */
    var b = ph.b, hr = ((G.obs && G.obs.hr) || 80) / 60, head = (t % sec) / sec * w; x.strokeStyle = col; x.lineWidth = lw || 2; x.lineJoin = "round"; x.beginPath(); var up = true;
    for (var i = 0; i <= w; i += 1.5) { var age = (head - i) / w * sec; if (age < 0) age += sec; if (age > sec * .95) { up = true; continue; } var p = b - age * hr; p = p - Math.floor(p); var yy = y - f(p) * h; if (up || Math.abs(i - head) < 1.5) { x.moveTo(i, yy); up = false; } else x.lineTo(i, yy); } x.stroke();
  }
  G.monitor = function (x, w, h, t) {
    var o = G.obs; beat(t); x.fillStyle = "#020405"; x.fillRect(0, 0, w, h); x.fillStyle = "#0c1a20"; x.fillRect(0, 0, w, h * .085); x.fillStyle = "#b9cdd4"; x.font = "600 " + h * .052 + "px ui-monospace,Menlo,monospace"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText($("#clock b").textContent, w * .02, h * .045); x.textAlign = "right"; x.fillText("ADULT", w * .98, h * .045); x.textAlign = "left";
    if (!o) { x.fillStyle = "#6d838c"; x.font = "600 " + h * .07 + "px system-ui"; x.textAlign = "center"; x.fillText("Connect patient", w / 2, h / 2); x.textAlign = "left"; return; }
    var W = w * .66; x.save(); x.beginPath(); x.rect(0, 0, W, h); x.clip(); trace(x, W, h * .40, h * .24, ecg, t, "#39e36b", 4, h * .008); trace(x, W, h * .66, h * .13, ple, t, "#3cc4ff", 4, h * .008); x.restore();
    x.font = "600 " + h * .045 + "px system-ui"; x.fillStyle = "#39e36b"; x.fillText("ECG II", w * .02, h * .125); x.fillStyle = "#3cc4ff"; x.fillText("SpO2", w * .02, h * .495);
    var big = function (lab, v, u, y, c, s) { x.fillStyle = c; x.font = "600 " + h * .045 + "px system-ui"; x.fillText(lab, W + w * .025, y - h * .095); x.font = "700 " + h * s + "px ui-monospace,Menlo,monospace"; x.fillText(v, W + w * .02, y); if (u) { x.font = "500 " + h * .04 + "px system-ui"; x.fillText(u, W + w * .235, y + h * .03); } };
    big("HR /min", o.hr, "", h * .235, "#39e36b", .17); big("SpO2 %", o.sp, "", h * .485, "#3cc4ff", .17); big("NIBP mmHg", o.bp, "", h * .73, "#ffd166", .105); big("RR /min", o.rr, "", h * .925, "#e8eef0", .09);
    x.strokeStyle = "#16262d"; x.lineWidth = 2; x.beginPath(); x.moveTo(W, h * .085); x.lineTo(W, h); x.moveTo(0, h * .74); x.lineTo(W, h * .74); x.stroke(); x.fillStyle = "#8aa1aa"; x.font = "500 " + h * .05 + "px system-ui"; x.fillText("Sinus rhythm", w * .02, h * .81); x.fillText("NIBP " + (o.at || ""), w * .02, h * .90);
  };
  function strip() { var c = $("#obs canvas"), x = c.getContext("2d"), w = 372, h = 60; if (c.width !== w) { c.width = w; c.height = h; } (function f(n) { requestAnimationFrame(f); if ($("#obs").hidden) return; var t = n / 1000; if (!(E.screens.screen && E.screens.screen.draw)) beat(E.time); x.clearRect(0, 0, w, h); if (G.o.strip === "spo2") trace(x, w, h * .84, h * .58, ple, E.time, "#67d4ff", 4, 2.6); else trace(x, w, h * .78, h * .66, ecg, E.time, "#6ee787", 4, 2.6); })(0); }

  /* ---------- sound, all made on the fly ---------- */
  var A = null, master, voiceGain, room = null, muted = false; try { muted = localStorage.getItem("dsy-pov-mute") === "1"; } catch (e) {}
  /* iPhones silence web sound when the ring switch is off. Asking for "playback", and keeping a silent track going, makes it
     behave like a video, which plays anyway. The same track says the lines if the main sound will not start. */
  var keep = null;
  function wake() {
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    if (!keep) { keep = document.createElement("audio"); keep.setAttribute("playsinline", ""); keep.preload = "auto"; quiet(); }
    if (keep.paused && !muted) { var q = keep.play(); if (q) q.catch(function () {}); }
    if (A && A.state !== "running") { var z = A.resume(); if (z) z.catch(function () {}); }
  }
  function quiet() { keep.loop = true; keep.src = (G.o.voices || "voice/") + "silence.mp3"; }
  function audio() { wake(); if (A) return; var C = window.AudioContext || window.webkitAudioContext; if (!C) return; A = new C(); master = A.createGain(); master.gain.value = muted ? 0 : .8; master.connect(A.destination); voiceGain = A.createGain(); voiceGain.gain.value = 1.25; voiceGain.connect(master); wake(); G.loadVoices(); }
  function tone(f, d, v, type, when) { var o = A.createOscillator(), g = A.createGain(), t = A.currentTime + (when || 0); o.type = type || "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .03); }
  G.sfx = function (k) { if (!A || muted) return; if (k === "tap") tone(520, .06, .05, "triangle"); if (k === "yes") { tone(660, .16, .07); tone(990, .24, .06, "sine", .09); } if (k === "no") tone(210, .22, .08, "triangle"); if (k === "beep" && G.beeps) tone(600 + ((G.obs && G.obs.sp) || 95) * 2.6, .09, .035); if (k === "cuff") { for (var i = 0; i < 9; i++) tone(74, .10, .10, "square", i * .12); } if (k === "page") { [0, .16, .32, .8, .96, 1.12].forEach(function (t) { tone(1480, .11, .06, "square", t); }); } if (k === "radio") { tone(1200, .07, .05, "square"); tone(900, .07, .05, "square", .09); } };
  /* a newborn's cry: short falling wails, each with the two bright bands a small throat makes */
  G.cry = function (n, soft) {
    if (!A || muted) return; var t = A.currentTime + .05, L = [.95, .70, 1.05, .60, .85, .75];
    for (var i = 0; i < (n || 5); i++) {
      var d = L[i % 6], o = A.createOscillator(), v = A.createOscillator(), vg = A.createGain(), g = A.createGain(), f0 = 430 + (i * 37 % 60); o.type = "sawtooth"; v.frequency.value = 7.5; vg.gain.value = 7 + i * 2 % 5; v.connect(vg); vg.connect(o.frequency);
      o.frequency.setValueAtTime(f0 * .82, t); o.frequency.linearRampToValueAtTime(f0 * 1.16, t + d * .22); o.frequency.linearRampToValueAtTime(f0 * 1.05, t + d * .65); o.frequency.exponentialRampToValueAtTime(f0 * .70, t + d);
      var pk = (soft || 1) * .75; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pk, t + .07); g.gain.setValueAtTime(pk, t + d * .6); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      [[1150, 5, 1], [3300, 6, .55], [5200, 6, .18]].forEach(function (b) { var f = A.createBiquadFilter(), q = A.createGain(); f.type = "bandpass"; f.frequency.value = b[0]; f.Q.value = b[1]; q.gain.value = b[2]; o.connect(f); f.connect(q); q.connect(g); });
      var z = noise(), zf = A.createBiquadFilter(), zg = A.createGain(); zf.type = "bandpass"; zf.frequency.value = 2600; zf.Q.value = .8; zg.gain.setValueAtTime(.0001, t + d); zg.gain.linearRampToValueAtTime((soft || 1) * .09, t + d + .10); zg.gain.linearRampToValueAtTime(.0001, t + d + .24); z.connect(zf); zf.connect(zg); zg.connect(master); z.start(t + d); z.stop(t + d + .26); /* the quick breath in between */
      g.connect(master); o.start(t); v.start(t); o.stop(t + d + .02); v.stop(t + d + .02); t += d + .27;
    }
  };
  function noise() { var b = A.createBuffer(1, A.sampleRate * 3, A.sampleRate), d = b.getChannelData(0), l = 0; for (var i = 0; i < d.length; i++) { l = (l + .035 * (Math.random() * 2 - 1)) / 1.035; d[i] = l * 5; } var s = A.createBufferSource(); s.buffer = b; s.loop = true; return s; }
  /* a wall clock: two seconds of soft tick, tock */
  function clockTick() { var r = A.sampleRate, b = A.createBuffer(1, r * 2, r), d = b.getChannelData(0); [0, 1].forEach(function (k) { for (var i = 0; i < r * .03; i++) { var t = i / r; d[k * r + i] = Math.exp(-t * 260) * (Math.sin(t * 6.283 * (k ? 1900 : 2300)) * .6 + (Math.random() - .5) * .5); } }); var s = A.createBufferSource(); s.buffer = b; s.loop = true; return s; }
  /* Only "road" has any rumble in it. A house, a yard and a ward must not sound like the ambulance moving. */
  G.sfxPlace = function (k) {
    if (!A) return; if (room) { var old = room; old.g.gain.cancelScheduledValues(A.currentTime); old.g.gain.setTargetAtTime(0, A.currentTime, .12); setTimeout(function () { old.n.forEach(function (n) { try { n.stop(); } catch (e) {} }); old.g.disconnect(); }, 900); room = null; } if (!k) return;
    var g = A.createGain(), N = [], level = { road: .42, night: .22, room: .05, ward: .05 }[k] || 0; g.gain.value = 0; g.connect(master);
    function add(n, to) { n.connect(to || g); n.start(); N.push(n); }
    function air(type, freq, v) { var f = A.createBiquadFilter(), q = A.createGain(); f.type = type; f.frequency.value = freq; f.Q.value = .5; q.gain.value = v; f.connect(q); q.connect(g); add(noise(), f); }
    if (k === "road") { air("lowpass", 260, 1); [47, 94, 141].forEach(function (q, i) { var o = A.createOscillator(), v = A.createGain(); o.type = "triangle"; o.frequency.value = q; v.gain.value = [.10, .05, .02][i]; v.connect(g); add(o, v); }); }
    if (k === "night") { var o = A.createOscillator(), v = A.createGain(), l = A.createOscillator(), lg = A.createGain(); o.frequency.value = 4100; v.gain.value = 0; l.type = "square"; l.frequency.value = 13; lg.gain.value = .006; lg.connect(v.gain); v.connect(g); add(l, lg); add(o, v); }
    if (k === "room") add(clockTick());
    if (k === "ward") air("highpass", 1500, .5);
    g.gain.setTargetAtTime(level, A.currentTime, .4); room = { g: g, n: N };
  };
  function sound() { var b = $("#snd"); b.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off"); b.innerHTML = muted ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9.5l5 5M22 9.5l-5 5"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>'; }

  /* ---------- start ---------- */
  G.boot = function (o) {
    panel = $("#panel"); E = G.engine = new PovEngine($("#view"), { base: "", people: o.people, tag: o.tag || "", spots: $("#spots") }); G.o = o;
    new ResizeObserver(cover).observe(panel); window.addEventListener("resize", cover); sound(); strip();
    $("#snd").addEventListener("click", function () { muted = !muted; try { localStorage.setItem("dsy-pov-mute", muted ? "1" : "0"); } catch (e) {} audio(); if (master) master.gain.value = muted ? 0 : .8; if (keep && muted) keep.pause(); sound(); });
    ["pointerup", "touchend", "click"].forEach(function (k) { document.addEventListener(k, function () { if (A) wake(); }, true); });
    var tb = $("#test"); if (tb) tb.addEventListener("click", function () { muted = false; try { localStorage.setItem("dsy-pov-mute", "0"); } catch (e) {} audio(); if (master) master.gain.value = .8; sound(); setTimeout(function () { speak("test", Object.keys(window.POV_VOICE || {})[0]); }, 250); $("#testmsg").hidden = false; });
    document.addEventListener("pointerdown", audio); document.addEventListener("keydown", audio);
    document.addEventListener("visibilitychange", function () { if (!A) return; if (document.hidden) { A.suspend(); if (keep) keep.pause(); } else wake(); });
    return E;
  };
  G.el = el; G.btn = btn; G.tapped = tapped; G.list = list;
})();
