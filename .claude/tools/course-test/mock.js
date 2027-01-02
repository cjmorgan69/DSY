/* Private test page for /ar/course/: an in-memory stand-in for Supabase, a test bar, and replacements for what a
   claude.ai page can't do (confirm, print, downloads). Nothing here reaches the website or the database.
   The functions mirror supabase/course-setup.sql and course-nominate.sql: change them together. */
(function () {
  "use strict";
  var KEY = "dsy-course-test-v2", DB, who = "L", n = 0;
  var id = function (p) { return p + "-" + (++DB.seq); };
  var now = function () { return new Date(Date.now() + (n++ % 1000)).toISOString(); };
  var today = function () { return new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Adelaide" }); };
  var PEOPLE = ["Ana", "Ben", "Cam", "Dee", "Eli"];
  var DAYS = [[0, "Induction (pre-course)", true], [1, "Infection control, operational safety, manual tasks"], [2, "Manual tasks (continued)"], [3, "Operational preparedness (GRN radio and MDT), DRiVE principles and knowledge"],
    [4, "DRiVE practical assessments"], [5, "Foundations of care, cardiac arrest, resuscitation"], [6, "Medical conditions"], [7, "Traumatic injuries"], [8, "Consolidation", true], [9, "Consolidation", true], [10, "Stress management (online webinar)"]];
  var DATES = [[0, "2027-02-01", "17:00", "18:30", "Port Neill"], [0, "2027-02-03", "15:30", "18:30", "Coffin Bay"], [0, "2027-02-04", "16:00", "19:00", "Tumby Bay"], [0, "2027-02-08", "15:30", "18:30", "Tumby Bay"],
    [1, "2027-02-06", "09:00", "16:00", "Cummins"], [1, "2027-02-13", "09:00", "16:00", "Cummins"], [2, "2027-02-07", "09:00", "13:30", "Cummins"], [2, "2027-02-14", "09:00", "13:30", "Cummins"],
    [3, "2027-02-21", "09:00", "13:30", "Tumby Bay"], [3, "2027-02-25", "17:00", "21:30", "Tumby Bay"], [4, "2027-02-27", "09:00", "16:00", "Cummins"], [4, "2027-02-28", "09:00", "16:00", "Cummins"],
    [5, "2027-03-06", "09:00", "16:00", "Cummins"], [5, "2027-03-07", "09:00", "16:00", "Cummins"], [6, "2027-03-13", "09:00", "16:00", "Cummins"], [6, "2027-03-14", "09:00", "16:00", "Cummins"],
    [7, "2027-03-20", "09:00", "16:00", "Cummins"], [7, "2027-03-21", "09:00", "16:00", "Cummins"], [8, "2027-04-03", "09:00", "16:00", "Cummins"], [8, "2027-04-04", "09:00", "16:00", "Cummins"], [9, "2027-04-17", "09:00", "16:00", "Cummins"], [9, "2027-04-18", "09:00", "16:00", "Cummins"]];
  function seed() {
    DB = { seq: 0, course_cohorts: [], course_days: [], course_workshops: [], course_students: [], course_bookings: [], course_attendance: [], course_unavailable: [], course_availability: [], course_events: [], course_induction: [] };
    DB.course_cohorts.push({ id: "g1", name: "2027 draft (test copy)", course_name: "Ambulance Responder Course", total_days: 10, cancel_cutoff_hours: 48, archived: false, phase: "booking", nominate_closes: null, created_at: now() });
    DAYS.forEach(function (d) { DB.course_days.push({ cohort_id: "g1", day_number: d[0], title: d[1], links: [], extra: !!d[2] }); });
    DATES.forEach(function (w) { DB.course_workshops.push({ id: id("w"), cohort_id: "g1", day_number: w[0], date: w[1], start_time: w[2] + ":00", end_time: w[3] + ":00", location: w[4], capacity: null, notes: "", cancelled: false }); });
    PEOPLE.forEach(function (p, i) { DB.course_students.push({ id: "s" + (i + 1), cohort_id: "g1", staff_id: "90000" + (i + 1), first_name: p, last_name: "Sample", active: true }); });
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* private mode: lasts until reload */ } }
  try { DB = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { DB = null; }
  if (!DB) seed();

  /* ---- tables ---- */
  var PK = { course_days: ["cohort_id", "day_number"], course_bookings: ["workshop_id", "student_id"], course_attendance: ["workshop_id", "student_id"], course_unavailable: ["student_id", "day_number"], course_induction: ["student_id", "item"] };
  var DEF = { course_cohorts: { course_name: "Ambulance Responder Course", archived: false, phase: "booking", nominate_closes: null, total_days: null }, course_workshops: { cancelled: false, notes: "", location: "" } };
  var copy = function (x) { return JSON.parse(JSON.stringify(x == null ? null : x)); };
  function from(t) {
    var op = "select", val, tests = [], sorts = [], one = false, p = {
      select: function () { return p; }, limit: function () { return p; }, single: function () { one = true; return p; },
      eq: function (c, v) { tests.push(function (r) { return r[c] === v; }); return p; }, in: function (c, v) { tests.push(function (r) { return v.indexOf(r[c]) > -1; }); return p; },
      order: function (c, o) { sorts.push([c, o && o.ascending === false ? -1 : 1]); return p; },
      insert: function (v) { op = "insert"; val = v; return p; }, update: function (v) { op = "update"; val = v; return p; }, upsert: function (v) { op = "upsert"; val = v; return p; }, delete: function () { op = "delete"; return p; },
      then: function (a, b) { return Promise.resolve().then(run).then(a, b); }
    };
    function run() {
      var hit = function (r) { return tests.every(function (f) { return f(r); }); }, out = [];
      if (op === "select") { out = DB[t].filter(hit).sort(function (a, b) { for (var i = 0; i < sorts.length; i++) { var c = sorts[i][0], x = a[c] == null ? "" : a[c], y = b[c] == null ? "" : b[c]; if (x !== y) return (x < y ? -1 : 1) * sorts[i][1]; } return 0; }); }
      else if (op === "update") DB[t].filter(hit).forEach(function (r) { Object.assign(r, val); });
      else if (op === "delete") DB[t] = DB[t].filter(function (r) { return !hit(r); });
      else [].concat(val).forEach(function (v) {
        var k = PK[t], old = op === "upsert" && k && DB[t].filter(function (r) { return k.every(function (c) { return r[c] === v[c]; }); })[0];
        if (old) { Object.assign(old, v); out.push(old); return; }
        var r = Object.assign({}, DEF[t], v); if (!k && !r.id) r.id = id("x"); if (!r.created_at) r.created_at = now(); DB[t].push(r); out.push(r);
      });
      save();
      return { data: copy(one ? out[0] : out), error: null };
    }
    return p;
  }

  /* ---- functions ---- */
  var by = function (t, f) { return DB[t].filter(f); }, fail = function (m) { throw new Error(m); };
  var co = function (c) { return by("course_cohorts", function (x) { return x.id === c; })[0]; }, ws = function (w) { return by("course_workshops", function (x) { return x.id === w; })[0]; };
  var isOpen = function (c) { return c.phase === "nominating" && today() <= c.nominate_closes; };
  var startsIn = function (w) { return (new Date(w.date + "T" + (w.start_time || "00:00:00")) - new Date()) / 36e5; };
  var opts = function (c, d) { return by("course_workshops", function (w) { return w.cohort_id === c && (d == null || w.day_number === d) && !w.cancelled && w.date >= today(); }); };
  var bk = function (w, s) { return by("course_bookings", function (b) { return b.workshop_id === w && b.student_id === s; })[0]; };
  var active = function (s) { return by("course_students", function (x) { return x.id === s; })[0].active; };
  var held = function (w, st) { return by("course_bookings", function (b) { return b.workshop_id === w && b.status === st && active(b.student_id); }).sort(function (a, b) { return a.booked_at < b.booked_at ? -1 : 1; }); };
  var ticked = function (w, s) { return DB.course_availability.some(function (v) { return v.workshop_id === w && v.student_id === s; }); };
  var done = function (c, d, s) { return DB.course_attendance.some(function (a) { var w = ws(a.workshop_id); return a.student_id === s && w.cohort_id === c && w.day_number === d && /^(present|late)$/.test(a.status); }); };
  function setBk(w, s, st) { var b = bk(w, s); if (!b) { b = { workshop_id: w, student_id: s }; DB.course_bookings.push(b); } b.status = st; b.booked_at = now(); }
  function ev(c, k, s, w, d, x) { DB.course_events.push({ id: ++DB.seq, cohort_id: c, kind: k, student_id: s, workshop_id: w, day_number: d, detail: x || "", at: now() }); }
  function un(s, d) { return by("course_unavailable", function (u) { return u.student_id === s && u.day_number === d; })[0]; }
  function setUn(s, d, v) { var u = un(s, d); if (!u) { u = { student_id: s, day_number: d, note: "", source: "student" }; DB.course_unavailable.push(u); } Object.assign(u, v, { sent_at: now() }); }
  function closeUn(s, d, st) { var u = un(s, d); if (u && u.status === "open") u.status = st; }
  function fill(w) { w = ws(w); if (w.cancelled || w.date < today()) return; var q; while ((w.capacity == null || held(w.id, "confirmed").length < w.capacity) && (q = held(w.id, "waitlist")[0])) { q.status = "confirmed"; closeUn(q.student_id, w.day_number, "booked"); ev(w.cohort_id, "promoted", q.student_id, w.id, w.day_number); } }
  function me() { return by("course_students", function (s) { return s.id === who && s.active; })[0] || fail("You are not on a course group yet. Ask your facilitator."); }
  function lead() { if (who !== "L") fail("Facilitators only."); }
  var RPC = {
    course_home: function () {
      var s = by("course_students", function (x) { return x.id === who && x.active; })[0];
      if (!s) return { enrolled: false, name: "Test leader", staff_id: "" };
      var c = co(s.cohort_id);
      return { enrolled: true, today: today(), student: s, cohort: { name: c.name, course_name: c.course_name, total_days: c.total_days, cutoff_hours: c.cancel_cutoff_hours, phase: c.phase, nominate_closes: c.nominate_closes, nominating: isOpen(c) },
        days: by("course_days", function (d) { return d.cohort_id === c.id; }).sort(function (a, b) { return a.day_number - b.day_number; }).map(function (d) { return { day: d.day_number, title: d.title, links: d.links, extra: d.extra }; }),
        workshops: by("course_workshops", function (w) { return w.cohort_id === c.id; }).sort(function (a, b) { return a.date + a.start_time < b.date + b.start_time ? -1 : 1; }).map(function (w) {
          var b = bk(w.id, s.id), a = DB.course_attendance.filter(function (x) { return x.workshop_id === w.id && x.student_id === s.id; })[0];
          return { id: w.id, day: w.day_number, date: w.date, start: (w.start_time || "").slice(0, 5), end: (w.end_time || "").slice(0, 5), location: w.location, notes: w.notes, capacity: w.capacity, cancelled: w.cancelled, booked: held(w.id, "confirmed").length, waitlist: held(w.id, "waitlist").length,
            my: b && b.status !== "cancelled" ? b.status : null, my_place: held(w.id, "waitlist").map(function (x) { return x.student_id; }).indexOf(s.id) + 1, can_make: ticked(w.id, s.id), attended: a ? a.status : null, can_cancel: startsIn(w) > c.cancel_cutoff_hours };
        }),
        unavailable: by("course_unavailable", function (u) { return u.student_id === s.id && u.status === "open"; }).map(function (u) { return { day: u.day_number, note: u.note, source: u.source, sent_at: u.sent_at }; }) };
    },
    course_book: function (a) {
      var s = me(), w = ws(a.p_workshop), c = co(w.cohort_id), kind = "booked";
      if (/^(planned|nominating|closed)$/.test(c.phase)) fail("Dates are not final yet. Tick the dates you can make on the AR course page; you are booked once they are confirmed.");
      if (w.cancelled) fail("That date has been cancelled.");
      if (done(c.id, w.day_number, s.id)) fail("You have already done Day " + w.day_number + ".");
      var others = opts(c.id, w.day_number).filter(function (x) { var b = bk(x.id, s.id); return x.id !== w.id && b && b.status === "confirmed"; });
      if (w.capacity != null && held(w.id, "confirmed").length >= w.capacity) {
        if (!a.p_waitlist) fail("That date is full.");
        if (others.length) fail("You are booked on another date for Day " + w.day_number + ". Cancel it first to wait for this one.");
        setBk(w.id, s.id, "waitlist"); ev(c.id, "waitlist", s.id, w.id, w.day_number); return RPC.course_home();
      }
      others.forEach(function (x) { if (startsIn(x) <= c.cancel_cutoff_hours) fail("That date is too close to change here. Contact your facilitator."); bk(x.id, s.id).status = "cancelled"; kind = "switched"; fill(x.id); });
      setBk(w.id, s.id, "confirmed");
      opts(c.id, w.day_number).forEach(function (x) { var b = bk(x.id, s.id); if (x.id !== w.id && b && b.status === "waitlist") b.status = "cancelled"; });
      closeUn(s.id, w.day_number, "booked"); ev(c.id, kind, s.id, w.id, w.day_number); return RPC.course_home();
    },
    course_cancel: function (a) { var s = me(), w = ws(a.p_workshop), b = bk(w.id, s.id), was = b.status; b.status = "cancelled"; ev(w.cohort_id, was === "waitlist" ? "left_waitlist" : "cancelled", s.id, w.id, w.day_number); fill(w.id); return RPC.course_home(); },
    course_cant_make: function (a) { var s = me(); if (a.p_withdraw) closeUn(s.id, a.p_day, "withdrawn"); else setUn(s.id, a.p_day, { note: a.p_note || "", status: "open", source: "student" }); ev(s.cohort_id, a.p_withdraw ? "withdrew" : "cant_make", s.id, null, a.p_day, a.p_withdraw ? "" : a.p_note); return RPC.course_home(); },
    course_nominate: function (a) {
      var s = me(), c = co(s.cohort_id), ids = a.p_none ? [] : a.p_workshops, all = opts(c.id, a.p_day).map(function (w) { return w.id; });
      if (!isOpen(c)) fail("Nominations have closed. Contact your facilitator to change your dates.");
      if (ids.some(function (i) { return all.indexOf(i) < 0; })) fail("One of those dates has changed. Reload the page and try again.");
      DB.course_availability = DB.course_availability.filter(function (v) { return v.student_id !== s.id || ws(v.workshop_id).day_number !== a.p_day || ids.indexOf(v.workshop_id) > -1; });
      ids.forEach(function (i) { if (!ticked(i, s.id)) DB.course_availability.push({ workshop_id: i, student_id: s.id, nominated_at: now() }); });
      if (a.p_none) setUn(s.id, a.p_day, { note: a.p_note || "", status: "open", source: "student" }); else closeUn(s.id, a.p_day, "withdrawn");
      return RPC.course_home();
    },
    course_nominate_open: function (a) {
      lead(); var c = co(a.p_cohort), first = opts(c.id).map(function (w) { return w.date; }).sort()[0];
      if (c.phase === "confirmed") fail("The dates for this group are already confirmed.");
      if (!a.p_closes || a.p_closes < today()) fail("Choose a closing date from today on.");
      if (!first) fail("Add the date options first.");
      if (a.p_closes >= first) fail("Close before the first date option (" + new Date(first + "T12:00").toLocaleDateString("en-AU", { day: "numeric", month: "short" }) + ").");
      c.phase = "nominating"; c.nominate_closes = a.p_closes;
    },
    course_nominate_close: function (a) { lead(); var c = co(a.p_cohort); c.phase = a.p_stop ? "booking" : "closed"; },
    course_decide: function (a) {
      lead(); var c = co(a.p_cohort), r = { booked: 0, waitlist: 0, flagged: 0, cancelled_dates: 0 };
      if (isOpen(c) || !/^(nominating|closed)$/.test(c.phase)) fail("This group is not waiting for a decision.");
      a.p_picks.map(ws).forEach(function (w) {
        var all = opts(c.id, w.day_number), d = w.day_number, st = by("course_students", function (s) { return s.cohort_id === c.id && s.active && !done(c.id, d, s.id); });
        var any = {}; st.forEach(function (s) { var u = un(s.id, d); any[s.id] = all.some(function (x) { return ticked(x.id, s.id); }) || !!(u && u.status === "open" && u.source === "student"); });
        all.forEach(function (x) { if (x.id === w.id) return; x.cancelled = true; r.cancelled_dates++; DB.course_bookings.forEach(function (b) { if (b.workshop_id === x.id) b.status = "cancelled"; }); });
        st.forEach(function (s) {
          var b = bk(w.id, s.id), u = un(s.id, d);
          if (ticked(w.id, s.id) || (b && b.status === "confirmed" && !any[s.id])) return;
          if (b) b.status = "cancelled";
          if (!(u && u.status === "open" && u.source === "student")) setUn(s.id, d, { note: "", status: "open", source: any[s.id] ? "no_match" : "no_answer" });
          ev(c.id, any[s.id] ? "flag_no_match" : "flag_no_answer", s.id, w.id, d); r.flagged++;
        });
        by("course_availability", function (v) { return v.workshop_id === w.id && st.some(function (s) { return s.id === v.student_id; }); }).sort(function (x, y) { return x.nominated_at < y.nominated_at ? -1 : 1; }).forEach(function (v) {
          var b = bk(w.id, v.student_id); if (b && b.status === "confirmed") return;
          var ok = w.capacity == null || held(w.id, "confirmed").length < w.capacity;
          setBk(w.id, v.student_id, ok ? "confirmed" : "waitlist"); closeUn(v.student_id, d, "booked"); ev(c.id, ok ? "auto_booked" : "waitlist", v.student_id, w.id, d); if (!ok) r.waitlist++;
        });
        r.booked += held(w.id, "confirmed").length;
      });
      c.phase = "confirmed"; return r;
    },
    course_promote: function (a) { fill(a.p_workshop); },
    course_account_status: function (a) { return by("course_students", function (s) { return s.cohort_id === a.p_cohort; }).map(function (s) { return { student_id: s.id, account: true, allowed: true }; }); },
    course_people: function () { return ["Fin", "Gia", "Hal"].map(function (p, i) { return { staff_id: "90001" + i, full_name: p + " Sample", teams: ["Test team"], signed_up: true }; }); },
    course_add_students: function (a) { a.p_people.forEach(function (p) { var s = by("course_students", function (x) { return x.cohort_id === a.p_cohort && x.staff_id === p.staff_id; })[0]; if (s) s.active = true; else DB.course_students.push({ id: id("s"), cohort_id: a.p_cohort, staff_id: p.staff_id, first_name: p.first_name, last_name: p.last_name, active: true }); }); bar(); },
    course_form: function () { return null; }
  };
  function rpc(f, a) { return Promise.resolve().then(function () { var keep = JSON.stringify(DB); try { var r = RPC[f](a || {}); save(); return { data: copy(r), error: null }; } catch (e) { DB = JSON.parse(keep); return { data: null, error: { message: e.message } }; } }); }
  window.supabase = { createClient: function () { return { from: from, rpc: rpc, auth: { getUser: function () { return Promise.resolve({ data: { user: { id: who } } }); } } }; } };

  /* ---- what a claude.ai page can't do ---- */
  var last = null, armed = false, ask = null, dlg = document.getElementById("ask");
  /* plain buttons: a sandboxed frame may block form submission, dialog forms included */
  dlg.addEventListener("click", function (e) { var v = e.target.value; if (!v) return; dlg.close(); if (v === "yes" && ask) { armed = true; ask.click(); armed = false; } });
  window.confirm = function (m) { if (armed) { armed = false; return true; } var el = last; document.getElementById("ask-text").textContent = m; ask = el; dlg.showModal(); return false; };
  function note(m) { var t = document.getElementById("toast"); t.textContent = m; t.className = ""; t.hidden = false; setTimeout(function () { t.hidden = true; }, 3000); }
  window.print = function () { note("Printing is left out of this test page."); };
  document.addEventListener("click", function (e) {
    last = e.target.closest("button,a,input,label");
    var a = e.target.closest("a[href]"), h = a && a.getAttribute("href");
    if (h && h[0] !== "#" && !/^https?:/.test(h)) { e.preventDefault(); note(/^data:/.test(h) ? "Calendar files are left out of this test page." : "That page isn't part of this test."); }
  }, true);

  /* ---- test bar ---- */
  function start(w) {
    who = w; window.DSY_GATE = { ready: Promise.resolve(w === "L" ? { role: "leader", name: "Test leader", facilitator: true } : { role: "member", name: "", facilitator: false }) };
    var old = document.getElementById("app"), el = old.cloneNode(false); old.replaceWith(el);
    if (location.hash) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = ""; } }
    window.startCourseApp(); bar(); window.scrollTo(0, 0);
  }
  function bar() {
    var s = document.getElementById("t-who"), list = by("course_students", function (x) { return x.active; });
    s.innerHTML = '<option value="L">Leader (you)</option>'; list.forEach(function (x) { var o = document.createElement("option"); o.value = x.id; o.textContent = "Student: " + x.first_name + " " + x.last_name; s.appendChild(o); });
    s.value = who;
  }
  document.getElementById("t-who").addEventListener("change", function (e) { start(e.target.value); });
  document.getElementById("t-fill").addEventListener("click", function () {
    var c = by("course_cohorts", isOpen)[0]; if (!c) return note("Open availability first, as the leader.");
    /* made-up answers: most can do the 13/14 Feb weekend; one can't do any Day 3; the last student leaves some days blank */
    by("course_students", function (s) { return s.active && s.cohort_id === c.id; }).forEach(function (s, i) {
      DB.course_days.forEach(function (d) {
        if (d.cohort_id !== c.id) return;
        var o = opts(c.id, d.day_number), u = un(s.id, d.day_number);
        if (!o.length || (u && u.status === "open") || o.some(function (w) { return ticked(w.id, s.id); }) || (i === 4 && d.day_number > 5)) return;
        if (i === 2 && d.day_number === 3) return setUn(s.id, 3, { note: "Away that week", status: "open", source: "student" });
        o.forEach(function (w, k) { var yes = d.day_number === 0 ? k === i % o.length : d.day_number < 3 ? (k === 1 ? i !== 3 : i === 0 || i === 3) : (i + d.day_number) % 3 === 0 || (i + d.day_number + k) % 2 === 0; if (yes) DB.course_availability.push({ workshop_id: w.id, student_id: s.id, nominated_at: now() }); });
      });
    });
    save(); start(who); note("Answers added for everyone who hadn't answered.");
  });
  document.getElementById("t-reset").addEventListener("click", function () { if (!confirm("Start the test again? Everything you have done here is cleared.")) return; seed(); save(); start("L"); });
  window.startTest = function () { start("L"); };
})();
