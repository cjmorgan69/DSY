/* AR course bookings (Supabase version, 13 Nov 2026).
   Students: see their days, book or switch dates, join a waiting list, say they can't make a day, add to calendar.
   Facilitators: groups, dates (add, edit, cancel), the roll (present, late, left early, absent + note),
   students (paste IDs), progress (print a record), recent changes, and group setup (days and their material).
   Availability first (2 Jan 2027, supabase/course-nominate.sql): a group can be put in a "nominating" phase, where students
   tick every date they can make; the facilitator then confirms one date per day (Availability tab) and students are booked.
   Booking rules live in the database functions (supabase/course-setup.sql); facilitators edit the tables directly. */
(function () {
  "use strict";
  var SB_URL = "https://ekaodnbnpsuayvmxvxbm.supabase.co";
  var SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVrYW9kbmJucHN1YXl2bXh2eGJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NzIxMzQsImV4cCI6MjEwNzM0ODEzNH0.q3lTeCQAQjYeMUNl6lwsrxUAsTijJikABW4Ua2N4bmI";
  var sb = window.supabase.createClient(SB_URL, SB_KEY);
  var app = document.getElementById("app");
  var S = { me: null, home: null, cohorts: [], cohortId: null, d: null, draft: {}, adding: false, naOpen: {}, building: false, picking: false, people: null, pTeam: "", pQ: "", pSel: {}, pick: {} };
  var ATT = { present: "Present", late: "Late", left_early: "Left early", absent: "Absent" };
  var DONE = { present: 1, late: 1 };

  /* ------------------------------ helpers ------------------------------ */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function hm(t) { return t ? String(t).slice(0, 5) : ""; }
  function toDate(iso) { var p = String(iso).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(iso) { return iso ? toDate(iso).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : ""; }
  function shortDate(iso) { return iso ? toDate(iso).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }) : ""; }
  function fmtStamp(ts) { var d = new Date(ts); return d.toLocaleDateString("en-AU", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" }); }
  function todayIso() { return new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Adelaide" }); }
  function timeText(w) { var a = hm(w.start || w.start_time), b = hm(w.end || w.end_time); return a ? a + (b ? "–" + b : "") : "Time to be confirmed"; }
  function toast(msg, bad) {
    var t = $("toast"); t.textContent = msg; t.className = bad ? "bad" : ""; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, 3500);
  }
  function fail(e) { console.error(e); toast((e && (e.message || e.error_description)) || "Something went wrong. Try again.", true); }
  function busy(on) { document.body.classList.toggle("busy", !!on); }
  function q(p) { return p.then(function (r) { if (r.error) throw r.error; return r.data; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function whenBox(iso) {
    var d = toDate(iso);
    return '<div class="when"><span class="dow">' + d.toLocaleDateString("en-AU", { weekday: "short" }) + '</span><span class="dom">' + d.getDate() +
      '</span><span class="mon">' + d.toLocaleDateString("en-AU", { month: "short" }) + "</span></div>";
  }
  function icsLink(w, title, course) {
    var day = String(w.date).replace(/-/g, ""), st = hm(w.start || w.start_time), en = hm(w.end || w.end_time), lines;
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    if (st) {
      var s = day + "T" + st.replace(":", "") + "00", e;
      if (en) e = day + "T" + en.replace(":", "") + "00";
      else { var h = +st.slice(0, 2) + 4; e = day + "T" + pad(Math.min(h, 23)) + st.slice(3, 5) + "00"; }
      lines = ["DTSTART:" + s, "DTEND:" + e];
    } else {
      var n = toDate(w.date); n.setDate(n.getDate() + 1);
      lines = ["DTSTART;VALUE=DATE:" + day, "DTEND;VALUE=DATE:" + n.getFullYear() + pad(n.getMonth() + 1) + pad(n.getDate())];
    }
    var clean = function (t) { return String(t || "").replace(/[\\;,]/g, function (c) { return "\\" + c; }).replace(/\n/g, "\\n"); };
    var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DSY Training//AR course//EN", "BEGIN:VEVENT",
      "UID:" + w.id + "@dsytraining.com", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"]
      .concat(lines, ["SUMMARY:" + clean(course + ": " + title), "LOCATION:" + clean(w.location), "DESCRIPTION:" + clean(w.notes),
        "END:VEVENT", "END:VCALENDAR"]).join("\r\n");
    return '<a class="btn ghost" href="data:text/calendar;charset=utf-8,' + encodeURIComponent(body) + '" download="ar-day-' + esc(w.day || w.day_number) + '.ics">Add to calendar</a>';
  }
  function header(sub, extra) {
    return '<header class="top"><div class="brand"><div class="brand-icon"><img src="/microlearning/shared/dsy-logo.png" alt="" width="40" height="40"></div><div><h1>' + esc(sub.title) + "</h1><p>" + esc(sub.line) + "</p></div></div>" +
      '<div class="row">' + (extra || "") + '<a class="link" href="/signin/?out=1">Sign out</a></div></header>';
  }
  function tracker(states) {
    return '<ol class="days">' + states.map(function (x) { return '<li class="' + x.state + '" title="' + dayName(x.day) + '">' + (x.day === 0 ? "I" : x.day) + "</li>"; }).join("") + "</ol>" +
      '<div class="legend"><span><i class="done"></i>Done</span><span><i class="booked"></i>Booked</span><span><i class="part"></i>Left early</span><span><i></i>To book</span></div>';
  }

  /* ------------------------------ routing ------------------------------ */
  function route() {
    var h = location.hash.slice(1);
    if (!S.me) return;
    if (h !== S.lastHash) { S.draft = {}; S.lastHash = h; }
    S.preview = false;
    if (h === "student" || !S.me.facilitator) return loadStudent();
    if (!S.d) return loadFacilitator();
    renderFac();
  }
  window.addEventListener("hashchange", route);

  DSY_GATE.ready.then(function (me) {
    S.me = me;
    return sb.auth.getUser().then(function (r) { S.uid = r.data && r.data.user && r.data.user.id; });
  }).then(route).catch(fail);

  /* ============================== STUDENT ============================== */
  function loadStudent() {
    busy(true);
    q(sb.rpc("course_home")).then(function (h) { S.home = h; renderStudent(); }).catch(function (e) {
      app.innerHTML = '<main class="wrap"><div class="panel pad stack"><h2>Could not load your course</h2><p class="muted">' + esc(e.message) + '</p><button class="btn" onclick="location.reload()">Try again</button></div></main>';
    }).then(function () { busy(false); });
  }
  function studentDays(h) {
    var nums = {};
    h.days.forEach(function (d) { nums[d.day] = 1; });
    h.workshops.forEach(function (w) { nums[w.day] = 1; });
    var max = h.cohort.total_days || 0, list = Object.keys(nums).map(Number);
    for (var i = 1; i <= max; i++) if (!nums[i]) list.push(i);
    list.sort(function (a, b) { return a - b; });
    var today = h.today;
    return list.map(function (day) {
      var ws = h.workshops.filter(function (w) { return w.day === day; }), state = "open", doneOn = null;
      ws.forEach(function (w) {
        if (DONE[w.attended]) { state = "done"; doneOn = w; }
        else if (state !== "done" && w.attended === "left_early") state = "part";
        else if (state === "open" && w.my === "confirmed" && !w.cancelled && w.date >= today) state = "booked";
      });
      var meta = h.days.filter(function (d) { return d.day === day; })[0] || { title: "", links: [] };
      return { day: day, state: state, title: meta.title, links: meta.links || [], ws: ws, doneOn: doneOn };
    });
  }
  function linksHtml(links) {
    if (!links || !links.length) return "";
    return '<div class="links">' + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label || l.url) + "</a>"; }).join("") + "</div>";
  }
  function renderStudent() {
    var h = S.home, me = S.me;
    var facLink = me.facilitator ? '<a class="link" href="#dates">Facilitator view</a>' : "";
    if (!h.enrolled) {
      app.innerHTML = '<main class="wrap">' + header({ title: "AR course", line: h.name || "" }, facLink) +
        '<section class="panel pad stack"><h2>You are not on a course group yet</h2><p class="muted">Your facilitator adds you to a group using your ambulance ID' +
        (h.staff_id ? " (" + esc(h.staff_id) + ")" : "") + '. Once you are added, your course days and dates show here.</p></section></main>';
      return;
    }
    // Only the course days count: consolidation days (course_days.extra) are extra.
    var xtra = {}; (h.days || []).forEach(function (x) { if (x.extra) xtra[x.day] = true; });
    if (h.cohort.phase === "planned") return renderPlanned(h, facLink);
    if (collecting(h.cohort.phase)) return renderNominate(h, facLink);
    var days = studentDays(h), total = h.cohort.total_days || days.filter(function (x) { return !xtra[x.day]; }).length;
    var done = days.filter(function (x) { return x.state === "done" && !xtra[x.day]; }).length;
    var today = h.today, title = function (d) { return d.day === 0 ? d.title || "Induction" : "Day " + d.day + (d.title ? " · " + d.title : ""); };
    var html = '<main class="wrap">' + header({ title: h.cohort.course_name, line: h.student.first_name + " " + h.student.last_name + " · " + h.cohort.name }, facLink);

    html += '<section class="panel pad stack"><div class="dayhead"><h2>Your progress</h2><span class="count">' + done + " of " + total + " days</span></div>" + tracker(days) +
      (done >= total && total ? '<div class="done-badge">Course days complete. Well done.</div>' : "") + "</section>";
    if (h.cohort.phase === "confirmed" && done < total) {
      html += '<div class="done-badge">The course dates are confirmed. You are booked on each confirmed date you said you could make. Check your days below.</div>';
    }

    // dates the facilitator cancelled under a booking
    days.forEach(function (x) {
      x.ws.forEach(function (w) {
        if (w.cancelled && w.my === "confirmed" && w.date >= today && x.state !== "done") {
          html += '<div class="na-sent"><div><b>Your ' + esc(title(x)) + " date on " + esc(fmtDate(w.date)) + " has been cancelled.</b><span>Choose another date below, or tell your facilitator you can't make it.</span></div></div>";
        }
      });
    });

    var next = null;
    days.forEach(function (x) { x.ws.forEach(function (w) { if (w.my === "confirmed" && !w.cancelled && w.date >= today && (!next || w.date < next.w.date)) next = { w: w, x: x }; }); });
    if (next) {
      html += '<section class="stack"><h2>Your next day</h2><div class="panel pad next stack"><span class="eyebrow">' + esc(fmtDate(next.w.date)) + " · " + esc(timeText(next.w)) + "</span>" +
        "<h3>" + esc(title(next.x)) + "</h3>" + (next.w.location ? "<p>" + esc(next.w.location) + "</p>" : "") + (next.w.notes ? '<p class="muted small">' + esc(next.w.notes) + "</p>" : "") +
        linksHtml(next.x.links) + '<div class="row">' + icsLink(next.w, title(next.x), h.cohort.course_name) + "</div></div></section>";
    }

    html += '<section class="stack"><h2>Book your dates</h2><p class="small muted">Tapping Book reserves your place on that date.</p>';
    days.forEach(function (x) {
      var chip = { done: '<span class="chip good">Done</span>', booked: '<span class="chip hi">Booked</span>', part: '<span class="chip warn">Left early</span>', open: '<span class="chip">To book</span>' }[x.state];
      html += '<div class="stack"><div class="dayhead"><h3>' + esc(title(x)) + "</h3>" + chip + "</div>" + linksHtml(x.links);
      if (x.state === "done") {
        html += '<p class="muted small">Done on ' + esc(fmtDate(x.doneOn.date)) + ".</p></div>";
        return;
      }
      var bookedHere = x.ws.some(function (w) { return w.my === "confirmed" && !w.cancelled && w.date >= today; });
      var list = x.ws.filter(function (w) { return w.date >= today && (!w.cancelled || w.my === "confirmed"); });
      if (!list.length) html += '<p class="muted small">No dates yet for this day.</p>';
      else {
        html += '<ul class="panel sessions">' + list.map(function (w) {
          var full = w.capacity != null && w.booked >= w.capacity, act = "", info = [];
          if (w.cancelled) info.push('<span class="chip bad">Cancelled</span>');
          else if (w.capacity != null) info.push('<span class="chip' + (full ? " warn" : "") + '">' + (full ? "Full" : (w.capacity - w.booked) + " place" + (w.capacity - w.booked === 1 ? "" : "s") + " left") + "</span>");
          if (w.my === "confirmed" && !w.cancelled) {
            info.push('<span class="chip good">You are booked</span>');
            act = w.can_cancel ? '<button class="btn danger" data-act="cancel" data-id="' + w.id + '">Cancel</button>'
              : '<span class="small muted">Less than ' + h.cohort.cutoff_hours + " h away: contact your facilitator to change</span>";
          } else if (w.my === "waitlist") {
            info.push('<span class="chip hi">Waiting list #' + w.my_place + "</span>");
            act = '<button class="btn ghost" data-act="cancel" data-id="' + w.id + '">Leave list</button>';
          } else if (!w.cancelled) {
            if (full) act = bookedHere ? "" : '<button class="btn ghost" data-act="wait" data-id="' + w.id + '">Join waiting list</button>';
            else act = '<button class="btn" data-act="book" data-id="' + w.id + '">' + (bookedHere ? "Switch to this date" : "Book") + "</button>";
          }
          return '<li class="session' + (w.cancelled ? " cancelled" : "") + '">' + whenBox(w.date) + '<div class="what"><span class="t">' + esc(timeText(w)) + "</span>" +
            (w.location ? '<span class="small muted">' + esc(w.location) + "</span>" : "") + (w.notes ? '<span class="small muted">' + esc(w.notes) + "</span>" : "") +
            '<span class="row">' + info.join("") + '</span></div><div class="act">' + act + "</div></li>";
        }).join("") + "</ul>";
      }
      var na = h.unavailable.filter(function (u) { return u.day === x.day; })[0];
      if (na && na.source && na.source !== "student") {
        html += '<div class="na-sent"><div><b>' + (na.source === "no_answer" ? "You didn't answer for this day, so you are not booked." : "The confirmed date isn't one you said you could make, so you are not booked.") +
          "</b><span>If you can make it after all, book it above. Otherwise, contact your facilitator: they can see you need another date.</span></div></div>";
      } else if (na) {
        html += '<div class="na-sent"><div><b>You told your facilitator you can\'t make any of these dates.</b>' + (na.note ? '<span class="muted">"' + esc(na.note) + '"</span>' : "") +
          '</div><button class="btn ghost" data-act="na-withdraw" data-day="' + x.day + '">Take back</button></div>';
      } else if (!bookedHere && list.length) {
        if (S.naOpen[x.day]) {
          html += '<div class="na-form"><b>Can\'t make any of the ' + dayName(x.day) + ' dates?</b><span class="small muted">Your facilitator will see this and may add another date.</span>' +
            '<textarea id="na-' + x.day + '" maxlength="300" placeholder="Optional note, e.g. working every Saturday in March"></textarea>' +
            '<div class="na-actions"><button class="btn" data-act="na-send" data-day="' + x.day + '">Send</button><button class="btn ghost" data-act="na-toggle" data-day="' + x.day + '">Never mind</button></div></div>';
        } else html += '<button class="link na-link" data-act="na-toggle" data-day="' + x.day + '">Can\'t make any of these dates?</button>';
      }
      html += "</div>";
    });
    html += "</section>";
    html += '<p class="small muted">Cancelling or changing a date closes ' + h.cohort.cutoff_hours + " hours before it starts. If a full date frees up, the first person on its waiting list is booked automatically.</p></main>";
    app.innerHTML = html;
  }
  function collecting(phase) { return phase === "nominating" || phase === "closed"; }
  /* Availability first: tick every date you can make. Each tap saves the whole answer for that day (course_nominate). */
  function nomDays(h) {
    return studentDays(h).map(function (x) {
      x.opts = x.ws.filter(function (w) { return !w.cancelled && w.date >= h.today; });
      x.na = h.unavailable.filter(function (u) { return u.day === x.day; })[0];
      x.answered = !!x.na || x.opts.some(function (w) { return w.can_make; });
      return x;
    });
  }
  function renderNominate(h, facLink) {
    var days = nomDays(h), ask = days.filter(function (x) { return x.opts.length && x.state !== "done"; });
    var n = ask.filter(function (x) { return x.answered; }).length, open = h.cohort.nominating, closes = h.cohort.nominate_closes;
    var html = '<main class="wrap avail">' + header({ title: "Your availability", line: h.cohort.course_name + " · " + h.student.first_name + " " + h.student.last_name + " · " + h.cohort.name }, facLink);
    html += '<div class="notbook"><b>This is not a booking.</b> ' + (open ? "You are only telling us which dates you could come. Nothing is booked until your facilitator confirms the dates." : "Nothing is booked yet. Your facilitator is still choosing the dates.") + "</div>";
    html += '<section class="panel pad next stack"><div class="dayhead"><h2>' + (open ? "Which dates can you make?" : "Nominations have closed") + "</h2>" +
      (open ? '<span class="chip warn closes">Closes ' + esc(shortDate(closes).replace(",", "")) + "</span>" : "") + "</div>" +
      (open ? "<p>Tick <b>every</b> date you can make, not just your favourite. Your facilitator then picks the date that suits the most people for each day, and you are booked on it automatically.</p>" +
        '<p class="small muted">Your ticks save as you go. You can change them until the end of ' + esc(fmtDate(closes)) + ".</p>"
        : "<p>Your facilitator is choosing the final dates. They show here once they are confirmed. To change an answer, contact your facilitator.</p>") +
      '<div class="count">' + n + " of " + ask.length + " days answered" + (n === ask.length && n ? " ✓" : "") + "</div>" +
      (h.workshops.some(function (w) { return w.my && !w.cancelled && w.date >= h.today; }) ? '<p class="small muted">Dates you booked earlier are not final. Tick them here as well if you can still make them.</p>' : "") + "</section>";
    html += '<section class="stack"><h2>' + (open ? "Tick all you can make" : "Your answers") + "</h2>";
    days.forEach(function (x) {
      var name = x.day === 0 ? x.title || "Induction" : "Day " + x.day + (x.title ? " · " + x.title : "");
      var chip = x.state === "done" ? '<span class="chip good">Done</span>' : !x.opts.length ? "" : x.na ? '<span class="chip warn">None suit</span>' : x.answered ? '<span class="chip good">Answered</span>' : '<span class="chip">' + (open ? "To answer" : "No answer") + "</span>";
      html += '<div class="stack"><div class="dayhead"><h3>' + esc(name) + "</h3>" + chip + "</div>" + linksHtml(x.links);
      if (x.state === "done") { html += '<p class="muted small">Done on ' + esc(fmtDate(x.doneOn.date)) + ".</p></div>"; return; }
      if (!x.opts.length) { html += '<p class="muted small">Date to be advised.</p></div>'; return; }
      html += '<ul class="panel sessions">' + x.opts.map(function (w) {
        return '<li><label class="session tick' + (w.can_make ? " on" : "") + '"><input type="checkbox" class="nom" data-id="' + w.id + '" data-day="' + x.day + '"' + (w.can_make ? " checked" : "") + (open ? "" : " disabled") + ">" + whenBox(w.date) +
          '<span class="what"><span class="t">' + esc(timeText(w)) + "</span>" + (w.location ? '<span class="small muted">' + esc(w.location) + "</span>" : "") +
          (w.notes ? '<span class="small muted">' + esc(w.notes) + "</span>" : "") + "</span>" + '<span class="small tick-word">' + (w.can_make ? "I can make it" : open ? "Tick if you can" : "") + "</span></label></li>";
      }).join("") + "</ul>";
      if (x.na) {
        html += '<div class="na-sent"><div><b>You said you can\'t make any of these dates.</b>' + (x.na.note ? '<span class="muted">"' + esc(x.na.note) + '"</span>' : "") + (open ? "<span>If that changes, tick a date.</span>" : "") +
          "</div>" + (open ? '<button class="btn ghost" data-act="nom-clear" data-day="' + x.day + '">Take back</button>' : "") + "</div>";
      } else if (open && S.naOpen[x.day]) {
        html += '<div class="na-form"><b>Can\'t make any of the ' + dayName(x.day) + ' dates?</b><span class="small muted">This clears any ticks for the day. Your facilitator will see it.</span>' +
          '<textarea id="na-' + x.day + '" maxlength="300" placeholder="Optional note, e.g. away all of March"></textarea>' +
          '<div class="na-actions"><button class="btn" data-act="nom-none" data-day="' + x.day + '">Send</button><button class="btn ghost" data-act="na-toggle" data-day="' + x.day + '">Never mind</button></div></div>';
      } else if (open) html += '<button class="link na-link" data-act="na-toggle" data-day="' + x.day + '">Can\'t make any of these dates?</button>';
      html += "</div>";
    });
    app.innerHTML = html + "</section></main>";
  }
  /* Availability first, but not opened yet: no dates and no Book buttons, so nobody books by mistake. */
  function renderPlanned(h, facLink) {
    app.innerHTML = '<main class="wrap avail">' + header({ title: "Your availability", line: h.cohort.course_name + " · " + h.student.first_name + " " + h.student.last_name + " · " + h.cohort.name }, facLink) +
      '<section class="panel pad next stack"><h2>Nothing to do yet</h2><p>Your facilitator will soon ask which course dates you can make. The date options show here once that opens.</p></section>' +
      '<section class="stack"><h2>Course days</h2><ul class="panel sessions">' + studentDays(h).map(function (x) {
        return '<li class="person"><div class="who"><b>' + esc(x.day === 0 ? x.title || "Induction" : "Day " + x.day + (x.title ? " · " + x.title : "")) + "</b></div>" + (x.state === "done" ? '<span class="chip good">Done</span>' : "") + "</li>";
      }).join("") + "</ul></section></main>";
  }
  function studentCall(name, args, msg) {
    busy(true);
    q(sb.rpc(name, args)).then(function (h) { S.home = h; S.naOpen = {}; renderStudent(); if (msg) toast(msg); }).catch(function (e) { if (name === "course_nominate") renderStudent(); fail(e); }).then(function () { busy(false); });
  }

  /* ============================ FACILITATOR ============================ */
  function loadFacilitator(keepTab) {
    busy(true);
    return q(sb.from("course_cohorts").select("*").order("created_at", { ascending: false })).then(function (cs) {
      S.cohorts = cs;
      var saved = store("dsy-course-cohort");
      S.cohortId = cs.some(function (c) { return c.id === S.cohortId; }) ? S.cohortId : cs.some(function (c) { return c.id === saved; }) ? saved : (cs.filter(function (c) { return !c.archived; })[0] || cs[0] || {}).id || null;
      return loadCohort();
    }).catch(function (e) {
      app.innerHTML = '<main class="wrap"><div class="panel pad stack"><h2>Could not load the course</h2><p class="muted">' + esc(e.message) +
        '</p><p class="small muted">If this says a table does not exist, the database setup (supabase/course-setup.sql) has not been run yet.</p></div></main>';
    }).then(function () { busy(false); });
  }
  function loadCohort() {
    if (!S.cohortId) { S.d = { none: true }; renderFac(); return Promise.resolve(); }
    store("dsy-course-cohort", S.cohortId);
    var id = S.cohortId, d = {};
    return Promise.all([
      q(sb.from("course_days").select("*").eq("cohort_id", id).order("day_number")),
      q(sb.from("course_workshops").select("*").eq("cohort_id", id).order("date").order("start_time")),
      q(sb.from("course_students").select("*").eq("cohort_id", id).order("first_name")),
      q(sb.from("course_events").select("*").eq("cohort_id", id).order("at", { ascending: false }).limit(150)),
      q(sb.rpc("course_account_status", { p_cohort: id }))
    ]).then(function (r) {
      d.days = r[0]; d.workshops = r[1]; d.students = r[2]; d.events = r[3]; d.accounts = {};
      (r[4] || []).forEach(function (a) { d.accounts[a.student_id] = a; });
      var wids = d.workshops.map(function (w) { return w.id; }), sids = d.students.map(function (s) { return s.id; });
      return Promise.all([
        wids.length ? q(sb.from("course_bookings").select("*").in("workshop_id", wids)) : [],
        wids.length ? q(sb.from("course_attendance").select("*").in("workshop_id", wids)) : [],
        sids.length ? q(sb.from("course_unavailable").select("*").in("student_id", sids).eq("status", "open")) : [],
        sids.length ? q(sb.from("course_induction").select("*").in("student_id", sids)) : [],
        wids.length ? q(sb.from("course_availability").select("workshop_id,student_id").in("workshop_id", wids)) : []
      ]);
    }).then(function (r) {
      d.bookings = r[0]; d.attendance = r[1]; d.unavailable = r[2];
      d.ind = {}; (r[3] || []).forEach(function (x) { if (x.done) d.ind[x.student_id + "|" + x.item] = x; });
      d.can = {}; (r[4] || []).forEach(function (x) { d.can[x.workshop_id + "|" + x.student_id] = 1; });
      index(d); S.d = d; renderFac();
    });
  }
  function index(d) {
    d.cohort = S.cohorts.filter(function (c) { return c.id === S.cohortId; })[0];
    d.byStudent = {}; d.students.forEach(function (s) { d.byStudent[s.id] = s; });
    d.book = {}; d.bookings.forEach(function (b) { d.book[b.workshop_id + "|" + b.student_id] = b; });
    d.att = {}; d.attendance.forEach(function (a) { d.att[a.workshop_id + "|" + a.student_id] = a; });
    d.active = d.students.filter(function (s) { return s.active; });
    var nums = {}; d.days.forEach(function (x) { nums[x.day_number] = 1; }); d.workshops.forEach(function (w) { nums[w.day_number] = 1; });
    for (var i = 1; i <= (d.cohort.total_days || 0); i++) nums[i] = 1;
    d.dayList = Object.keys(nums).map(Number).sort(function (a, b) { return a - b; });
    d.dayTitle = {}; d.extra = {}; d.days.forEach(function (x) { d.dayTitle[x.day_number] = x.title; if (x.extra) d.extra[x.day_number] = true; });
  }
  function nameOf(s) { return s ? (s.first_name + " " + s.last_name).trim() || s.staff_id : "Someone"; }
  function dayName(n) { return +n === 0 ? "Induction" : "Day " + n; }
  function dayLabel(d, n) { return +n === 0 ? (d.dayTitle[0] || "Induction") : "Day " + n + (d.dayTitle[n] ? " · " + d.dayTitle[n] : ""); }
  function counts(d, w) {
    var c = { booked: 0, wait: 0, marked: 0, present: 0 };
    d.active.forEach(function (s) {
      var b = d.book[w.id + "|" + s.id], a = d.att[w.id + "|" + s.id];
      if (b && b.status === "confirmed") c.booked++;
      if (b && b.status === "waitlist") c.wait++;
      if (a) { c.marked++; if (DONE[a.status]) c.present++; }
    });
    return c;
  }
  function facStates(d, s) {
    return d.dayList.map(function (n) {
      var state = "open", on = null, today = todayIso();
      d.workshops.forEach(function (w) {
        if (w.day_number !== n) return;
        var a = d.att[w.id + "|" + s.id], b = d.book[w.id + "|" + s.id];
        if (a && DONE[a.status]) { state = "done"; on = w; }
        else if (state !== "done" && a && a.status === "left_early") state = "part";
        else if (state === "open" && b && b.status === "confirmed" && !w.cancelled && w.date >= today) state = "booked";
      });
      return { day: n, state: state, on: on };
    });
  }
  function seenKey() { return "dsy-course-seen:" + S.cohortId; }
  function newEvents(d) { var t = store(seenKey()) || ""; return d.events.filter(function (e) { return e.at > t; }); }

  function renderFac() {
    var d = S.d, h = location.hash.slice(1) || "dates", m;
    var picker = S.cohorts.length ? '<select id="cohort" aria-label="Group">' + S.cohorts.map(function (c) {
      return '<option value="' + c.id + '"' + (c.id === S.cohortId ? " selected" : "") + ">" + esc(c.name) + (c.archived ? " (archived)" : "") + "</option>";
    }).join("") + "</select>" : "";
    var html = '<main class="wrap">' + header({ title: "AR course bookings", line: "Facilitator · " + (S.me.name || "") }, '<a class="link" href="/ar/">AR course page</a><a class="link" href="#preview">Student view</a>');
    if (d.none || h === "new") {
      html += newGroupForm(d.none);
      app.innerHTML = html + "</main>"; return;
    }
    if (h === "preview") return previewScreen(d);
    var nNew = newEvents(d).length;
    html += '<div class="row no-print">' + picker + '<a class="link" href="#new">+ New group</a></div>' + modeBanner(d, h);
    if ((m = /^w=(.+)$/.exec(h))) { html += workshopScreen(d, m[1]); app.innerHTML = html + "</main>"; return; }
    if ((m = /^ind=(.+)$/.exec(h))) { html += inductionScreen(d, m[1]); app.innerHTML = html + "</main>"; return; }
    var tabs = [["dates", "Dates"], ["students", "Students"], ["induction", "Induction"]].concat(availOffered(d) ? [["availability", "Availability"]] : [], [["progress", "Progress"], ["changes", "Changes"], ["setup", "Setup"]]);
    html += '<div class="tabs many" role="tablist">' + tabs.map(function (t) {
      return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (h === t[0]) + '">' + t[1] + (t[0] === "changes" && nNew && h !== "changes" ? '<span class="n">' + nNew + "</span>" : "") + "</button>";
    }).join("") + "</div>";
    if (h === "students") html += studentsTab(d);
    else if (h === "induction") html += inductionTab(d);
    else if (h === "availability") html += availTab(d);
    else if (h === "progress") html += progressTab(d);
    else if (h === "changes") html += changesTab(d);
    else if (h === "setup") html += setupTab(d);
    else html += datesTab(d);
    app.innerHTML = html + "</main>";
    if (h === "changes" && d.events.length) store(seenKey(), d.events[0].at);
  }

  /* ---- Student view: a read-only preview of the chosen group, as any of its students sees it ---- */
  function previewHome(d, s) {
    var c = d.cohort, today = todayIso();
    return { enrolled: true, today: today, student: s ? { first_name: s.first_name, last_name: s.last_name } : { first_name: "A new", last_name: "student" },
      cohort: { name: c.name, course_name: c.course_name, total_days: c.total_days, cutoff_hours: c.cancel_cutoff_hours, phase: c.phase, nominate_closes: c.nominate_closes, nominating: isOpen(c) },
      days: d.days.map(function (x) { return { day: x.day_number, title: x.title, links: x.links, extra: x.extra }; }),
      workshops: d.workshops.map(function (w) {
        var n = counts(d, w), b = s && d.book[w.id + "|" + s.id], a = s && d.att[w.id + "|" + s.id];
        var ahead = b && b.status === "waitlist" ? d.bookings.filter(function (y) { return y.workshop_id === w.id && y.status === "waitlist" && y.booked_at < b.booked_at; }).length : 0;
        return { id: w.id, day: w.day_number, date: w.date, start: hm(w.start_time), end: hm(w.end_time), location: w.location, notes: w.notes, capacity: w.capacity, cancelled: w.cancelled, booked: n.booked, waitlist: n.wait,
          my: b && b.status !== "cancelled" ? b.status : null, my_place: ahead + 1, attended: a ? a.status : null, can_make: !!(s && d.can[w.id + "|" + s.id]),
          can_cancel: new Date(w.date + "T" + (hm(w.start_time) || "00:00")) - new Date() > c.cancel_cutoff_hours * 36e5 };
      }),
      unavailable: d.unavailable.filter(function (u) { return s && u.student_id === s.id; }).map(function (u) { return { day: u.day_number, note: u.note, source: u.source }; }) };
  }
  function previewScreen(d) {
    var s = d.active.filter(function (x) { return x.id === S.previewAs; })[0] || d.active[0] || null;
    S.preview = true; S.naOpen = {}; S.home = previewHome(d, s); renderStudent();
    app.insertAdjacentHTML("afterbegin", '<div class="previewbar"><div><b>Preview: what students see</b><span class="small">Buttons and ticks don\'t work here.</span><div class="grid2">' +
      '<div class="field"><label for="cohort">Group</label><select id="cohort">' + S.cohorts.map(function (c) { return '<option value="' + c.id + '"' + (c.id === S.cohortId ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="pv-as">Student</label><select id="pv-as">' + (d.active.length ? d.active.map(function (x) { return '<option value="' + x.id + '"' + (x === s ? " selected" : "") + ">" + esc(nameOf(x)) + "</option>"; }).join("") : "<option>No students yet</option>") + "</select></div></div>" +
      '<div class="row"><a class="link" href="#dates">‹ Back to facilitator view</a><a class="link" href="#student">My own enrolment</a></div></div></div>');
    [].forEach.call(app.querySelectorAll(".nom"), function (x) { x.disabled = true; });
  }

  /* ---- Which way this group gets its dates, shown on every facilitator screen ---- */
  function modeBanner(d, h) {
    var c = d.cohort, open = isOpen(c), n;
    var go = function (tab, text) { return h === tab ? "" : '<button class="btn" data-tab="' + tab + '">' + text + "</button>"; };
    var box = function (cls, title, line, btn) { return '<div class="mode ' + cls + ' no-print"><div><b>' + title + '</b><span class="small">' + line + "</span></div>" + btn + "</div>"; };
    if (c.phase === "planned") return box("ask", "Availability first: not open yet", "Students see no dates and can't book. Add the date options, then open it.", go("availability", "Open it"));
    if (collecting(c.phase)) {
      var days = availDays(d); n = d.active.filter(function (s) { return !days.some(function (x) { return x.silent.indexOf(s) > -1; }); }).length;
      return box("ask", open ? "Collecting availability until " + esc(shortDate(c.nominate_closes).replace(",", "")) : "Availability closed: choose the dates",
        n + " of " + d.active.length + " students have answered every day. Nobody is booked yet.", go("availability", open ? "View" : "Decide"));
    }
    if (c.phase === "confirmed") return box("book", "Dates confirmed", "Students are booked. They can still cancel, or book any other date you add.", "");
    return box("book", "Students are booking", "Each tap on Book reserves a place on that date.", '<button class="btn ghost" data-act="mode-change">Change</button>');
  }

  /* ---- Availability: ask for every date students can make, then confirm one date per day ---- */
  function availDays(d) {
    var today = todayIso();
    return d.dayList.map(function (n) {
      var opts = d.workshops.filter(function (w) { return w.day_number === n && !w.cancelled && w.date >= today; });
      var studs = d.active.filter(function (s) { return !d.workshops.some(function (w) { var a = d.att[w.id + "|" + s.id]; return w.day_number === n && a && DONE[a.status]; }); });
      var none = {}; d.unavailable.forEach(function (u) { if (u.day_number === n && (u.source || "student") === "student") none[u.student_id] = u; });
      var silent = studs.filter(function (s) { return !none[s.id] && !opts.some(function (w) { return d.can[w.id + "|" + s.id]; }); });
      var rows = opts.map(function (w) {
        var can = studs.filter(function (s) { return d.can[w.id + "|" + s.id]; });
        return { w: w, can: can, cant: studs.filter(function (s) { return !d.can[w.id + "|" + s.id] && silent.indexOf(s) < 0; }), fits: w.capacity == null ? can.length : Math.min(can.length, w.capacity) };
      });
      // Suggested: fits the most people; a tie goes to the earlier date (workshops come sorted by date).
      var best = null; rows.forEach(function (r) { if (r.fits && (!best || r.fits > best.fits)) best = r; });
      return { day: n, rows: rows, studs: studs, silent: silent, none: none, best: best, tie: best && rows.filter(function (r) { return r.fits === best.fits; }).length > 1 };
    }).filter(function (x) { return x.rows.length; });
  }
  function availOffered(d) {
    return d.cohort.phase !== "booking" || availDays(d).some(function (x) { return x.rows.length > 1; });
  }
  function isOpen(c) { return c.phase === "nominating" && todayIso() <= c.nominate_closes; }
  function pickOf(x) { return S.pick[x.day] || (x.best ? x.best.w.id : ""); }
  function names(list) { return list.map(function (s) { return esc(nameOf(s)); }).join(", "); }
  function plusDays(n) { var x = toDate(todayIso()), p = function (v) { return (v < 10 ? "0" : "") + v; }; x.setDate(x.getDate() + n); return x.getFullYear() + "-" + p(x.getMonth() + 1) + "-" + p(x.getDate()); }
  function availTab(d) {
    var c = d.cohort, days = availDays(d), open = isOpen(c), html = "";
    if (c.phase === "confirmed") {
      return '<section class="panel pad stack"><h2>Dates confirmed</h2><p>Each student is booked on the confirmed dates they ticked. Anyone who can\'t make one is under "Can\'t make a day" on the Dates tab until they book or you clear them.</p>' +
        '<div class="row"><button class="btn" data-tab="dates">See the dates</button></div></section>';
    }
    if (c.phase === "booking" || c.phase === "planned") {
      if (!days.length) return '<section class="panel pad stack"><h2>Add the date options first</h2><p>Give each course day two or more dates, then open availability here.</p><div class="row"><button class="btn" data-tab="dates">Go to Dates</button></div></section>';
      return '<section class="panel pad stack"><h2>Ask which dates students can make</h2><p>Students tick every date they can make. You then confirm one date per day, and they are booked for you. While this is on, they can\'t book dates themselves.</p>' +
        '<p class="small muted">Add all the date options and students first. About a week is long enough. No email is sent: tell the group yourself that it\'s open.</p>' +
        '<div class="grid2"><div class="field"><label for="av-closes">Closes at the end of</label><input id="av-closes" type="date" min="' + todayIso() + '" value="' + plusDays(7) + '"></div></div>' +
        '<button class="btn" data-act="av-open">Open to ' + d.active.length + (d.active.length === 1 ? " student" : " students") + "</button></section>";
    }
    var waiting = d.active.filter(function (s) { return days.some(function (x) { return x.silent.indexOf(s) > -1; }); });
    html += '<section class="panel pad stack"><div class="dayhead"><h2>' + (open ? "Collecting availability" : "Ready to decide") + '</h2><span class="chip ' + (open ? "warn" : "hi") + '">' + (open ? "Closes " + esc(shortDate(c.nominate_closes).replace(",", "")) : "Closed") + "</span></div>" +
      "<p><b>" + (d.active.length - waiting.length) + " of " + d.active.length + "</b> students have answered every day." + (waiting.length ? ' <span class="muted">Still to finish: ' + names(waiting) + ".</span>" : "") + "</p>" +
      '<details><summary class="link">Change the closing date, or stop</summary><div class="stack" style="margin-top:.75rem"><div class="field"><label for="av-closes">Closes at the end of</label><input id="av-closes" type="date" min="' + todayIso() + '" value="' + esc(c.nominate_closes >= todayIso() ? c.nominate_closes : plusDays(2)) + '"></div>' +
      '<div class="row"><button class="btn ghost" data-act="av-open">' + (open ? "Save closing date" : "Open again") + '</button><button class="btn danger" data-act="av-stop">Stop and go back to normal booking</button></div></div></details>' +
      (open ? '<button class="btn" data-act="av-close">Close now and decide</button>' : "") + "</section>";
    html += '<section class="stack"><h2>' + (open ? "So far" : "Choose one date per day") + "</h2>" +
      (open ? "" : '<p class="small muted">The suggested date fits the most people (places count; a tie goes to the earlier date). Each day is worked out on its own, so check days that run as a pair, such as a weekend.</p>');
    days.forEach(function (x) {
      var pick = pickOf(x), nn = Object.keys(x.none).map(function (k) { return d.byStudent[k]; }).filter(function (s) { return x.studs.indexOf(s) > -1; });
      html += '<div class="stack"><h3>' + esc(dayLabel(d, x.day)) + '</h3><ul class="panel sessions">' + x.rows.map(function (r) {
        var on = !open && pick === r.w.id, over = r.w.capacity != null && r.can.length > r.w.capacity;
        var inner = (open ? "" : '<input type="radio" class="av-pick" name="av-' + x.day + '" value="' + r.w.id + '" data-day="' + x.day + '"' + (on ? " checked" : "") + ">") + whenBox(r.w.date) +
          '<span class="what"><span class="t">' + esc(timeText(r.w)) + (r.w.location ? " · " + esc(r.w.location) : "") + "</span>" +
          (r.w.notes ? '<span class="small muted">' + esc(r.w.notes) + "</span>" : "") +
          (r.can.length ? '<span class="small">Can: ' + names(r.can) + "</span>" : "") + (r.cant.length ? '<span class="small av-cant">Can\'t: ' + names(r.cant) + "</span>" : "") +
          (over ? '<span class="small av-cant">Only ' + r.w.capacity + " places: " + (r.can.length - r.w.capacity) + " would go on the waiting list</span>" : "") + "</span>" +
          '<span class="av-n"><b>' + r.can.length + "</b> of " + x.studs.length + (r === x.best ? '<span class="chip good">' + (x.tie ? "Suggested (tie)" : "Suggested") + "</span>" : "") + "</span>";
        return "<li>" + (open ? '<div class="session">' + inner + "</div>" : '<label class="session tick' + (on ? " on" : "") + '">' + inner + "</label>") + "</li>";
      }).join("") + (open || x.rows.length < 2 ? "" : '<li><label class="session tick' + (pick === "keep" ? " on" : "") + '"><input type="radio" class="av-pick" name="av-' + x.day + '" value="keep" data-day="' + x.day + '"' + (pick === "keep" ? " checked" : "") +
        '><span class="what"><span class="t">Keep every date</span><span class="small muted">Students book their own, e.g. inductions at different stations</span></span></label></li>') + "</ul>" +
        nn.map(function (s) { return '<p class="small av-cant">' + esc(nameOf(s)) + " can't make any of these" + (x.none[s.id].note ? ': "' + esc(x.none[s.id].note) + '"' : "") + "</p>"; }).join("") +
        (x.silent.length ? '<p class="small muted">No answer: ' + names(x.silent) + "</p>" : "") + "</div>";
    });
    html += "</section>";
    if (!open) html += '<div class="savebar"><button class="btn wide" data-act="av-decide">Confirm these dates</button></div>';
    return html;
  }

  /* The AR course days (owner, 24 Nov 2026), from the course completion checklist plus Operational Safety (Day 1),
     DRiVE principles and knowledge (Day 3) and the Stress Management webinar (Day 10). Days 8 and 9 are consolidation
     (extra: course_days.extra, not counted towards completing the course). */
  var AR_DAYS = [
    { n: 0, title: "Induction (pre-course)", extra: true },
    { n: 1, title: "Infection control, operational safety, manual tasks" },
    { n: 2, title: "Manual tasks (continued)" },
    { n: 3, title: "Operational preparedness (GRN radio and MDT), DRiVE principles and knowledge" },
    { n: 4, title: "DRiVE practical assessments" },
    { n: 5, title: "Foundations of care, cardiac arrest, resuscitation" },
    { n: 6, title: "Medical conditions" },
    { n: 7, title: "Traumatic injuries" },
    { n: 8, title: "Consolidation", extra: true },
    { n: 9, title: "Consolidation", extra: true },
    { n: 10, title: "Stress management (online webinar)" }
  ];
  function arDay(n) { return AR_DAYS.filter(function (x) { return x.n === n; })[0]; }
  var AR_CORE = AR_DAYS.filter(function (x) { return !x.extra; }).length;
  /* Days that count towards completing the course: every day except consolidation days. */
  function isExtra(d, n) { return !!d.extra[n]; }
  function totalDays(d) { return d.cohort.total_days || d.dayList.filter(function (n) { return !isExtra(d, n); }).length; }

  /* ---- Build the course: tick days, give each a date and start time ---- */
  function buildDays(d) {
    var n = {};
    d.dayList.forEach(function (x) { n[x] = 1; });
    if (!d.dayList.length) AR_DAYS.forEach(function (x) { n[x.n] = 1; });
    return Object.keys(n).map(Number).sort(function (a, b) { return a - b; });
  }
  function whenLine(n, extra) {
    return '<div class="b-when"><input type="date" class="b-date" aria-label="Date for Day ' + n + '"><input type="time" class="b-start" value="09:00" aria-label="Start time for Day ' + n + '">' +
      (extra ? '<button class="b-x" type="button" data-act="b-rm" aria-label="Remove this date">×</button>' : "") +
      '<input class="b-loc" placeholder="Location (blank = the one below)" aria-label="Location for this Day ' + n + ' date"></div>';
  }
  // Dates already in the group open filled in, so the builder shows the whole course and can change it.
  function savedDates(d, n) {
    return d.workshops.filter(function (w) { return w.day_number === n && !w.cancelled && w.date >= todayIso(); })
      .sort(function (a, b) { return a.date + (a.start_time || "") < b.date + (b.start_time || "") ? -1 : 1; });
  }
  function savedLine(w) {
    var lab = ' for Day ' + w.day_number + ", " + esc(shortDate(w.date)) + '"';
    return '<div class="b-when saved" data-id="' + w.id + '"><input type="date" class="b-date" value="' + w.date + '" aria-label="Date' + lab + '><input class="b-loc" value="' + esc(w.location || "") + '" placeholder="Location" aria-label="Location' + lab +
      '><input type="time" class="b-start" value="' + (w.start_time ? hm(w.start_time) : "") + '" aria-label="Start' + lab + '><span class="small muted">to</span><input type="time" class="b-fin" value="' + (w.end_time ? hm(w.end_time) : "") + '" aria-label="Finish' + lab + "></div>";
  }
  function consRow(n, unticked) {
    return '<div class="b-row cons" data-day="' + n + '" data-title="Consolidation" data-extra="1"><label class="check"><input type="checkbox" class="b-pick"' + (unticked ? "" : " checked") + '> <span><b>Day ' + n +
      '</b> <span class="b-title">· Consolidation (extra, not counted in the days to complete)</span></span></label>' +
      '<button class="b-x" type="button" data-act="b-rm-row" aria-label="Remove this consolidation day">×</button>' +
      '<div class="b-dates">' + whenLine(n) + '</div><button class="link small" type="button" data-act="b-more">+ Another date for ' + dayName(n) + "</button></div>";
  }
  function buildPanel(d) {
    if (!S.building) return '<button class="btn wide" data-act="b-toggle">Build the course: pick days, dates and start times</button>';
    var c = d.cohort, avail = c.phase === "planned" || collecting(c.phase);
    if (S.building === "ask") {
      var booked = d.bookings.filter(function (b) { return b.status === "confirmed"; }).length;
      var opt = function (v, title, line, now) {
        return '<button class="choice ' + v + '" data-act="mode-set" data-mode="' + v + '"><b>' + title + "</b><span>" + line + "</span>" + (now ? '<span class="chip">Set now</span>' : "") + "</button>";
      };
      return '<section class="panel pad stack"><h2>How will students get their dates?</h2><p class="small muted">Choose this first. It decides what students see.</p>' +
        opt("planned", "Ask for availability first", "Students tick every date they can make. You then pick one date per day and they are booked for you. Best for keeping the group together.", avail) +
        opt("booking", "Students book dates themselves", "Students see Book buttons as soon as you add a date, and choose one date per day.", !avail) +
        (booked && !avail ? '<p class="small muted">' + booked + (booked === 1 ? " booking has" : " bookings have") + " already been made in this group. If you ask for availability, they stay on hold until you confirm the dates.</p>" : "") +
        '<div class="row"><button class="btn ghost" data-act="b-toggle">Close</button></div></section>';
    }
    var rows = buildDays(d).map(function (n) {
      var tpl = !d.dayList.length ? arDay(n) : null;
      if (tpl && tpl.extra && n !== 0) return consRow(n, true);
      var cons = isExtra(d, n) && n !== 0;
      var title = d.dayTitle[n] || (tpl ? tpl.title : "") || "";
      var saved = savedDates(d, n), have = saved.length;
      return '<div class="b-row' + (cons ? " cons" : "") + '" data-day="' + n + '"' + (tpl ? ' data-title="' + esc(tpl.title) + '"' + (tpl.extra ? ' data-extra="1"' : "") : "") +
        '><label class="check"><input type="checkbox" class="b-pick"' + (have ? " checked disabled" : "") + "> <span><b>" + dayName(n) + "</b>" + (n === 0 ? ' <span class="b-title">· before the course, once they have a SAAS ID</span>' : title ? ' <span class="b-title">· ' + esc(title) + (cons ? " (extra)" : "") + "</span>" : "") +
        (have ? ' <span class="chip">' + have + (have === 1 ? " date" : " dates") + "</span>" : "") + "</span></label>" +
        '<div class="b-dates">' + (have ? saved.map(savedLine).join("") : whenLine(n)) + '</div><button class="link small" type="button" data-act="b-more">+ Another date for ' + dayName(n) + "</button></div>";
    }).join("");
    return '<section class="panel pad stack"><h2>Build the course</h2><p class="small muted">' + (d.workshops.some(function (w) { return !w.cancelled && w.date >= todayIso(); }) ? "The dates you already have are filled in. Change any of them here, or add more. To cancel one, close this and tap it in the list. " : "Tick a day, then give it a date and start time. Adding a date ticks the day for you. ") +
      (avail ? 'Use "Another date" to give students options: they tick every one they can make, and you choose one later.' : 'Use "Another date" to run the same day more than once: students book the one that suits them.') + " Each date can have its own location.</p>" +
      '<div class="mode ' + (avail ? "ask" : "book") + '"><div><b>' + (avail ? "These are options, not bookings" : "Students can book these as soon as you add them") + "</b></div>" +
      (c.phase === "booking" || c.phase === "planned" ? '<button class="btn ghost" data-act="mode-change">Change</button>' : "") + "</div>" +
      '<div id="b-rows">' + rows + '</div><button class="btn ghost" type="button" data-act="b-cons">+ Add a consolidation day</button><div class="grid2">' +
      '<div class="field"><label for="b-end">Finish (optional, new dates)</label><input id="b-end" type="time"></div>' +
      '<div class="field"><label for="b-loc">Location (new dates left blank)</label><input id="b-loc" placeholder="e.g. Cummins station"></div>' +
      '<div class="field"><label for="b-cap">Places (new dates, blank = no limit)</label><input id="b-cap" type="number" min="1" inputmode="numeric"></div></div>' +
      '<div class="row"><button class="btn" data-act="b-save">Save dates</button><button class="btn ghost" data-act="b-toggle">Close</button></div></section>';
  }

  /* ---- Students from the people list (course_people(): ID, name, teams, signed up) ---- */
  function peoplePanel(d) {
    if (!S.picking) return '<button class="btn wide" data-act="p-toggle">Add students from the people list</button>';
    if (!S.people) return '<section class="panel pad"><p class="muted">Loading the people list…</p></section>';
    var teams = {};
    S.people.forEach(function (p) { (p.teams || []).forEach(function (x) { teams[x] = 1; }); });
    return '<section class="panel pad stack"><h2>Add from the people list</h2><div class="grid2">' +
      '<div class="field"><label for="p-team">Team</label><select id="p-team"><option value="">All teams</option>' +
      Object.keys(teams).sort().map(function (x) { return '<option' + (S.pTeam === x ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="p-q">Search</label><input id="p-q" type="search" autocomplete="off" placeholder="Name or ID" value="' + esc(S.pQ || "") + '"></div></div>' +
      '<ul class="p-list" id="p-list">' + peopleRows(d) + "</ul>" +
      '<div class="row"><button class="btn" data-act="p-add" id="p-add">' + addLabel() + '</button><button class="btn ghost" data-act="p-toggle">Close</button></div></section>';
  }
  function inGroup(d, id) { return d.students.some(function (s) { return s.active && norm(s.staff_id) === norm(id); }); }
  function norm(v) { return String(v || "").replace(/\D/g, "").replace(/^0+/, ""); }
  function peopleRows(d) {
    var q = (S.pQ || "").trim().toLowerCase();
    var list = S.people.filter(function (p) {
      if (S.pTeam && (p.teams || []).indexOf(S.pTeam) === -1) return false;
      return !q || (p.full_name + " " + p.staff_id).toLowerCase().indexOf(q) > -1;
    }).sort(function (a, b) { return a.full_name.localeCompare(b.full_name); });
    if (!list.length) return '<li class="muted small">No one matches.</li>';
    return list.map(function (p) {
      var inG = inGroup(d, p.staff_id), on = !!S.pSel[p.staff_id];
      return '<li><label class="check"><input type="checkbox" class="p-pick" data-id="' + esc(p.staff_id) + '"' + (inG ? " checked disabled" : on ? " checked" : "") + "> <span>" +
        esc(p.full_name || "(no name)") + ' <span class="small muted">' + esc(p.staff_id) + ((p.teams || []).length ? " · " + esc(p.teams.join(", ")) : "") + "</span>" +
        (inG ? ' <span class="chip good">In group</span>' : "") + (p.signed_up ? "" : ' <span class="chip warn">Not signed up</span>') + "</span></label></li>";
    }).join("");
  }
  function addLabel() {
    var n = Object.keys(S.pSel).length;
    return n ? "Add " + n + (n === 1 ? " student" : " students") : "Tick people to add";
  }

  /* ---- Dates ---- */
  function workshopForm(d, w) {
    w = w || {};
    var opts = d.dayList.map(function (n) { return '<option value="' + n + '"' + (n === w.day_number ? " selected" : "") + ">" + esc(dayLabel(d, n)) + "</option>"; }).join("");
    var next = (d.dayList[d.dayList.length - 1] || 0) + 1;
    return '<div class="grid2">' +
      '<div class="field"><label for="f-day">Course day</label><select id="f-day">' + opts + '<option value="' + next + '"' + (!d.dayList.length ? " selected" : "") + ">Day " + next + " (new)</option></select></div>" +
      '<div class="field"><label for="f-date">Date</label><input id="f-date" type="date" value="' + esc(w.date || "") + '"></div>' +
      '<div class="field"><label for="f-start">Start</label><input id="f-start" type="time" value="' + esc(hm(w.start_time)) + '"></div>' +
      '<div class="field"><label for="f-end">Finish</label><input id="f-end" type="time" value="' + esc(hm(w.end_time)) + '"></div>' +
      '<div class="field"><label for="f-loc">Location</label><input id="f-loc" value="' + esc(w.location || "") + '" placeholder="e.g. Cummins station"></div>' +
      '<div class="field"><label for="f-cap">Places (blank = no limit)</label><input id="f-cap" type="number" min="1" inputmode="numeric" value="' + esc(w.capacity == null ? "" : w.capacity) + '"></div>' +
      '</div><div class="field"><label for="f-notes">Notes for students</label><input id="f-notes" value="' + esc(w.notes || "") + '" placeholder="e.g. bring lunch, wear uniform"></div>';
  }
  function readWorkshopForm() {
    var cap = $("f-cap").value.trim();
    var w = { day_number: +$("f-day").value, date: $("f-date").value, start_time: $("f-start").value || null, end_time: $("f-end").value || null,
      location: $("f-loc").value.trim(), capacity: cap ? +cap : null, notes: $("f-notes").value.trim(), updated_at: new Date().toISOString() };
    if (!w.date) throw new Error("Choose a date.");
    return w;
  }
  function datesTab(d) {
    var html = "", today = todayIso();
    var WHY = { no_match: "Confirmed date isn't one they ticked", no_answer: "Didn't answer for this day" };
    var cant = d.unavailable.filter(function (u) { var s = d.byStudent[u.student_id]; return s && s.active && facStates(d, s).filter(function (x) { return x.day === u.day_number && x.state !== "done"; }).length; });
    if (cant.length) {
      html += '<section class="stack"><div class="dayhead"><h2>Can\'t make a day</h2><span class="chip warn">' + cant.length + '</span></div><ul class="panel sessions">' +
        cant.map(function (u) {
          return '<li class="person"><div class="who"><b>' + esc(nameOf(d.byStudent[u.student_id])) + "</b><span class=\"small muted\">" + esc(dayLabel(d, u.day_number)) + (WHY[u.source] ? " · flagged " : " · sent ") + esc(fmtStamp(u.sent_at)) + "</span>" + (WHY[u.source] ? '<span class="small">' + WHY[u.source] + "</span>" : "") +
            (u.note ? '<span class="small">"' + esc(u.note) + '"</span>' : "") + '</div><button class="btn ghost" data-act="na-clear" data-sid="' + u.student_id + '" data-day="' + u.day_number + '">Clear</button></li>';
        }).join("") + '</ul><p class="small muted">Add another date for that day: they drop off this list when they book it.</p></section>';
    }
    html += buildPanel(d);
    if (S.adding) {
      html += '<section class="panel pad stack"><h2>Add a date</h2>' + workshopForm(d) + '<div class="row"><button class="btn" data-act="w-add">Save date</button><button class="btn ghost" data-act="w-add-toggle">Close</button></div></section>';
    } else html += '<button class="btn wide" data-act="w-add-toggle">+ Add a date</button>';
    if (!d.workshops.length) return html + '<p class="muted">No dates yet. Add the first one above.</p>';
    var up = d.workshops.filter(function (w) { return w.date >= today; }), past = d.workshops.filter(function (w) { return w.date < today; }).reverse();
    function row(w) {
      var c = counts(d, w), chips = [];
      if (w.cancelled) chips.push('<span class="chip bad">Cancelled</span>');
      chips.push('<span class="chip' + (w.capacity != null && c.booked >= w.capacity ? " warn" : "") + '">' + c.booked + (w.capacity != null ? " / " + w.capacity : "") + " booked</span>");
      if (c.wait) chips.push('<span class="chip hi">' + c.wait + " waiting</span>");
      if (w.date < today || c.marked) chips.push('<span class="chip' + (c.marked ? " good" : " bad") + '">' + (c.marked ? c.present + " present" : "Roll not marked") + "</span>");
      return '<li><a class="session tap' + (w.cancelled ? " cancelled" : "") + '" href="#w=' + w.id + '" style="color:inherit;text-decoration:none">' + whenBox(w.date) +
        '<div class="what"><span class="t">' + esc(dayLabel(d, w.day_number)) + '</span><span class="small muted">' + esc(timeText(w)) + (w.location ? " · " + esc(w.location) : "") +
        '</span><span class="row">' + chips.join("") + '</span></div><span class="go">›</span></a></li>';
    }
    if (up.length) html += '<section class="stack"><h2>Coming up</h2><ul class="panel sessions">' + up.map(row).join("") + "</ul></section>";
    if (past.length) html += '<section class="stack"><h2>Finished</h2><ul class="panel sessions">' + past.map(row).join("") + "</ul></section>";
    return html;
  }
  function workshopScreen(d, id) {
    var w = d.workshops.filter(function (x) { return x.id === id; })[0];
    if (!w) return '<a class="link back" href="#dates">‹ All dates</a><p class="muted">That date was not found.</p>';
    var c = counts(d, w), anyRows = d.bookings.some(function (b) { return b.workshop_id === w.id; }) || d.attendance.some(function (a) { return a.workshop_id === w.id; });
    var html = '<a class="link back" href="#dates">‹ All dates</a>';
    html += '<section class="panel pad stack' + (w.cancelled ? " cancelled" : "") + '"><div class="dayhead"><h2>' + esc(dayLabel(d, w.day_number)) + "</h2>" + (w.cancelled ? '<span class="chip bad">Cancelled</span>' : "") + "</div>" +
      '<p class="muted">' + esc(fmtDate(w.date)) + " · " + esc(timeText(w)) + (w.location ? " · " + esc(w.location) : "") + "</p>" +
      '<details><summary class="link">Edit this date</summary><div class="stack" style="margin-top:.75rem">' + workshopForm(d, w) +
      '<div class="row"><button class="btn" data-act="w-save" data-id="' + w.id + '">Save changes</button>' +
      (w.cancelled ? '<button class="btn ghost" data-act="w-restore" data-id="' + w.id + '">Restore date</button>' : '<button class="btn danger" data-act="w-cancel" data-id="' + w.id + '">Cancel this date</button>') +
      (anyRows ? "" : '<button class="btn danger" data-act="w-delete" data-id="' + w.id + '">Delete</button>') + "</div>" +
      '<p class="small muted">Cancelling keeps the record: booked students see the date is cancelled and are asked to choose another. Delete is only offered while nobody has booked.</p></div></details></section>';

    var list = d.active.slice().map(function (s) {
      var b = d.book[w.id + "|" + s.id], a = d.att[w.id + "|" + s.id], dr = S.draft[s.id];
      return { s: s, b: b && b.status !== "cancelled" ? b.status : null, status: dr ? dr.status : a ? a.status : "", note: dr ? dr.note : a ? a.note : "",
        na: d.unavailable.some(function (u) { return u.student_id === s.id && u.day_number === w.day_number; }) };
    });
    var rank = { confirmed: 0, waitlist: 1 };
    list.sort(function (x, y) { var a = rank[x.b] == null ? 2 : rank[x.b], b = rank[y.b] == null ? 2 : rank[y.b]; return a - b || nameOf(x.s).localeCompare(nameOf(y.s)); });
    var marked = list.filter(function (x) { return x.status; }).length;
    html += '<section class="stack"><div class="dayhead"><h2>Roll</h2><span class="count">' + c.booked + " booked · " + marked + " marked</span></div>";
    if (!list.length) html += '<p class="muted">No students in this group yet (Students tab).</p>';
    html += '<ul class="panel sessions">' + list.map(function (x) {
      var chip = x.b === "confirmed" ? '<span class="chip good">Booked</span>' : x.b === "waitlist" ? '<span class="chip hi">Waiting list</span>' : x.na ? '<span class="chip warn">Can\'t make it</span>' : '<span class="chip">Not booked</span>';
      var toggle = x.b === "confirmed" ? '<button class="link small" data-act="fac-unbook" data-sid="' + x.s.id + '" data-id="' + w.id + '">Remove booking</button>'
        : '<button class="link small" data-act="fac-book" data-sid="' + x.s.id + '" data-id="' + w.id + '">Book them</button>';
      return '<li class="person"><div class="who"><b>' + esc(nameOf(x.s)) + '</b><span class="row">' + chip + toggle + "</span></div>" +
        '<div class="seg4">' + Object.keys(ATT).map(function (k) {
          return '<button class="' + k + '" aria-pressed="' + (x.status === k) + '" data-act="mark" data-sid="' + x.s.id + '" data-st="' + k + '">' + ATT[k] + "</button>";
        }).join("") + '</div><input class="note" data-sid="' + x.s.id + '" value="' + esc(x.note) + '" placeholder="Note (optional), e.g. missed the birth station" maxlength="300"></li>';
    }).join("") + "</ul>";
    html += '<div class="savebar"><button class="btn wide" data-act="roll-save" data-id="' + w.id + '">Save roll</button></div>' +
      '<p class="small muted">Present and Late count as the day done. Left early shows in yellow so you can follow up. Tap a selected button again to clear it.</p></section>';
    return html;
  }

  /* ---- Students ---- */
  function studentsTab(d) {
    var lead = S.me.role === "leader";
    var html = peoplePanel(d) + '<section class="panel pad stack"><h2>Or paste students</h2><div class="field"><label for="f-people">One per line: ambulance ID, first name, last name</label>' +
      '<textarea id="f-people" placeholder="1234567, Sam, Smith&#10;7654321, Alex, Jones"></textarea></div><button class="btn" data-act="add-students">Add to ' + esc(d.cohort.name) + "</button>" +
      '<p class="small muted">' + (lead ? "As a leader, adding someone also puts their ID on the DSY access list so they can create an account."
        : "IDs that are not on the DSY access list yet need a leader to add them (the People page), or a leader can add the students here.") +
      " Students create their account at dsytraining.com/signin/ (Create account, with their ambulance ID), then open this page.</p></section>";
    if (!d.students.length) return html + '<p class="muted">No students yet.</p>';
    html += '<ul class="panel sessions">' + d.students.slice().sort(function (a, b) { return (b.active - a.active) || nameOf(a).localeCompare(nameOf(b)); }).map(function (s) {
      var a = d.accounts[s.id] || {}, chip = a.account ? '<span class="chip good">Signed up</span>' : a.allowed ? '<span class="chip warn">Can create account</span>' : '<span class="chip bad">Not on access list</span>';
      return '<li class="person"><div class="who"><b>' + esc(nameOf(s)) + (s.active ? "" : " (removed)") + '</b><span class="row"><span class="small muted">ID ' + esc(s.staff_id) + "</span>" + chip + "</span></div>" +
        '<button class="btn ' + (s.active ? "danger" : "ghost") + '" data-act="s-active" data-sid="' + s.id + '" data-on="' + (!s.active) + '">' + (s.active ? "Remove" : "Add back") + "</button></li>";
    }).join("") + "</ul>";
    return html;
  }

  /* ---- Induction (pre-course): a facilitator checklist per student (course_induction) ---- */
  var SL = "https://saaslearn.com.au/moodle/";
  var INDUCTION = [
    { title: "Paperwork and accounts", items: [
      ["photo", "Photo taken and emailed to request a photo ID card and bi-lock key", "mailto:HealthSAASSecurity-Access@sa.gov.au?subject=" + encodeURIComponent("Photo ID card and bi-lock key request"), "Email the request (HealthSAASSecurity-Access)"],
      ["pager", "Pager assigned and instructions given"],
      ["uniform", "Recruit uniform ordered on the uniform portal", "https://www.wwgonline.com.au/login", "Uniform portal"],
      ["enrol", "Registered for the AR course", "https://enrol.vetenrol.com.au/?clientid=vt-saas&occuID=75700", "AR course enrolment"],
      ["vendor", "Vendor form completed, so they can claim reimbursements (in the welcome email)", "form:vendor", "Download the form"],
      ["cover", "Ambulance Cover application completed (in the welcome email)", "form:cover", "Download the form"],
      ["mfa", "Multi-factor authentication set up"],
      ["login", "SAAS login and password working"],
      ["elearn", "SAAS eLearning login and password working", SL + "login/?lang=en", "SAAS eLearning"]
    ] },
    { title: "Practical", items: [
      ["infection", "Infection control prac: hand washing, alcohol-based hand rub, donning and doffing PPE (sign off in saaslearn)", "skills:fnwc:32338|Hand washing,32337|Hand rub,32339|PPE"],
      ["cpr", "Adult CPR simulation (the Day 1 sign-off)", "skills:fa:26191|Open in saaslearn"]
    ] },
    { title: "Induction declaration", note: "The student submits this on SAAS eLearning. Go through each statement with them and tick it when they can answer yes.", items: [
      ["d1", "I have ordered a SAAS recruit uniform, photo ID card and bi-lock key."],
      ["d2", "I have completed the local team induction checklist with my Volunteer Training Coordinator (VTC), Volunteer Team Leader (VTL) or Regional Team Leader (RTL)."],
      ["d3", "I know how to access my local Peer Support Officer, Volunteer Equity Contact Officer and a Mental Health Professional should I require."],
      ["d4", "I understand that until I complete manual handling training in the Ambulance Assist (AA) course, I can not operate or carry equipment and participate in patient movements."],
      ["d5", "I have been shown how to safely enter and exit an ambulance vehicle (3 points of contact) by a Manual Tasks Trainer, VTC, VTL or RTL."],
      ["d6", "I understand how to access SAAS Policies and Procedures."],
      ["d7", "I understand the function of the various notices and how to access them (Safety alerts, SAASnews, Clinical Communications, Information Notices etc)."],
      ["d8", "I have an understanding that if a patient or worker incident occurs I will seek guidance on completing the required forms with a mentor: Safety Learning System - SLS (Patient Incident), Work Health and Safety Incident Report (WHSIR) (Staff Incident)."],
      ["d9", "I have access to SAASnet (SharePoint) and my SAAS Volunteer email and know how to access the support of a volunteer digital mentor if required."],
      ["d10", "I have read and understood PRO060 - Daily Operational Requirements (Operational Staff) accessible on SAASnet (SharePoint)."],
      ["d11", "I know how and when to seek assistance from: my Volunteer Team Leader (VTL), my Regional Team Leader (RTL), the Country Rostering unit, the SAAS Clinical Education team, the SAAS Volunteer Support Unit (VSU), the Emergency Operations Centre (Region North or Region South communications dispatch) and the State Duty Manager (SDM)."],
      ["d12", "I have been mask fit tested to wear a Particulate Filter Respirator (PFR mask) using either the Portacount or Hood Qualitative testing method."],
      ["d13", "I have met with my RTL and completed the skills demonstrations (hand hygiene: handwashing and alcohol-based hand rub; PPE donning and doffing), and I understand when on shift I must follow the directions of the crew I'm working with in regards to infection control principles."],
      ["d14", "I have completed the \u201cFatigue Management\u201d module on SAAS eLearning.", SL + "course/view.php?id=28", "Fatigue Management module"],
      ["d15", "I have watched the SAAS eLearning introduction video."],
      ["decl", "Declaration submitted on SAAS eLearning", SL + "mod/questionnaire/view.php?id=15344", "Induction declaration"]
    ] }
  ];
  /* saaslearn (Moodle) station groups, keyed by DSY team name: the same groups as the skill sign-off navigator. */
  /* Station groups per saaslearn course come from ../saaslearn-groups.js (SAASLEARN); the station is the student's DSY team. */
  function studentTeams(s) {
    var p = (S.people || []).filter(function (x) { return norm(x.staff_id) === norm(s.staff_id); })[0];
    return p ? p.teams || [] : null;
  }
  function stationOf(s) {
    var teams = studentTeams(s) || [];
    for (var i = 0; i < teams.length; i++) if (window.SAASLEARN.stations.indexOf(teams[i]) > -1) return { name: teams[i] };
    return null;
  }
  function skillLinks(spec, st) {
    var parts = spec.split(":"), course = parts[1];
    return parts[2].split(",").map(function (x) {
      var p = x.split("|"), g = st ? window.SAASLEARN.group(course, st.name) : null;
      return '<a class="small" href="' + SL + "mod/checklist/report.php?id=" + p[0] + (g ? "&group=" + g : "") + '&editchecks=on" target="_blank" rel="noopener">' + esc(p[1]) + "</a>";
    }).join(" · ");
  }
  var IND_ITEMS = []; INDUCTION.forEach(function (s) { s.items.forEach(function (i) { IND_ITEMS.push(i[0]); }); });
  function indDone(d, sid) { return IND_ITEMS.filter(function (k) { return d.ind[sid + "|" + k]; }).length; }
  function inductionTab(d) {
    var html = '<section class="panel pad stack"><h2>Induction</h2><p class="small muted">Before the course: as soon as a student has a SAAS ID number. Tap a student to tick off their induction. ' +
      'Schedule it as the Induction date in Build the course.</p></section>';
    if (!d.active.length) return html + '<p class="muted">No students yet. Add them on the Students tab.</p>';
    return html + '<ul class="panel sessions">' + d.active.slice().sort(function (a, b) { return nameOf(a).localeCompare(nameOf(b)); }).map(function (s) {
      var n = indDone(d, s.id), all = n === IND_ITEMS.length;
      return '<li><button class="session tap" type="button" data-tab="ind=' + s.id + '"><span class="what"><span class="t">' + esc(nameOf(s)) + "</span>" +
        '<span class="small muted">' + (all ? "Induction complete" : n ? n + " of " + IND_ITEMS.length + " done" : "Not started") + '</span></span>' +
        '<span class="chip ' + (all ? "good" : n ? "warn" : "") + '">' + n + " / " + IND_ITEMS.length + '</span><span class="go" aria-hidden="true">›</span></button></li>';
    }).join("") + "</ul>";
  }
  function inductionScreen(d, sid) {
    var s = d.byStudent[sid];
    if (!s) return '<p class="muted">That student is not in this group. <a href="#induction">Back to Induction</a></p>';
    if (!S.people) {
      if (!S.peopleLoading) { S.peopleLoading = true; q(sb.rpc("course_people")).then(function (rows) { S.people = rows || []; }).catch(function () { S.people = []; }).then(function () { S.peopleLoading = false; renderFac(); }); }
      return '<p class="muted">Loading…</p>';
    }
    var n = indDone(d, sid), st = stationOf(s), teams = studentTeams(s);
    var stLine = st ? "Station: <b>" + esc(st.name) + "</b> (their DSY team). saaslearn links open that station's group with Edit checks."
      : teams && teams.length ? "Their DSY team (" + esc(teams.join(", ")) + ") has no saaslearn station group, so saaslearn links show all students."
      : "They're not in a DSY team yet, so saaslearn links show all students. Add them to their team on the People page.";
    var html = '<div class="stack"><a class="link" href="#induction">‹ Induction</a><div><p class="eyebrow">Induction</p><h2>' + esc(nameOf(s)) + "</h2></div>" +
      '<p class="small muted"><span id="ind-count">' + n + " of " + IND_ITEMS.length + "</span> done. Ticks save as you go." +
      ' <button class="link small no-print" type="button" onclick="window.print()">Print</button></p>' +
      '<p class="small muted">' + stLine + "</p></div>";
    INDUCTION.forEach(function (sec) {
      html += '<section class="panel pad stack ind-sec"><h3>' + esc(sec.title) + "</h3>" + (sec.note ? '<p class="small muted">' + esc(sec.note) + "</p>" : "") + '<ul class="ind-list">' +
        sec.items.map(function (i) {
          var x = d.ind[sid + "|" + i[0]];
          return '<li><label class="check"><input type="checkbox" class="ind-tick" data-sid="' + sid + '" data-item="' + i[0] + '"' + (x ? " checked" : "") + "> <span>" + esc(i[1]) +
            (i[2] && /^skills:/.test(i[2]) ? " " + skillLinks(i[2], st)
              : i[2] && /^form:/.test(i[2]) ? ' <button class="link small" type="button" data-act="form" data-id="' + i[2].slice(5) + '">' + esc(i[3]) + "</button>"
              : i[2] ? ' <a class="small" href="' + esc(i[2]) + '"' + (/^http/.test(i[2]) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(i[3]) + "</a>" : "") +
            '<span class="small muted ind-when">' + (x ? " Ticked " + esc(shortDate(String(x.done_at).slice(0, 10))) : "") + "</span></span></label></li>";
        }).join("") + "</ul></section>";
    });
    return html;
  }

  /* Blank course forms stored in the database (course_form(): any signed-in user). Downloads as a PDF file. */
  function downloadForm(key) {
    return sb.rpc("course_form", { p_key: key }).then(function (r) {
      if (r.error) throw r.error;
      if (!r.data) throw new Error("That form isn't available yet. Ask your facilitator.");
      var bin = atob(r.data.b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })), a = document.createElement("a");
      a.href = url; a.download = r.data.filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    });
  }

  /* ---- Progress ---- */
  function progressTab(d) {
    var total = totalDays(d);
    var html = '<div class="row no-print"><button class="btn ghost" onclick="window.print()">Print attendance record</button></div>' +
      '<div class="legend no-print"><span><i class="done"></i>Done</span><span><i class="booked"></i>Booked</span><span><i class="part"></i>Left early</span><span><i></i>Not done</span></div>';
    html += '<ul class="panel sessions no-print">' + d.active.map(function (s) {
      var st = facStates(d, s), done = st.filter(function (x) { return x.state === "done" && !isExtra(d, x.day); }).length;
      var todo = st.filter(function (x) { return x.state !== "done" && !isExtra(d, x.day); }).map(function (x) { return x.day; });
      return '<li class="person"><div class="who"><b>' + esc(nameOf(s)) + "</b>" +
        '<ol class="days mini">' + st.map(function (x) { return '<li class="' + x.state + '" title="' + dayName(x.day) + '">' + (x.day === 0 ? "I" : x.day) + "</li>"; }).join("") + "</ol>" +
        '<span class="small muted">' + (done >= total && total ? "" : "Still to do: Day " + todo.join(", ")) + "</span></div>" +
        (done >= total && total ? '<span class="chip good">Complete</span>' : '<span class="count">' + done + " / " + total + "</span>") + "</li>";
    }).join("") + "</ul>";
    // printable record
    html += '<div class="print-only"><h2>' + esc(d.cohort.course_name) + " · " + esc(d.cohort.name) + '</h2><p class="small">Attendance record printed ' + esc(fmtDate(todayIso())) + '</p><table class="record"><thead><tr><th>Student</th><th>ID</th>' +
      d.dayList.map(function (n) { return "<th>" + dayName(n) + "</th>"; }).join("") + "<th>Done</th></tr></thead><tbody>" +
      d.active.map(function (s) {
        var st = facStates(d, s);
        return "<tr><td>" + esc(nameOf(s)) + "</td><td>" + esc(s.staff_id) + "</td>" + st.map(function (x) {
          var cell = "";
          d.workshops.forEach(function (w) {
            if (w.day_number !== x.day) return;
            var a = d.att[w.id + "|" + s.id];
            if (a) cell += (cell ? "<br>" : "") + esc(shortDate(w.date)) + " " + esc(ATT[a.status]) + (a.note ? "<br><i>" + esc(a.note) + "</i>" : "");
          });
          return "<td>" + (cell || "–") + "</td>";
        }).join("") + "<td>" + st.filter(function (x) { return x.state === "done" && !isExtra(d, x.day); }).length + " / " + total + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    return html;
  }

  /* ---- Changes ---- */
  function changesTab(d) {
    if (!d.events.length) return '<p class="muted">Nothing yet. Bookings, cancellations, waiting lists and "can\'t make it" notes show here as students make them.</p>';
    var seen = store(seenKey()) || "", wById = {};
    d.workshops.forEach(function (w) { wById[w.id] = w; });
    var words = { booked: "booked", switched: "switched to", cancelled: "cancelled", waitlist: "joined the waiting list for", promoted: "moved up from the waiting list onto",
      left_waitlist: "left the waiting list for", cant_make: "can't make any date for", withdrew: "took back their can't-make note for",
      auto_booked: "was booked on the confirmed date for", flag_no_match: "can't make the confirmed date for", flag_no_answer: "gave no availability, so is not booked for" };
    return '<ul class="panel sessions">' + d.events.map(function (e) {
      var w = wById[e.workshop_id];
      return '<li class="event' + (e.at > seen ? " new" : "") + '"><span class="t">' + esc(fmtStamp(e.at)) + "</span><span><b>" + esc(nameOf(d.byStudent[e.student_id])) + "</b> " +
        esc(words[e.kind] || e.kind) + " " + esc(dayLabel(d, e.day_number)) + (w ? " (" + esc(shortDate(w.date)) + ")" : "") + (e.detail ? ': "' + esc(e.detail) + '"' : "") + "</span></li>";
    }).join("") + "</ul>";
  }

  /* ---- Setup ---- */
  function linksText(links) { return (links || []).map(function (l) { return (l.label ? l.label + " | " : "") + l.url; }).join("\n"); }
  function parseLinks(t) {
    return t.split("\n").map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var i = l.lastIndexOf("|"); return i > -1 ? { label: l.slice(0, i).trim(), url: l.slice(i + 1).trim() } : { label: "", url: l };
    }).filter(function (l) { return /^(https?:\/\/|\/)/.test(l.url); });
  }
  function setupTab(d) {
    var c = d.cohort;
    var html = '<section class="panel pad stack"><h2>Group</h2><div class="grid2">' +
      '<div class="field"><label for="g-name">Group name</label><input id="g-name" value="' + esc(c.name) + '"></div>' +
      '<div class="field"><label for="g-course">Course name (students see this)</label><input id="g-course" value="' + esc(c.course_name) + '"></div>' +
      '<div class="field"><label for="g-total">Days to complete</label><input id="g-total" type="number" min="1" inputmode="numeric" value="' + esc(c.total_days || "") + '"></div>' +
      '<div class="field"><label for="g-cut">Students can cancel up to (hours before)</label><input id="g-cut" type="number" min="0" inputmode="numeric" value="' + esc(c.cancel_cutoff_hours) + '"></div></div>' +
      '<label class="check"><input type="checkbox" id="g-arch"' + (c.archived ? " checked" : "") + "> Archived (finished group: students no longer see it)</label>" +
      '<button class="btn" data-act="g-save">Save group</button></section>';
    html += '<section class="panel pad stack"><h2>Course days</h2><p class="small muted">A title for each day and links to its material (one per line, "Label | link"). Students see them under the day. ' +
      "Classroom slide shows are facilitators only, so students can't open those links; skills stations are open to students.</p>";
    var rows = d.dayList.length ? d.dayList : [1];
    html += rows.map(function (n) {
      var x = d.days.filter(function (y) { return y.day_number === n; })[0] || {};
      return '<div class="stack day-edit" data-day="' + n + '"><b>' + dayName(n) + '</b><div class="field"><input class="d-title" value="' + esc(x.title || "") + '" placeholder="Title, e.g. Medical Conditions"></div>' +
        '<div class="field"><textarea class="d-links" placeholder="Day 6 skills stations | /stations/ar-day6/">' + esc(linksText(x.links)) + "</textarea></div></div>";
    }).join("");
    html += '<div class="row"><button class="btn" data-act="d-save">Save days</button><button class="btn ghost" data-act="d-add">+ Add a day</button></div></section>';
    return html;
  }
  function newGroupForm(first) {
    var copy = (S.cohortId ? '<label class="check"><input type="checkbox" id="n-copy"> Copy the course days, titles and links from ' + esc((S.d.cohort || {}).name || "the current group") + "</label>" : "") +
      '<label class="check"><input type="checkbox" id="n-ar" checked> Start with the AR course days (Day 1 to 10: Days 8 and 9 are consolidation)</label>';
    return '<section class="panel pad stack"><h2>' + (first ? "Set up your first group" : "New group") + '</h2><div class="grid2">' +
      '<div class="field"><label for="n-name">Group name</label><input id="n-name" placeholder="e.g. AR course 2027 group 1"></div>' +
      '<div class="field"><label for="n-total">Days to complete</label><input id="n-total" type="number" min="1" inputmode="numeric" value="' + esc(S.d && S.d.cohort && S.d.cohort.total_days || "") + '"></div>' +
      '<div class="field"><label for="n-cut">Students can cancel up to (hours before)</label><input id="n-cut" type="number" min="0" inputmode="numeric" value="48"></div></div>' + copy +
      '<div class="row"><button class="btn" data-act="g-create">Create group</button>' + (first ? "" : '<a class="link" href="#dates">Cancel</a>') + "</div></section>";
  }

  /* ------------------------------ actions ------------------------------ */
  function refresh(msg) { return loadCohort().then(function () { if (msg) toast(msg); }); }
  function act(p) { busy(true); return p.catch(fail).then(function () { busy(false); }); }

  app.addEventListener("change", function (e) {
    if (e.target.id === "cohort") { S.cohortId = e.target.value; S.draft = {}; S.pick = {}; act(loadCohort()); }
  });
  app.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "pv-as") { S.previewAs = t.value; return renderFac(); }
    if (t.classList.contains("nom")) {
      var nd = +t.getAttribute("data-day"), on1 = [].filter.call(document.querySelectorAll('.nom[data-day="' + nd + '"]'), function (x) { return x.checked; }).map(function (x) { return x.getAttribute("data-id"); });
      return studentCall("course_nominate", { p_day: nd, p_workshops: on1, p_none: false, p_note: "" }, "Saved");
    }
    if (t.classList.contains("av-pick")) { S.pick[t.getAttribute("data-day")] = t.value; var y = window.scrollY; renderFac(); window.scrollTo(0, y); return; }
    if (t.id === "p-team") { S.pTeam = t.value; $("p-list").innerHTML = peopleRows(S.d); }
    if (t.classList.contains("p-pick")) {
      var id = t.getAttribute("data-id");
      if (t.checked) S.pSel[id] = 1; else delete S.pSel[id];
      $("p-add").textContent = addLabel();
    }
    if (t.classList.contains("b-date") && t.value) t.closest(".b-row").querySelector(".b-pick").checked = true;
    if (t.classList.contains("ind-tick")) {
      var sid = t.getAttribute("data-sid"), item = t.getAttribute("data-item"), key = sid + "|" + item, on = t.checked;
      var row = { student_id: sid, item: item, done: on, done_at: new Date().toISOString() };
      t.disabled = true;
      q(sb.from("course_induction").upsert(row)).then(function () {
        if (on) S.d.ind[key] = row; else delete S.d.ind[key];
        t.closest("label").querySelector(".ind-when").textContent = on ? " Ticked " + shortDate(todayIso()) : "";
        $("ind-count").textContent = indDone(S.d, sid) + " of " + IND_ITEMS.length;
      }).catch(function (e) { t.checked = !on; fail(e); }).then(function () { t.disabled = false; });
    }
  });
  app.addEventListener("input", function (e) {
    if (e.target.id === "p-q") { S.pQ = e.target.value; $("p-list").innerHTML = peopleRows(S.d); return; }
    if (e.target.classList.contains("note")) {
      var sid = e.target.getAttribute("data-sid"), cur = S.draft[sid] || currentMark(sid);
      S.draft[sid] = { status: cur.status, note: e.target.value };
    }
  });
  function currentMark(sid) {
    var m = /^#w=(.+)$/.exec(location.hash), a = m && S.d.att[m[1] + "|" + sid];
    return { status: a ? a.status : "", note: a ? a.note : "" };
  }

  app.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act],[data-tab]");
    if (!t) return;
    if (t.hasAttribute("data-tab")) { location.hash = t.getAttribute("data-tab"); return; }
    var a = t.getAttribute("data-act"), id = t.getAttribute("data-id"), sid = t.getAttribute("data-sid"), day = +t.getAttribute("data-day");
    var d = S.d;
    if (S.preview) return toast("This is a preview. Students can tap this.");

    // student
    if (a === "book") return studentCall("course_book", { p_workshop: id, p_waitlist: false }, "Booked");
    if (a === "wait") return studentCall("course_book", { p_workshop: id, p_waitlist: true }, "You are on the waiting list");
    if (a === "cancel") { if (confirm("Cancel this?")) studentCall("course_cancel", { p_workshop: id }, "Cancelled"); return; }
    if (a === "na-toggle") { S.naOpen[day] = !S.naOpen[day]; return renderStudent(); }
    if (a === "na-send") return studentCall("course_cant_make", { p_day: day, p_note: ($("na-" + day) || {}).value || "", p_withdraw: false }, "Sent to your facilitator");
    if (a === "na-withdraw") return studentCall("course_cant_make", { p_day: day, p_note: "", p_withdraw: true }, "Taken back");

    if (a === "nom-none") return studentCall("course_nominate", { p_day: day, p_workshops: [], p_none: true, p_note: ($("na-" + day) || {}).value || "" }, "Saved");
    if (a === "nom-clear") return studentCall("course_nominate", { p_day: day, p_workshops: [], p_none: false, p_note: "" }, "Taken back");

    // facilitator: availability
    if (a === "av-open") {
      var closes = $("av-closes").value;
      if (!closes) return toast("Choose a closing date", true);
      if (!collecting(d.cohort.phase) && !confirm("Open " + d.cohort.name + " for availability until " + fmtDate(closes) + "? Students can't book dates themselves until you confirm them.")) return;
      return act(q(sb.rpc("course_nominate_open", { p_cohort: S.cohortId, p_closes: closes })).then(function () { return loadFacilitator(); }).then(function () { toast("Open until " + shortDate(closes)); }));
    }
    if (a === "av-close" || a === "av-stop") {
      if (!confirm(a === "av-close" ? "Close now? Students can't change their ticks after this." : "Stop collecting and go back to normal booking? The dates stay as they are.")) return;
      return act(q(sb.rpc("course_nominate_close", { p_cohort: S.cohortId, p_stop: a === "av-stop" })).then(function () { S.pick = {}; return loadFacilitator(); }));
    }
    if (a === "av-decide") {
      var picks = [], keep = [], miss = [], gone = 0, lines = [];
      availDays(d).forEach(function (x) {
        var p = pickOf(x);
        if (!p) { miss.push(dayName(x.day)); return; }
        if (p === "keep") { keep.push(x.day); lines.push(dayName(x.day) + ": keep every date"); return; }
        var r = x.rows.filter(function (y) { return y.w.id === p; })[0];
        if (!r) { miss.push(dayName(x.day)); return; }
        picks.push(p); gone += x.rows.length - 1; lines.push(dayName(x.day) + ": " + shortDate(r.w.date) + ", " + r.can.length + " of " + x.studs.length + " can");
      });
      if (miss.length) return toast("Choose a date for " + miss.join(", "), true);
      if (!confirm("Confirm these dates?\n\n" + lines.join("\n") + "\n\n" + (gone === 1 ? "1 other date is" : gone + " other dates are") + " cancelled and students are booked. This can't be undone in one step.")) return;
      return act(q(sb.rpc("course_decide", { p_cohort: S.cohortId, p_picks: picks, p_keep: keep })).then(function (r) {
        S.pick = {}; location.hash = "dates";
        return loadFacilitator().then(function () { toast("Dates confirmed. " + r.booked + " booked" + (r.waitlist ? ", " + r.waitlist + " waiting" : "") + (r.flagged ? ", " + r.flagged + " to follow up" : "")); });
      }));
    }

    // facilitator
    if (a === "w-add-toggle") { S.adding = !S.adding; return renderFac(); }
    if (a === "form") { e.preventDefault(); return downloadForm(id).catch(fail); }
    if (a === "b-toggle") { S.building = S.building ? false : d.cohort.phase === "booking" || d.cohort.phase === "planned" ? "ask" : true; return renderFac(); }
    if (a === "mode-change") { S.building = "ask"; if (/^#?(dates)?$/.test(location.hash)) renderFac(); else location.hash = "dates"; window.scrollTo(0, 0); return; }
    if (a === "mode-set") {
      var mode = t.getAttribute("data-mode");
      S.building = true;
      if (mode === d.cohort.phase) return renderFac();
      return act(q(sb.from("course_cohorts").update({ phase: mode }).eq("id", S.cohortId)).then(function () { return loadFacilitator(); })
        .then(function () { toast(mode === "planned" ? "Set to availability first" : "Students can book dates themselves"); }));
    }
    if (a === "b-more") {
      var row = t.closest(".b-row"), box = row.querySelector(".b-dates");
      box.insertAdjacentHTML("beforeend", whenLine(+row.getAttribute("data-day"), true));
      box.lastChild.querySelector(".b-date").focus(); return;
    }
    if (a === "b-rm") { t.closest(".b-when").remove(); return; }
    if (a === "b-rm-row") { t.closest(".b-row").remove(); return; }
    if (a === "b-cons") {
      var nums = [].map.call(document.querySelectorAll(".b-row"), function (r) { return +r.getAttribute("data-day"); });
      $("b-rows").insertAdjacentHTML("beforeend", consRow(Math.max.apply(null, nums.concat([0])) + 1));
      return;
    }
    if (a === "b-save") {
      var cap = $("b-cap").value.trim(), ws = [], titles = [], missing = [], edits = [], blank = 0;
      [].forEach.call(document.querySelectorAll(".b-row"), function (r) {
        if (!r.querySelector(".b-pick").checked) return;
        var n = +r.getAttribute("data-day"), newTitle = r.getAttribute("data-title"), extra = r.getAttribute("data-extra") === "1", dated = 0;
        [].forEach.call(r.querySelectorAll(".b-when"), function (l) {
          var date = l.querySelector(".b-date").value, wid = l.getAttribute("data-id");
          if (wid) {
            dated++;
            if (!date) { blank++; return; }
            var old = d.workshops.filter(function (w) { return w.id === wid; })[0];
            var now = { date: date, start_time: l.querySelector(".b-start").value || null, end_time: l.querySelector(".b-fin").value || null, location: l.querySelector(".b-loc").value.trim() };
            var time = now.date !== old.date || now.start_time !== (old.start_time ? hm(old.start_time) : null) || now.end_time !== (old.end_time ? hm(old.end_time) : null);
            if (time || now.location !== (old.location || "")) { now.updated_at = new Date().toISOString(); edits.push({ id: wid, row: now, told: time && d.active.some(function (s) { var b = d.book[wid + "|" + s.id]; return d.can[wid + "|" + s.id] || (b && b.status !== "cancelled"); }) }); }
            return;
          }
          if (!date) return;
          dated++;
          ws.push({ cohort_id: S.cohortId, day_number: n, date: date, start_time: l.querySelector(".b-start").value || null, end_time: $("b-end").value || null,
            location: l.querySelector(".b-loc").value.trim() || $("b-loc").value.trim(), capacity: cap ? +cap : null, notes: "", updated_at: new Date().toISOString() });
        });
        if (!dated) { missing.push(n); return; }
        if (newTitle && !d.dayTitle[n]) titles.push({ cohort_id: S.cohortId, day_number: n, title: newTitle, links: [], extra: extra });
      });
      // A group built from the AR days (none saved yet) gets its days to complete: every AR day except consolidation.
      var setTotal = !d.dayList.length && !d.cohort.total_days ? q(sb.from("course_cohorts").update({ total_days: AR_CORE }).eq("id", S.cohortId)) : null;
      if (missing.length) return toast("Give Day " + missing.join(", Day ") + " a date, or untick it", true);
      if (blank) return toast("One of your saved dates is blank. Put a date in, or close this and cancel it from the list", true);
      if (!ws.length && !edits.length) return toast("Nothing has changed. Change a date or add one first", true);
      var told = edits.filter(function (x) { return x.told; }).length;
      if (told && !confirm("Students have already booked or ticked " + (told === 1 ? "a date" : told + " dates") + " you are changing. Their bookings and ticks stay, so check with them. Save the changes?")) return;
      return act(Promise.all(edits.map(function (x) { return q(sb.from("course_workshops").update(x.row).eq("id", x.id)); })).then(function () {
        return ws.length ? q(sb.from("course_workshops").insert(ws)) : null;
      }).then(function () {
        if (titles.length) return q(sb.from("course_days").upsert(titles));
      }).then(function () { return setTotal; }).then(function () { S.building = false; if (setTotal) d.cohort.total_days = AR_CORE; return refresh([ws.length ? ws.length + " added" : "", edits.length ? edits.length + " changed" : ""].filter(Boolean).join(", ")); }));
    }
    if (a === "p-toggle") {
      S.picking = !S.picking; S.pSel = {};
      if (S.picking && !S.people) {
        renderFac();
        return act(q(sb.rpc("course_people")).then(function (rows) { S.people = rows || []; renderFac(); }));
      }
      return renderFac();
    }
    if (a === "p-add") {
      var ids = Object.keys(S.pSel);
      if (!ids.length) return toast("Tick at least one person", true);
      var people = ids.map(function (id) {
        var p = S.people.filter(function (x) { return x.staff_id === id; })[0] || {}, parts = String(p.full_name || "").trim().split(/\s+/);
        return { staff_id: id, first_name: parts[0] || "", last_name: parts.slice(1).join(" ") };
      });
      return act(q(sb.rpc("course_add_students", { p_cohort: S.cohortId, p_people: people })).then(function () {
        S.pSel = {}; return refresh(people.length + (people.length === 1 ? " student added" : " students added"));
      }));
    }
    if (a === "w-add") {
      return act(Promise.resolve().then(function () {
        var w = readWorkshopForm(); w.cohort_id = S.cohortId;
        return q(sb.from("course_workshops").insert(w));
      }).then(function () { S.adding = false; return refresh("Date added"); }));
    }
    if (a === "w-save") {
      return act(Promise.resolve().then(function () {
        var w = readWorkshopForm();
        var old = d.workshops.filter(function (x) { return x.id === id; })[0], ticks = d.active.filter(function (s) { return d.can[id + "|" + s.id]; }).length;
        if (collecting(d.cohort.phase) && ticks && (w.date !== old.date || w.start_time !== (old.start_time && hm(old.start_time)) || w.end_time !== (old.end_time && hm(old.end_time))) &&
          !confirm(ticks + (ticks === 1 ? " student has" : " students have") + " ticked this date as it was. Their ticks stay, so check with them. Save the change?")) throw new Error("Not saved");
        return q(sb.from("course_workshops").update(w).eq("id", id));
      }).then(function () { return q(sb.rpc("course_promote", { p_workshop: id })); }).then(function () { return refresh("Saved"); }));
    }
    if (a === "w-cancel") {
      var c = counts(d, d.workshops.filter(function (w) { return w.id === id; })[0]);
      if (!confirm("Cancel this date?" + (c.booked ? " " + c.booked + " booked student(s) will see it is cancelled and be asked to choose another date." : ""))) return;
      return act(q(sb.from("course_workshops").update({ cancelled: true, updated_at: new Date().toISOString() }).eq("id", id)).then(function () { return refresh("Date cancelled"); }));
    }
    if (a === "w-restore") return act(q(sb.from("course_workshops").update({ cancelled: false, updated_at: new Date().toISOString() }).eq("id", id)).then(function () { return refresh("Date restored"); }));
    if (a === "w-delete") {
      if (!confirm("Delete this date?")) return;
      return act(q(sb.from("course_workshops").delete().eq("id", id)).then(function () { location.hash = "dates"; return refresh("Deleted"); }));
    }
    if (a === "mark") {
      var st = t.getAttribute("data-st"), cur = S.draft[sid] || currentMark(sid);
      S.draft[sid] = { status: cur.status === st ? "" : st, note: cur.note };
      return renderFac();
    }
    if (a === "roll-save") {
      var ups = [], dels = [];
      Object.keys(S.draft).forEach(function (k) {
        var dr = S.draft[k];
        if (dr.status) ups.push({ workshop_id: id, student_id: k, status: dr.status, note: dr.note || "", marked_by: S.uid, marked_at: new Date().toISOString() });
        else dels.push(k);
      });
      if (!ups.length && !dels.length) return toast("No changes to save");
      return act(Promise.all([
        ups.length ? q(sb.from("course_attendance").upsert(ups)) : null,
        dels.length ? q(sb.from("course_attendance").delete().eq("workshop_id", id).in("student_id", dels)) : null
      ]).then(function () { S.draft = {}; return refresh("Roll saved"); }));
    }
    if (a === "fac-book" || a === "fac-unbook") {
      var row = { workshop_id: id, student_id: sid, status: a === "fac-book" ? "confirmed" : "cancelled", updated_at: new Date().toISOString() };
      if (a === "fac-book") row.booked_at = row.updated_at;
      return act(q(sb.from("course_bookings").upsert(row)).then(function () {
        if (a === "fac-unbook") return q(sb.rpc("course_promote", { p_workshop: id }));
      }).then(function () { return refresh(a === "fac-book" ? "Booked" : "Booking removed"); }));
    }
    if (a === "na-clear") return act(q(sb.from("course_unavailable").update({ status: "cleared" }).eq("student_id", sid).eq("day_number", day)).then(function () { return refresh("Cleared"); }));
    if (a === "add-students") {
      var people = $("f-people").value.split("\n").map(function (l) { return l.split(/\s*[,\t]\s*/); }).filter(function (p) { return p[0] && p[0].trim(); })
        .map(function (p) { return { staff_id: p[0].trim(), first_name: (p[1] || "").trim(), last_name: (p.slice(2).join(" ") || "").trim() }; });
      if (!people.length) return toast("Paste at least one line", true);
      return act(q(sb.rpc("course_add_students", { p_cohort: S.cohortId, p_people: people })).then(function () { return refresh(people.length + " added"); }));
    }
    if (a === "s-active") return act(q(sb.from("course_students").update({ active: t.getAttribute("data-on") === "true" }).eq("id", sid)).then(function () { return refresh("Saved"); }));
    if (a === "g-save") {
      return act(q(sb.from("course_cohorts").update({ name: $("g-name").value.trim() || d.cohort.name, course_name: $("g-course").value.trim() || d.cohort.course_name,
        total_days: +$("g-total").value || null, cancel_cutoff_hours: +$("g-cut").value || 0, archived: $("g-arch").checked }).eq("id", S.cohortId))
        .then(function () { return loadFacilitator(); }).then(function () { toast("Saved"); }));
    }
    if (a === "d-add") {
      var eds = document.querySelectorAll(".day-edit"), last = eds[eds.length - 1], n = +last.getAttribute("data-day") + 1, el = last.cloneNode(true);
      el.setAttribute("data-day", n); el.querySelector("b").textContent = "Day " + n;
      el.querySelector(".d-title").value = ""; el.querySelector(".d-links").value = "";
      last.parentNode.insertBefore(el, last.nextSibling); el.querySelector(".d-title").focus(); return;
    }
    if (a === "d-save") {
      var rows = [].map.call(document.querySelectorAll(".day-edit"), function (el) {
        return { cohort_id: S.cohortId, day_number: +el.getAttribute("data-day"), title: el.querySelector(".d-title").value.trim(), links: parseLinks(el.querySelector(".d-links").value) };
      });
      return act(q(sb.from("course_days").upsert(rows)).then(function () { return refresh("Days saved"); }));
    }
    if (a === "g-create") {
      var name = $("n-name").value.trim();
      if (!name) return toast("Give the group a name", true);
      var copyFrom = $("n-copy") && $("n-copy").checked ? S.cohortId : null, oldDays = copyFrom && S.d.days ? S.d.days : [];
      if (!oldDays.length && $("n-ar") && $("n-ar").checked) oldDays = AR_DAYS.map(function (x) { return { day_number: x.n, title: x.title, links: [], extra: !!x.extra }; });
      return act(q(sb.from("course_cohorts").insert({ name: name, total_days: +$("n-total").value || ($("n-ar") && $("n-ar").checked && !copyFrom ? AR_CORE : null), cancel_cutoff_hours: +$("n-cut").value || 0 }).select().single()).then(function (c) {
        S.cohortId = c.id;
        if (oldDays.length) return q(sb.from("course_days").insert(oldDays.map(function (x) { return { cohort_id: c.id, day_number: x.day_number, title: x.title, links: x.links, extra: !!x.extra }; })));
      }).then(function () { location.hash = "setup"; return loadFacilitator(); }).then(function () { toast("Group created"); }));
    }
  });
})();
