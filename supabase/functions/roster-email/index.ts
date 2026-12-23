// Sends the roster emails queued in public.roster_email_queue (stage 3 of the Supabase roster, 16 Nov 2026).
// Woken by a trigger when an email is queued, and every 15 minutes while anything is unsent (3 tries each).
// From "<Team> Team Roster" <EProsters@dsytraining.com> through Resend (secret RESEND_API_KEY).
// Wording follows sendHardCopyChangeNotifications in modules/rosters/backend/Code.gs.
// The area manager gets ONE digest a day (mode "digest", cron job roster-digest) instead of an alert per change (28 Nov 2026 plan: Resend 100 a day).
// Team roster managers still get each alert.
// Country Rostering (owner, 14 Dec 2026): a change is HELD for the twice-daily summary (07:00 and 19:00 Adelaide, mode
// "cr-summary", cron job roster-cr-summary) when the shift starts 24 hours or more after that summary; one email PER CLUSTER
// (owner, 14 Dec 2026), grouped by team then person. A shift starting sooner (but more than 24 hours out) is emailed straight
// away as before; within 24 hours the crew phones.
// While a cluster is on trial (no "live from" date, or before it) everything goes ONLY to its trial address, marked TRIAL.
import { createClient } from "npm:@supabase/supabase-js@2";
import { PDFDocument, StandardFonts, rgb } from "npm:pdf-lib@1.17.1";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const RESEND = Deno.env.get("RESEND_API_KEY") || "";
const FROM = "EProsters@dsytraining.com";
const TZ = "Australia/Adelaide";
const HOUR = 3600000;
const CR_MIN_HOURS = 24;
const SUMMARY_HOURS = ["07", "19"]; // Adelaide time
// Holding changes for the summary is ON (owner, 14 Dec 2026). To switch it off, set the function secret CR_SUMMARY to
// "off": every change then goes straight to Country Rostering as before (changes already held are still sent in the summary).
const SUMMARY_ON = (Deno.env.get("CR_SUMMARY") || "on").toLowerCase() !== "off";
// Layout of the Country Rostering emails. "station" (OP&R feedback, 16 Dec 2026): one email per station (team), each change a
// row in a table. "cluster": the 14 Dec layout (one email per cluster, text blocks). Station switched on 16 Dec 2026 (owner,
// after OP&R's ticketing system showed the cluster emails as plain text). Secret CR_LAYOUT=cluster switches back.
const CR_LAYOUT = (Deno.env.get("CR_LAYOUT") || "station").toLowerCase() === "cluster" ? "cluster" : "station";
// PDF summaries (owner, 16 Dec 2026): the 07:00 / 19:00 summary goes as ONE email per cluster with a short body and one PDF
// holding a separate table per station. Switched on 16 Dec 2026 (owner); it replaces the station emails for the summaries
// (single straight-away emails are unchanged). Secret CR_PDF=off switches it off. Samples: "pdf": true or false.
const CR_PDF = (Deno.env.get("CR_PDF") || "on").toLowerCase() !== "off";
// OP&R Best Practice Email Communication Guide V1.1 (owner, 23 Dec 2026): every email to Country Rostering is ONE per
// station, subject "STATION – FIRST DATE – Firstname SURNAME ID" (one person) or "STATION – FIRST DATE – Roster Update",
// the PDF named the same plus the send time, a short body and the station's roster manager(s) as the signature. This
// covers the 07:00 / 19:00 summaries and the single straight-away emails. Secret CR_GUIDE=off switches back.
const CR_GUIDE = (Deno.env.get("CR_GUIDE") || "on").toLowerCase() !== "off";
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

function parts(d: Date) {
  const o: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-AU", { timeZone: TZ, weekday: "short", day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d)) o[p.type] = p.value;
  return o;
}
const fmt = (d: Date) => { const p = parts(d); return `${p.weekday} ${p.day} ${p.month} ${p.year} ${p.hour}:${p.minute}`; };
const hhmm = (d: Date) => { const p = parts(d); return `${p.hour}:${p.minute}`; };
const dayKey = (d: Date) => { const p = parts(d); return `${p.year}${p.month}${p.day}`; };
const adelaideToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date()); // YYYY-MM-DD

// The next Country Rostering summary time (07:00 or 19:00 Adelaide) after `after`. Adelaide is UTC+9:30 or +10:30,
// so its whole hours fall on UTC half hours: step through the half hours.
function nextSummary(after = new Date()): Date {
  let t = Math.floor(after.getTime() / (HOUR / 2)) * (HOUR / 2) + HOUR / 2;
  for (let i = 0; i < 100; i++, t += HOUR / 2) {
    const p = parts(new Date(t));
    if (p.minute === "00" && SUMMARY_HOURS.includes(p.hour)) return new Date(t);
  }
  throw new Error("No summary time found");
}

function codeLabel(c: string) {
  if (c === "NC") return "NC (no crew)";
  if (c === "Review") return "REVIEW (crew details need checking: please contact the team manager)";
  return c;
}

function restrictionLines(p: any) {
  const from = Date.parse(p.from), to = Date.parse(p.to), before: string[] = p.before || [], after: string[] = p.after || [];
  const blocks: { s: number; e: number; b: string; a: string }[] = [];
  for (let i = 0; i < after.length; i++) {
    const s = from + i * HOUR, last = blocks[blocks.length - 1];
    if (last && last.e === s && last.b === before[i] && last.a === after[i]) last.e = s + HOUR;
    else blocks.push({ s, e: s + HOUR, b: before[i], a: after[i] });
  }
  if (!blocks.length) return "";
  const whole = blocks.length === 1 && blocks[0].s === from && blocks[0].e === to;
  return blocks.map((k) => {
    const range = dayKey(new Date(k.s)) === dayKey(new Date(k.e - 1)) ? `${fmt(new Date(k.s))} to ${hhmm(new Date(k.e))}` : `${fmt(new Date(k.s))} to ${fmt(new Date(k.e))}`;
    return "The restriction for " + (whole ? "this shift" : range) + (k.a === k.b ? " remains unchanged." : ` will be ${codeLabel(k.a)}.`);
  }).join("\n") + "\n";
}

// Compact wording for Country Rostering (owner, 14 Dec 2026): team, person with ID, date, start, finish, restriction.
// No "change made" time. Used by both the single straight-away email and the twice-daily summary.
const shortDay = (d: Date) => { const p = parts(d); return `${p.weekday} ${p.day} ${p.month}`; };
function shortRange(a: Date, b: Date) {
  return `${shortDay(a)} ${hhmm(a)} to ${dayKey(a) === dayKey(b) ? "" : shortDay(b) + " "}${hhmm(b)}`;
}
const personLine = (p: any) => `${p.member} (${p.staff_id ? `ID ${p.staff_id}, ` : ""}${p.level || "level unknown"})`;
const actionWord = (a: string) => String(a || "Change").replace(/^Booking\s+/i, "").replace(/^./, (c) => c.toUpperCase());
function restrictionShort(p: any) {
  const from = Date.parse(p.from), before: string[] = p.before || [], after: string[] = p.after || [];
  const blocks: { s: number; e: number; a: string }[] = [];
  for (let i = 0; i < after.length; i++) {
    if (after[i] === before[i]) continue; // only the hours that change
    const s = from + i * HOUR, last = blocks[blocks.length - 1];
    if (last && last.e === s && last.a === after[i]) last.e = s + HOUR; else blocks.push({ s, e: s + HOUR, a: after[i] });
  }
  if (!blocks.length) return "Restriction: no change";
  if (blocks.length === 1 && blocks[0].s === from && blocks[0].e === Date.parse(p.to)) return `Restriction: ${codeLabel(blocks[0].a)}`;
  return "Restriction: " + blocks.map((k) => `${codeLabel(k.a)} for ${shortRange(new Date(k.s), new Date(k.e))}`).join("; ");
}
// One person's changes under a subheading per type (owner, 14 Dec 2026): Added, Cancelled, Changed, each by shift date.
function changeBlock(list: any[]) {
  const groups: string[] = [];
  for (const word of ["Added", "Cancelled", "Changed"]) {
    const these = list.filter((p) => actionWord(p.action) === word)
      .sort((a, b) => Date.parse(a.start) - Date.parse(b.start) || Date.parse(a.made_at) - Date.parse(b.made_at));
    if (!these.length) continue;
    // a blank line between each shift (owner, 14 Dec 2026)
    const shifts = these.map((p) => {
      const was = p.prev_start && p.prev_end ? ` (was ${shortRange(new Date(p.prev_start), new Date(p.prev_end))})` : "";
      return `  ${shortRange(new Date(p.start), new Date(p.end))}${was}\n  ${restrictionShort(p)}\n`;
    });
    groups.push(`${word}\n${shifts.join("\n")}`);
  }
  return groups.join("\n");
}

// Every roster change email also goes as HTML so the person (name, ID) can be bold (owner, 15 Dec 2026): Country Rostering,
// the manager alerts and the area manager digest.
// Same text and layout as the plain version, which stays as the fallback.
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function toHtml(text: string, bolds: string[]) {
  let h = esc(text);
  for (const b of [...new Set(bolds.filter(Boolean))].sort((x, y) => y.length - x.length)) { const e = esc(b); h = h.split(e).join(`<strong>${e}</strong>`); }
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.45;white-space:pre-wrap">${h}</div>`;
}

// Station layout (OP&R, 16 Dec 2026): one email per station, a table with one row per change.
// Columns: Action, Name, ID, Level, Date, Start, Finish, Restriction, and Previous shift when any row is a changed shift.
const ACTION = (a: string) => ({ Added: "ADD", Cancelled: "CANCEL", Changed: "CHANGE" } as Record<string, string>)[actionWord(a)] || actionWord(a).toUpperCase();
function stationRow(p: any) {
  const s = new Date(p.start), e = new Date(p.end);
  const r = restrictionShort(p).replace(/^Restriction: /, "");
  return {
    action: ACTION(p.action), name: String(p.member || ""), id: p.staff_id ? String(p.staff_id) : "", level: p.level || "",
    date: shortDay(s), start: hhmm(s), finish: dayKey(s) === dayKey(e) ? hhmm(e) : `${shortDay(e)} ${hhmm(e)}`, range: shortRange(s, e),
    restriction: r === "no change" ? "No change" : r,
    previous: p.prev_start && p.prev_end ? shortRange(new Date(p.prev_start), new Date(p.prev_end)) : "",
  };
}
const byShift = (a: any, b: any) => Date.parse(a.start) - Date.parse(b.start) ||
  String(a.member).localeCompare(String(b.member)) || Date.parse(a.made_at) - Date.parse(b.made_at);
// Returns the plain text and HTML of one station email. `list` holds payloads.
function stationEmail(team: string, list: any[], at: Date, opts: { single?: boolean; banner?: string } = {}) {
  const rows = [...list].sort(byShift).map(stationRow);
  const withPrev = rows.some((r) => r.previous);
  const n = rows.length, many = `${n} change${n === 1 ? "" : "s"}`;
  const intro = opts.single ? `Hello Country Rostering,\n\nPlease update the ${team} roster. Times are Adelaide time.`
    : `Hello Country Rostering,\n\nPlease update the ${team} roster: ${many} below. Times are Adelaide time.`;
  const outro = `Thanks,\n${team} Team Roster\n\n` + (opts.single
    ? `Sent automatically ${fmt(at)}. This shift starts soon, so it was sent straight away.`
    : `Sent automatically ${fmt(at)}. Summaries go at 07:00 and 19:00. Changes to shifts starting sooner are emailed separately.`);
  // Plain text is what OP&R's ticketing system shows (16 Dec 2026), so each change is its own block with one labelled
  // detail per line: readable in any font, no reliance on columns lining up.
  const rule = "----------------------------------------";
  // A single change (owner, 16 Dec 2026: as easy to read as possible): "CHANGE SHIFT" heading, the station as the first line.
  const textRows = rows.map((r, i) => `${rule}\n${opts.single ? `${r.action} SHIFT` : `CHANGE ${i + 1} of ${n}: ${r.action} SHIFT`}\n${rule}\n` +
    (opts.single ? `Station:         ${team}\n` : "") +
    `Name:            ${r.name}\nID:              ${r.id || "-"}\nLevel:           ${r.level || "-"}\nDate:            ${r.date}\n` +
    `Start:           ${r.start}\nFinish:          ${r.finish}\nRestriction:     ${r.restriction}` +
    (r.previous ? `\nPrevious shift:  ${r.previous}` : "")).join("\n\n");
  const banner = opts.banner ? opts.banner + "\n\n------------------------------\n\n" : "";
  const text = `${banner}${intro}\n\n${opts.single ? "" : `STATION: ${team.toUpperCase()}\n\n`}${textRows}\n${rule}\n\n${outro}`;
  const head = ["Action", "Name", "ID", "Level", "Date", "Start", "Finish", "Restriction", ...(withPrev ? ["Previous shift"] : [])];
  const th = (t: string) => `<th style="border:1px solid #8a9bb0;background:#dfe7f1;padding:6px 8px;text-align:left;white-space:nowrap">${esc(t)}</th>`;
  const td = (t: string, extra = "") => `<td style="border:1px solid #8a9bb0;padding:6px 8px;vertical-align:top;${extra}">${esc(t)}</td>`;
  const colour: Record<string, string> = { ADD: "#1d6b2f", CANCEL: "#a11d1d", CHANGE: "#8a5a00" };
  const body = rows.map((r, i) => `<tr style="background:${i % 2 ? "#f6f8fb" : "#ffffff"}">` +
    `<td style="border:1px solid #8a9bb0;padding:6px 8px;font-weight:bold;color:${colour[r.action] || "#000"};white-space:nowrap">${esc(r.action)}</td>` +
    td(r.name, "font-weight:bold;white-space:nowrap") + td(r.id, "font-weight:bold;white-space:nowrap") + td(r.level, "white-space:nowrap") +
    td(r.date, "white-space:nowrap") + td(r.start, "white-space:nowrap") + td(r.finish, "white-space:nowrap") + td(r.restriction) +
    (withPrev ? td(r.previous) : "") + "</tr>").join("");
  const p = (t: string) => `<p style="margin:0 0 12px">${esc(t).replace(/\n/g, "<br>")}</p>`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:#111">` +
    (opts.banner ? `<p style="margin:0 0 12px;padding:8px;background:#fff4d6;border:1px solid #e0c060">${esc(opts.banner)}</p>` : "") +
    intro.split("\n\n").map(p).join("") +
    `<p style="margin:16px 0 6px;font-size:16px;font-weight:bold">${esc(team)}</p>` +
    `<table style="border-collapse:collapse;font-size:14px;margin:0 0 16px">` + `<tr>${head.map(th).join("")}</tr>${body}</table>` +
    outro.split("\n\n").map(p).join("") + `</div>`;
  return { text, html, subject: opts.single
    ? `Roster change: ${team} — ${list[0].member}${list[0].staff_id ? ` (ID ${list[0].staff_id})` : ""} — ${shortDay(new Date(list[0].start))}`
    : `Roster changes: ${team} — ${many} — ${fmt(at)}` };
}

// One landscape A4 PDF per cluster (owner, 16 Dec 2026): a separate table for each station, the same columns as the email
// table, with the station name above it; page numbers at the foot. Returns base64.
// Standard Helvetica only covers Latin-1, so other characters are swapped for close ones or "?".
const latin = (t: string) => String(t ?? "").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
  .replace(/[\u2013\u2014]/g, "-").replace(/\u2026/g, "...").replace(/[^\x20-\x7E\xA0-\xFF]/g, "?");
async function rosterPdf(title: string, sections: { team: string; list: any[] }[], at: Date, banner = "") {
  const doc = await PDFDocument.create();
  doc.setTitle(latin(`${title} - ${fmt(at)}`)); doc.setAuthor("Team Rosters");
  const f = await doc.embedFont(StandardFonts.Helvetica), fb = await doc.embedFont(StandardFonts.HelveticaBold);
  const W = 842, H = 595, M = 32, size = 10, lh = 13, pad = 5;
  const colour: Record<string, any> = { ADD: rgb(0.11, 0.42, 0.18), CANCEL: rgb(0.63, 0.11, 0.11), CHANGE: rgb(0.54, 0.35, 0) };
  const border = rgb(0.54, 0.61, 0.69), headBg = rgb(0.87, 0.91, 0.95), stripe = rgb(0.965, 0.973, 0.984), ink = rgb(0.07, 0.07, 0.07);
  const wrap = (t: string, font: any, w: number) => {
    const out: string[] = []; let line = "";
    for (const word of latin(t).split(/\s+/).filter(Boolean)) {
      const tryLine = line ? line + " " + word : word;
      if (font.widthOfTextAtSize(tryLine, size) <= w - 2 * pad || !line) line = tryLine; else { out.push(line); line = word; }
    }
    return out.length || line ? [...out, line] : [""];
  };
  const total = sections.reduce((a, x) => a + x.list.length, 0);
  let page: any, y = 0;
  const pages: any[] = [];
  const newPage = () => { page = doc.addPage([W, H]); pages.push(page); y = H - M; };
  newPage();
  page.drawText(latin(title), { x: M, y: y - 18, size: 18, font: fb, color: ink }); y -= 26;
  page.drawText(latin(`${total} change${total === 1 ? "" : "s"} across ${sections.length} station${sections.length === 1 ? "" : "s"}. Sent ${fmt(at)}. Times are Adelaide time.`),
    { x: M, y: y - 11, size: 11, font: f, color: ink }); y -= 20;
  if (banner) for (const l of wrap(banner, f, W - 2 * M)) { page.drawText(l, { x: M, y: y - size, size, font: f, color: rgb(0.5, 0.3, 0) }); y -= lh; }
  for (const sec of sections) {
    const rows = [...sec.list].sort(byShift).map(stationRow);
    const withPrev = rows.some((r) => r.previous);
    const cols: { h: string; k: string; w: number; bold?: boolean }[] = [
      { h: "Action", k: "action", w: 58 }, { h: "Name", k: "name", w: withPrev ? 125 : 140, bold: true }, { h: "ID", k: "id", w: 58, bold: true },
      { h: "Level", k: "level", w: 46 }, { h: "Date", k: "date", w: 76 }, { h: "Start", k: "start", w: 42 }, { h: "Finish", k: "finish", w: 92 },
    ];
    const left = W - 2 * M - cols.reduce((a, c) => a + c.w, 0);
    if (withPrev) cols.push({ h: "Restriction", k: "restriction", w: left - 145 }, { h: "Previous shift", k: "previous", w: 145 });
    else cols.push({ h: "Restriction", k: "restriction", w: left });
    const headH = lh + 2 * pad;
    const heading = (more: boolean) => {
      page.drawText(latin(`${sec.team}${more ? " (continued)" : ""}`), { x: M, y: y - 14, size: 14, font: fb, color: ink });
      if (!more) page.drawText(latin(`${rows.length} change${rows.length === 1 ? "" : "s"}`), { x: M + fb.widthOfTextAtSize(latin(sec.team), 14) + 10, y: y - 14, size: 10, font: f, color: rgb(0.35, 0.35, 0.35) });
      y -= 22;
      let x = M;
      for (const c of cols) {
        page.drawRectangle({ x, y: y - headH, width: c.w, height: headH, color: headBg, borderColor: border, borderWidth: 0.7 });
        page.drawText(c.h, { x: x + pad, y: y - pad - size, size, font: fb, color: ink }); x += c.w;
      }
      y -= headH;
    };
    const cellRows = rows.map((r: any) => cols.map((c) => wrap(c.k === "id" || c.k === "level" ? (r[c.k] || "-") : r[c.k], c.k === "action" || c.bold ? fb : f, c.w)));
    const hOf = (cells: string[][]) => Math.max(...cells.map((l) => l.length)) * lh + 2 * pad;
    y -= 14; // space above each station
    if (y - 22 - headH - hOf(cellRows[0]) < M + 16) newPage();
    heading(false);
    rows.forEach((r: any, i) => {
      const cells = cellRows[i], hgt = hOf(cells);
      if (y - hgt < M + 16) { newPage(); heading(true); }
      let x = M;
      cols.forEach((c, j) => {
        page.drawRectangle({ x, y: y - hgt, width: c.w, height: hgt, color: i % 2 ? stripe : rgb(1, 1, 1), borderColor: border, borderWidth: 0.7 });
        cells[j].forEach((l, k) => page.drawText(l, { x: x + pad, y: y - pad - size - k * lh, size, font: c.k === "action" || c.bold ? fb : f,
          color: c.k === "action" ? (colour[r.action] || ink) : ink }));
        x += c.w;
      });
      y -= hgt;
    });
  }
  pages.forEach((pg, i) => pg.drawText(latin(`${title} - page ${i + 1} of ${pages.length}`), { x: M, y: M - 14, size: 8, font: f, color: rgb(0.4, 0.4, 0.4) }));
  const bytes = await doc.save();
  let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
// The short email that carries the cluster PDF: the details are only in the PDF (owner, 16 Dec 2026).
function pdfEmail(cluster: string, sections: { team: string; list: any[] }[], at: Date, banner = "") {
  const total = sections.reduce((a, x) => a + x.list.length, 0), many = `${total} change${total === 1 ? "" : "s"}`;
  const text = (banner ? banner + "\n\n------------------------------\n\n" : "") +
    `Hello Country Rostering,\n\nPlease see the attached PDF for the ${cluster} roster changes: ${many}.\n` +
    `Stations: ${sections.map((x) => `${x.team} (${x.list.length})`).join(", ")}.\n\nThanks,\n${cluster} Team Rosters`;
  return { text, html: toHtml(text, []), subject: `Roster changes: ${cluster} — ${many} — ${fmt(at)}` };
}
const pdfName = (name: string, at: Date) => {
  const d = parts(at);
  return `Roster changes ${name} ${d.day} ${d.month} ${d.year} ${d.hour}${d.minute}.pdf`.replace(/[^A-Za-z0-9 ._-]/g, "");
};

// OP&R guide format (see CR_GUIDE). Dates written in full; surname in capitals then ID, as in the guide's example.
const longDate = (d: Date) => new Intl.DateTimeFormat("en-AU", { timeZone: TZ, day: "numeric", month: "long", year: "numeric" }).format(d);
const guideStaff = (p: any) => {
  const w = String(p.member || "").trim().split(/\s+/), last = (w.pop() || "").toUpperCase();
  return [...w, last].join(" ") + (p.staff_id ? " " + p.staff_id : "");
};
function guideSubject(team: string, list: any[]) {
  const first = new Date(Math.min(...list.map((p) => Date.parse(p.start))));
  const people = new Set(list.map((p) => p.staff_id ? "id:" + p.staff_id : "name:" + String(p.member).toLowerCase()));
  return `${team.toUpperCase()} – ${longDate(first)} – ${people.size === 1 ? guideStaff(list[0]) : "Roster Update"}`;
}
const guidePdfName = (subject: string, at: Date) =>
  `${subject.replace(/–/g, "-")} (sent ${longDate(at)} ${hhmm(at).replace(":", "")}).pdf`.replace(/[^A-Za-z0-9 ._()'-]/g, "");
// Roster managers of each station (profile name and alert address), for the signature.
async function managersOf(gids: string[]) {
  const out = new Map<string, { name: string; email: string }[]>();
  if (!gids.length) return out;
  const { data: m } = await sb.from("roster_managers").select("group_id,member_id,notify_email").in("group_id", gids);
  const ids = [...new Set((m || []).map((x: any) => x.member_id).filter(Boolean))];
  const { data: pr } = ids.length ? await sb.from("profiles").select("id,full_name").in("id", ids) : { data: [] as any[] };
  const names = new Map((pr || []).map((x: any) => [x.id, x.full_name]));
  for (const x of m || []) {
    const name = String(names.get(x.member_id) || "").trim();
    if (!name) continue;
    out.set(x.group_id, [...(out.get(x.group_id) || []), { name, email: String(x.notify_email || "").trim() }]);
  }
  for (const [k, v] of out) out.set(k, v.sort((a, b) => a.name.localeCompare(b.name)));
  return out;
}
// One station's email in the guide format, with its PDF. No embedded roster in the body.
async function guideMail(team: string, list: any[], at: Date, mgrs: { name: string; email: string }[], banner = "") {
  const subject = guideSubject(team, list), n = list.length;
  const sig = mgrs.length ? mgrs.map((x) => `${x.name}\nRoster Manager, ${team}` + (x.email ? `\n${x.email}` : "")).join("\n\n") : `${team} Roster Manager`;
  const text = (banner ? banner + "\n\n------------------------------\n\n" : "") +
    `Hello Country Rostering,\n\nPlease see the attached roster update for ${team}: ${n} change${n === 1 ? "" : "s"}. ` +
    `Each change is listed in the attached PDF with the staff member's full name, ID, date, start and finish times (Adelaide time) and restriction code.\n\n` +
    `Regards,\n\n${sig}`;
  return { subject, text, html: toHtml(text, []),
    attachments: [{ filename: guidePdfName(subject, at), content: await rosterPdf(subject, [{ team, list }], at, banner) }] };
}

async function send(msg: { from: string; to: string[]; cc?: string[]; reply_to?: string[]; subject: string; text: string; html?: string; attachments?: { filename: string; content: string }[] }) {
  if (!RESEND) throw new Error("RESEND_API_KEY is not set");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" }, body: JSON.stringify(msg),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
}

const uniq = (a: (string | null | undefined)[]) => {
  const seen = new Set<string>(), out: string[] = [];
  for (const x of a) { const v = (x || "").trim(); if (v && !seen.has(v.toLowerCase())) { seen.add(v.toLowerCase()); out.push(v); } }
  return out;
};

async function handle(job: any) {
  const cluster = job.cluster;
  const [{ data: contact }, { data: cl }] = await Promise.all([
    sb.from("roster_contacts").select("*").eq("cluster", cluster).maybeSingle(),
    sb.from("roster_clusters").select("live_from").eq("cluster", cluster).maybeSingle(),
  ]);
  let trial = !cl?.live_from || adelaideToday() < cl.live_from;
  const trialTo = uniq([contact?.trial_email]);

  if (job.kind === "test") {
    if (!trialTo.length) throw new Error(`No trial address set for ${cluster}`);
    await send({ from: `${cluster} Team Roster <${FROM}>`, to: trialTo, subject: `Test email from the ${cluster} roster`,
      text: `This is a test email from the new ${cluster} roster.\n\nIf you can read this, roster emails are working.\n` +
        `Sent ${fmt(new Date())} (Adelaide time).\n\nThe ${cluster} cluster is ${trial ? "on TRIAL: all roster emails come only to this address." : "live."}` });
    return;
  }

  const p = job.payload;
  const { data: team } = await sb.from("groups").select("name,type").eq("id", job.group_id).single();
  if (team!.type === "test") trial = true; // the test roster (Summer Bay) never emails anyone but the trial address
  const { data: mgrs } = await sb.from("roster_managers").select("notify_email").eq("group_id", job.group_id);
  const teamName = team!.name as string;
  const sender = `${teamName} Team Roster <${FROM}>`;
  const managerTo = uniq((mgrs || []).map((m: any) => m.notify_email));
  const notice = new Date(p.notice), start = new Date(p.start), end = new Date(p.end);
  const hoursUntil = (notice.getTime() - Date.now()) / HOUR;
  const outside = hoursUntil > CR_MIN_HOURS;
  const cr = (contact?.country_rostering_email || "").trim();
  // Held for the next Country Rostering summary when the shift starts 24 hours or more after it.
  const due = nextSummary();
  const hold = SUMMARY_ON && outside && !!cr && (notice.getTime() - due.getTime()) / HOUR >= CR_MIN_HOURS;
  const heldLine = `Country Rostering will get this change in the roster summary at ${fmt(due)} (summaries go at 07:00 and 19:00).`;
  if (hold) await sb.from("roster_email_queue").update({ cr_due_at: due.toISOString() }).eq("id", job.id);

  const station = CR_LAYOUT === "station" ? stationEmail(teamName, [p], new Date(), { single: true }) : null;
  const crSubject0 = station ? station.subject : `Roster change: ${teamName} — ${p.member}${p.staff_id ? ` (ID ${p.staff_id})` : ""} — ${shortDay(start)}`;
  const crBody0 = station ? station.text : `Hello Country Rostering,\n\nPlease update the ${teamName} roster. Times are Adelaide time.\n\n` +
    `${teamName.toUpperCase()}\n${personLine(p)}\n${changeBlock([p])}\nThanks,\n${teamName} Team Roster (sent automatically)`;
  const crHtml0 = station ? station.html : toHtml(crBody0, [personLine(p)]);
  // OP&R guide format for the single straight-away email (built only when it would be sent or shown in a trial copy).
  const guide = CR_GUIDE && outside && !hold ? await guideMail(teamName, [p], new Date(), (await managersOf([job.group_id])).get(job.group_id) || []) : null;
  const crSubject = guide ? guide.subject : crSubject0, crBody = guide ? guide.text : crBody0, crHtml = guide ? guide.html : crHtml0;
  const mgrSubject = `[Roster Alert] ${p.action} in hard-copy period — ${teamName} — ${p.member}`;
  // Roster manager alert (owner, 16 Dec 2026: easy to read, not one block): the same labelled lines as the Country
  // Rostering email, then what happened with Country Rostering. HTML gets a two-column table; plain text stays readable.
  const r0 = stationRow(p);
  const mgrRows: [string, string][] = [
    ["Station", teamName], ["Name", r0.name], ["ID", r0.id || "-"], ["Level", r0.level || "-"], ["Date", r0.date],
    ["Start", r0.start], ["Finish", r0.finish], ["Restriction", r0.restriction],
    ...(r0.previous ? [["Previous shift", r0.previous] as [string, string]] : []),
    ["Change made", fmt(new Date(p.made_at))], ["Shift starts in", `${Math.max(0, Math.round(hoursUntil))} hours`],
  ];
  const mrule = "----------------------------------------";
  const mgrBody = (status: string) => `A change has been made within the roster already submitted to Country Rostering. Times are Adelaide time.\n\n` +
    `${mrule}\n${r0.action} SHIFT\n${mrule}\n` + mgrRows.map(([k, v]) => `${(k + ":").padEnd(17)}${v}`).join("\n") + `\n${mrule}\n\n` +
    `COUNTRY ROSTERING\n${status}\n\nSent automatically by the ${teamName} Team Roster.`;
  const mgrHtml = (status: string) => {
    const colour: Record<string, string> = { ADD: "#1d6b2f", CANCEL: "#a11d1d", CHANGE: "#8a5a00" };
    const tr = ([k, v]: [string, string]) => `<tr><td style="border:1px solid #8a9bb0;background:#f1f4f8;padding:5px 10px;font-weight:bold;white-space:nowrap">${esc(k)}</td>` +
      `<td style="border:1px solid #8a9bb0;padding:5px 10px;${k === "Name" || k === "ID" ? "font-weight:bold;" : ""}">${esc(v)}</td></tr>`;
    return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:#111">` +
      `<p style="margin:0 0 12px">A change has been made within the roster already submitted to Country Rostering. Times are Adelaide time.</p>` +
      `<p style="margin:0 0 6px;font-size:16px;font-weight:bold;color:${colour[r0.action] || "#111"}">${esc(r0.action)} SHIFT</p>` +
      `<table style="border-collapse:collapse;font-size:14px;margin:0 0 16px">${mgrRows.map(tr).join("")}</table>` +
      `<p style="margin:0 0 4px;font-weight:bold">Country Rostering</p><p style="margin:0 0 12px">${esc(status)}</p>` +
      `<p style="margin:0;color:#555">Sent automatically by the ${esc(teamName)} Team Roster.</p></div>`;
  };

  if (trial) {
    if (!trialTo.length) throw new Error(`No trial address set for ${cluster}`);
    const crPart = hold
      ? `Country Rostering would get this change in the roster summary at ${fmt(due)} (a TRIAL copy of that summary comes to this address).`
      : outside
      ? `Country Rostering would get this email${cr ? ` (to ${cr})` : " (no Country Rostering address is set yet)"}:\n\nSubject: ${crSubject}\n\n${crBody}`
      : `Country Rostering would NOT be emailed: the shift starts within ${CR_MIN_HOURS} hours, so the crew member would be asked to phone.`;
    const trialText = `TRIAL: ${cluster} is not live on the new roster yet, so this went only to the trial address. Nothing was sent to Country Rostering or the managers.\n\n` +
        `------------------------------\n${crPart}\n------------------------------\n\nThe team manager${managerTo.length ? ` (${managerTo.join(", ")})` : ""} would get this alert (the area manager gets a daily digest instead):\n\n` +
        `Subject: ${mgrSubject}\n\n${mgrBody(hold ? heldLine : outside ? "Country Rostering HAS been emailed automatically." : `The shift starts within ${CR_MIN_HOURS} hours, so Country Rostering was NOT emailed. The crew member was asked to phone Country Rostering.`)}`;
    await send({ from: sender, to: trialTo, subject: `TRIAL — ${mgrSubject}`, text: trialText, html: toHtml(trialText, [personLine(p), `Crew member: ${p.member}`]) });
    return;
  }

  let crSent = false, crError = "";
  if (outside && cr && !hold) {
    try {
      await send({ from: sender, to: [cr], cc: uniq([contact?.country_rostering_cc]), reply_to: managerTo.length ? managerTo : undefined, subject: crSubject, text: crBody, html: crHtml, attachments: guide ? guide.attachments : undefined });
      crSent = true;
    } catch (e) { crError = String((e as Error).message || e); }
  }
  const status = hold ? heldLine : crSent ? `Country Rostering HAS been emailed automatically (${cr}).`
    : !outside ? `The shift starts within ${CR_MIN_HOURS} hours, so Country Rostering was NOT emailed. The crew member was asked to phone Country Rostering.`
    : !cr ? "Country Rostering was NOT emailed because no Country Rostering address is set on the roster settings page. The crew member was asked to phone Country Rostering."
    : "The Country Rostering email FAILED to send. The crew member was asked to phone Country Rostering. Please confirm they have been notified.";
  const alertTo = managerTo; // the area manager is covered by the daily digest
  // Not retried after this point, so Country Rostering is never emailed twice; the managers are told if it failed.
  if (crError) console.error("Country Rostering email failed: " + crError);
  if (alertTo.length) {
    try { await send({ from: sender, to: alertTo, subject: mgrSubject, text: mgrBody(status), html: mgrHtml(status) }); }
    catch (e) { if (!crSent) throw e; console.error("Manager alert failed after Country Rostering was emailed: " + e); }
  }
}

// Daily digest for the area manager: every change emailed since the last digest, one email per live cluster.
async function digest() {
  const { data: rows, error } = await sb.from("roster_email_queue").select("id,cluster,group_id,created_at,payload,cr_due_at")
    .eq("kind", "change").not("sent_at", "is", null).is("digest_sent_at", null).order("id");
  if (error) throw new Error(error.message);
  if (!rows?.length) return { clusters: 0, changes: 0 };
  const { data: groups } = await sb.from("groups").select("id,name,type").in("id", [...new Set(rows.map((r: any) => r.group_id))]);
  const gmap = new Map((groups || []).map((g: any) => [g.id, g]));
  const out: unknown[] = [];
  for (const cluster of [...new Set(rows.map((r: any) => r.cluster))]) {
    const mine = rows.filter((r: any) => r.cluster === cluster);
    const ids = mine.map((r: any) => r.id);
    const [{ data: contact }, { data: cl }] = await Promise.all([
      sb.from("roster_contacts").select("*").eq("cluster", cluster).maybeSingle(),
      sb.from("roster_clusters").select("live_from").eq("cluster", cluster).maybeSingle(),
    ]);
    const live = !!cl?.live_from && adelaideToday() >= cl.live_from;
    const to = uniq([contact?.area_manager_email]);
    const real = mine.filter((r: any) => gmap.get(r.group_id)?.type !== "test");
    if (live && to.length && real.length) {
      const cr = (contact?.country_rostering_email || "").trim();
      const byTeam = new Map<string, any[]>();
      for (const r of real) { const n = gmap.get(r.group_id)?.name || "Team"; byTeam.set(n, [...(byTeam.get(n) || []), r]); }
      // Tidied (owner, 16 Dec 2026): one section per station; each change a labelled block (plain text) or a table row (HTML).
      const crNote = (r: any) => {
        const p = r.payload, outside = (Date.parse(p.notice) - Date.parse(r.created_at)) / HOUR > CR_MIN_HOURS;
        return r.cr_due_at ? `In the ${hhmm(new Date(r.cr_due_at))} summary` : outside ? (cr ? "Emailed straight away" : "Not emailed (no address set)") : "Within 24 hours: crew asked to phone";
      };
      const rule = "----------------------------------------";
      const teams = [...byTeam.entries()].sort((x, y) => x[0].localeCompare(y[0]));
      let body = `${real.length} roster change${real.length === 1 ? "" : "s"} made within the roster already submitted to Country Rostering, since the last digest. Times are Adelaide time.\n`;
      for (const [team, list] of teams) {
        body += `\n${team.toUpperCase()} (${list.length})\n`;
        for (const r of [...list].sort((x: any, y: any) => byShift(x.payload, y.payload))) {
          const w = stationRow(r.payload);
          const rows: [string, string][] = [["Name", w.name], ["ID", w.id || "-"], ["Level", w.level || "-"], ["Date", w.date], ["Start", w.start],
            ["Finish", w.finish], ["Restriction", w.restriction], ...(w.previous ? [["Previous shift", w.previous] as [string, string]] : []),
            ["Change made", fmt(new Date(r.payload.made_at))], ["Country Rostering", crNote(r)]];
          body += `${rule}\n${w.action} SHIFT\n${rule}\n` + rows.map(([k, v]) => `${(k + ":").padEnd(19)}${v}`).join("\n") + "\n";
        }
        body += `${rule}\n`;
      }
      body += "\nTeam roster managers received each alert as it happened. This digest is sent automatically once a day when there are changes.";
      const colour: Record<string, string> = { ADD: "#1d6b2f", CANCEL: "#a11d1d", CHANGE: "#8a5a00" };
      const cell = (t: string, extra = "") => `<td style="border:1px solid #8a9bb0;padding:5px 8px;vertical-align:top;${extra}">${esc(t)}</td>`;
      const head = ["Action", "Name", "ID", "Level", "Date", "Start", "Finish", "Restriction", "Previous shift", "Change made", "Country Rostering"]
        .map((h) => `<th style="border:1px solid #8a9bb0;background:#dfe7f1;padding:5px 8px;text-align:left;white-space:nowrap">${h}</th>`).join("");
      const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.4;color:#111">` +
        `<p style="margin:0 0 12px">${real.length} roster change${real.length === 1 ? "" : "s"} made within the roster already submitted to Country Rostering, since the last digest. Times are Adelaide time.</p>` +
        teams.map(([team, list]) => `<p style="margin:16px 0 6px;font-size:16px;font-weight:bold">${esc(team)} <span style="font-weight:normal;color:#555;font-size:13px">${list.length} change${list.length === 1 ? "" : "s"}</span></p>` +
          `<table style="border-collapse:collapse;font-size:13px"><tr>${head}</tr>` +
          [...list].sort((x: any, y: any) => byShift(x.payload, y.payload)).map((r: any, i: number) => { const w = stationRow(r.payload);
            return `<tr style="background:${i % 2 ? "#f6f8fb" : "#fff"}">` + cell(w.action, `font-weight:bold;color:${colour[w.action] || "#111"}`) +
              cell(w.name, "font-weight:bold;white-space:nowrap") + cell(w.id, "font-weight:bold") + cell(w.level) + cell(w.date, "white-space:nowrap") +
              cell(w.start) + cell(w.finish, "white-space:nowrap") + cell(w.restriction) + cell(w.previous) +
              cell(fmt(new Date(r.payload.made_at)), "white-space:nowrap") + cell(crNote(r)) + "</tr>"; }).join("") + `</table>`).join("") +
        `<p style="margin:16px 0 0;color:#555">Team roster managers received each alert as it happened. This digest is sent automatically once a day when there are changes.</p></div>`;
      await send({ from: `${cluster} Team Roster <${FROM}>`, to, subject: `[Roster digest] ${cluster}: ${real.length} change${real.length === 1 ? "" : "s"}`, text: body, html });
      out.push({ cluster, changes: real.length });
    } else out.push({ cluster, skipped: true });
    // mark done only after a send (or when nothing can be sent for this cluster: trial, test team, no address)
    await sb.from("roster_email_queue").update({ digest_sent_at: new Date().toISOString() }).in("id", ids);
  }
  return out;
}


// Country Rostering summary (owner, 14 Dec 2026): every held change now due, one email PER CLUSTER (Lower Eyre, Central Eyre,
// West Coast: each from its own cluster, with its own CC and Reply-To), grouped by team then person, compact (team, person with ID, date, start, finish, restriction). Live clusters go to
// Country Rostering (CC that cluster's CC address, replies to that cluster's area manager); trial clusters and the test team go to the trial address marked TRIAL.
// Run hourly by cron job roster-cr-summary: sends only what is due, so a failed send is retried the next hour.
// Sample mode ({"mode":"cr-summary","sample_hours":N}): builds the summary Country Rostering WOULD have got from the
// real changes of the last N hours and sends it only to the Lower Eyre trial address, marked SAMPLE. Marks nothing.
// Add "sample_to" (an address already in roster_contacts) to send a sample there instead.
// Add "layout":"station" or "cluster" to a sample (or a live run) to pick the layout; otherwise CR_LAYOUT decides.

const personKey = (p: any) => (p.staff_id ? "id:" + p.staff_id : "name:" + String(p.member || "").toLowerCase());


function summaryBody(rows: any[], gmap: Map<string, any>, at: Date, cluster: string) {
  const byTeam = new Map<string, any[]>();
  for (const r of rows) { const g = gmap.get(r.group_id); const k = g?.name || "Team"; byTeam.set(k, [...(byTeam.get(k) || []), r]); }
  let body = `Hello Country Rostering,\n\nPlease update the ${cluster} rosters below. Times are Adelaide time.\n`;
  for (const team of [...byTeam.keys()].sort()) {
    body += `\n==============================\n${team.toUpperCase()}\n==============================\n`;
    const byPerson = new Map<string, any[]>();
    for (const r of byTeam.get(team)!) { const k = personKey(r.payload); byPerson.set(k, [...(byPerson.get(k) || []), r]); }
    const people = [...byPerson.values()].sort((a, b) => String(a[0].payload.member).localeCompare(String(b[0].payload.member)));
    for (const changes of people) {
      body += `\n${personLine(changes[0].payload)}\n${changeBlock(changes.map((r: any) => r.payload))}`;
    }
  }
  body += `\n------------------------------\nThanks,\n${cluster} Team Rosters\n\n` +
    `Sent automatically ${fmt(at)}. Summaries go at 07:00 and 19:00. Urgent changes are emailed separately.`;
  return body;
}

async function crSummary(sampleHours = 0, layout = CR_LAYOUT, sampleTo = "", withPdf = CR_PDF) {
  const now = new Date();
  let q = sb.from("roster_email_queue").select("id,cluster,group_id,created_at,payload,cr_due_at").eq("kind", "change").order("id");
  q = sampleHours
    ? q.gte("created_at", new Date(now.getTime() - sampleHours * HOUR).toISOString()).not("sent_at", "is", null)
    : q.not("cr_due_at", "is", null).is("cr_summary_at", null).lte("cr_due_at", new Date(now.getTime() + 5 * 60000).toISOString());
  const { data: rows0, error } = await q;
  if (error) throw new Error(error.message);
  if (!rows0?.length) return { changes: 0 };
  const [{ data: contacts }, { data: clusters }, { data: groups }] = await Promise.all([
    sb.from("roster_contacts").select("*"),
    sb.from("roster_clusters").select("cluster,live_from"),
    sb.from("groups").select("id,name,type").in("id", [...new Set(rows0.map((r: any) => r.group_id))]),
  ]);
  const cmap = new Map((contacts || []).map((c: any) => [c.cluster, c]));
  const live = (cl: string) => { const k = (clusters || []).find((x: any) => x.cluster === cl); return !!k?.live_from && adelaideToday() >= k.live_from; };
  const gmap = new Map((groups || []).map((g: any) => [g.id, g]));
  for (const r of rows0) { const g = gmap.get(r.group_id); if (g) g.cluster = r.cluster; }
  const isReal = (r: any) => live(r.cluster) && gmap.get(r.group_id)?.type !== "test";

  // Stations of one cluster, in name order, each with its payloads (for the cluster PDF).
  const sectionsOf = (list: any[]) => [...new Set(list.map((r: any) => r.group_id))]
    .map((gid) => ({ team: gmap.get(gid)?.name || "Team", list: list.filter((r: any) => r.group_id === gid).map((r: any) => r.payload) }))
    .sort((a, b) => a.team.localeCompare(b.team));
  const pdfMail = async (cluster: string, list: any[], banner = "") => {
    const sections = sectionsOf(list), m = pdfEmail(cluster, sections, now, banner);
    return { ...m, attachments: [{ filename: pdfName(cluster, now), content: await rosterPdf(`Roster changes: ${cluster}`, sections, now, banner) }] };
  };

  let rows = rows0;
  if (sampleHours) { // what the summary would have held: live, real teams, shift starting 24 h or more after the summary
    rows = rows0.filter((r: any) => {
      if (!isReal(r) || !(cmap.get(r.cluster)?.country_rostering_email || "").trim()) return false;
      const due = nextSummary(new Date(r.created_at));
      return (Date.parse(r.payload.notice) - due.getTime()) / HOUR >= CR_MIN_HOURS;
    });
    let to = uniq([cmap.get("Lower Eyre")?.trial_email]);
    if (sampleTo) { // a sample may also go to an address already in the roster contacts (owner, 16 Dec 2026: the area manager)
      const known = (contacts || []).flatMap((c: any) => [c.area_manager_email, c.country_rostering_cc, c.trial_email]).map((x: any) => String(x || "").trim().toLowerCase());
      if (!known.includes(sampleTo.trim().toLowerCase())) throw new Error("sample_to must be an address already in the roster contacts");
      to = [sampleTo.trim()];
    }
    if (!to.length) throw new Error("No Lower Eyre trial address set");
    if (!rows.length) return { sample: true, changes: 0 };
    const sent: unknown[] = [];
    if (CR_GUIDE && withPdf) { // one sample per station in the OP&R guide format
      const mgrs = await managersOf([...new Set(rows.map((r: any) => r.group_id))]);
      for (const gid of [...new Set(rows.map((r: any) => r.group_id))].sort((a, b) => String(gmap.get(a)?.name).localeCompare(String(gmap.get(b)?.name)))) {
        const list = rows.filter((r: any) => r.group_id === gid), team = gmap.get(gid)?.name || "Team";
        const m = await guideMail(team, list.map((r: any) => r.payload), now, mgrs.get(gid) || [],
          `SAMPLE for review: the ${team} email Country Rostering would have got for the real ${team} changes of the last ${sampleHours} hours. Nothing was sent to Country Rostering.`);
        await send({ from: `${team} Team Roster <${FROM}>`, to, subject: `SAMPLE — ${m.subject}`, text: m.text, html: m.html, attachments: m.attachments });
        sent.push({ team, changes: list.length });
      }
      return { sample: true, guide: true, emails: sent };
    }
    if (withPdf) { // one sample per cluster: short email, one PDF with a table per station
      for (const cluster of [...new Set(rows.map((r: any) => r.cluster))].sort()) {
        const list = rows.filter((r: any) => r.cluster === cluster);
        const m = await pdfMail(cluster as string, list, `SAMPLE for review: the ${cluster} email Country Rostering would have got for the real ${cluster} changes of the last ${sampleHours} hours. Nothing was sent to Country Rostering.`);
        await send({ from: `${cluster} Team Rosters <${FROM}>`, to, subject: `SAMPLE — ${m.subject}`, text: m.text, html: m.html, attachments: m.attachments });
        sent.push({ cluster, changes: list.length, stations: new Set(list.map((r: any) => r.group_id)).size });
      }
      return { sample: true, pdf: true, emails: sent };
    }
    if (layout === "station") { // one sample per station, all to the Lower Eyre trial address (the owner's)
      for (const gid of [...new Set(rows.map((r: any) => r.group_id))].sort((a, b) => String(gmap.get(a)?.name).localeCompare(String(gmap.get(b)?.name)))) {
        const list = rows.filter((r: any) => r.group_id === gid), team = gmap.get(gid)?.name || "Team";
        const banner = `SAMPLE for review: the ${team} email Country Rostering would have got for the real ${team} changes of the last ${sampleHours} hours. Nothing was sent to Country Rostering.`;
        const m = stationEmail(team, list.map((r: any) => r.payload), now, { banner });
        await send({ from: `${team} Team Roster <${FROM}>`, to, subject: `SAMPLE — ${m.subject}`, text: m.text, html: m.html });
        sent.push({ team, changes: list.length });
      }
      return { sample: true, layout, emails: sent };
    }
    // one sample per cluster, all to the Lower Eyre trial address (the owner's)
    for (const cluster of [...new Set(rows.map((r: any) => r.cluster))].sort()) {
      const list = rows.filter((r: any) => r.cluster === cluster);
      const text = `SAMPLE: this is the ${cluster} summary Country Rostering would have got for the real ${cluster} changes of the last ${sampleHours} hours ` +
        `that would have been held (shift starting 24 hours or more after the summary). Nothing was sent to Country Rostering.\n\n` +
        `------------------------------\n\n` + summaryBody(list, gmap, now, cluster as string);
      await send({ from: `${cluster} Team Rosters <${FROM}>`, to, subject: `SAMPLE — ${cluster} roster changes for Country Rostering: ${list.length} change${list.length === 1 ? "" : "s"}`,
        text, html: toHtml(text, list.map((r: any) => personLine(r.payload))) });
      sent.push({ cluster, changes: list.length, teams: new Set(list.map((r: any) => r.group_id)).size });
    }
    return { sample: true, emails: sent };
  }

  const out: unknown[] = [];
  const both = (text: string, list: any[]) => ({ text, html: toHtml(text, list.map((r: any) => personLine(r.payload))) });
  const mark = (ids: number[]) => sb.from("roster_email_queue").update({ cr_summary_at: new Date().toISOString() }).in("id", ids);
  if (CR_GUIDE && withPdf) {
    // Live: one email per station to Country Rostering in the OP&R guide format (CC the cluster's CC address, replies to
    // the station's roster managers and the area manager); trial and test rows to the trial address.
    const real = rows.filter(isReal), trial = rows.filter((r: any) => !isReal(r));
    const gids = [...new Set(rows.map((r: any) => r.group_id))].sort((a, b) => String(gmap.get(a)?.name).localeCompare(String(gmap.get(b)?.name)));
    const mgrs = await managersOf(gids);
    for (const gid of gids) {
      const team = gmap.get(gid)?.name || "Team";
      for (const [kind, set] of [["live", real], ["trial", trial]] as const) {
        const list = set.filter((r: any) => r.group_id === gid);
        if (!list.length) continue;
        const c = cmap.get(list[0].cluster);
        const to = kind === "live" ? (c?.country_rostering_email || "").trim() : (c?.trial_email || "").trim();
        if (to) {
          const m = await guideMail(team, list.map((r: any) => r.payload), now, mgrs.get(gid) || [],
            kind === "trial" ? "TRIAL: these changes are on a trial or test roster, so this email came only to the trial address. Nothing was sent to Country Rostering." : "");
          const replyTo = uniq([...(mgrs.get(gid) || []).map((x) => x.email), c?.area_manager_email]);
          const cc = kind === "live" ? uniq([c?.country_rostering_cc]) : [];
          await send({ from: `${team} Team Roster <${FROM}>`, to: [to], cc: cc.length ? cc : undefined,
            reply_to: kind === "live" && replyTo.length ? replyTo : undefined,
            subject: kind === "trial" ? `TRIAL — ${m.subject}` : m.subject, text: m.text, html: m.html, attachments: m.attachments });
        }
        await mark(list.map((r: any) => r.id)); // no address: nothing to send to, mark it done
        out.push({ to: to ? kind : "nobody (no address)", team, changes: list.length });
      }
    }
    return out;
  }
  if (withPdf) {
    // Live: one email per cluster to Country Rostering with the cluster PDF (a table per station); trial rows to the trial address.
    const real = rows.filter(isReal), trial = rows.filter((r: any) => !isReal(r));
    const { data: mgrs } = await sb.from("roster_managers").select("group_id,notify_email").in("group_id", [...new Set(rows.map((r: any) => r.group_id))]);
    for (const [kind, set] of [["live", real], ["trial", trial]] as const) {
      for (const cluster of [...new Set(set.map((r: any) => r.cluster))].sort()) {
        const list = set.filter((r: any) => r.cluster === cluster), c = cmap.get(cluster);
        const to = kind === "live" ? (c?.country_rostering_email || "").trim() : (c?.trial_email || "").trim();
        if (to) {
          const m = await pdfMail(cluster as string, list, kind === "trial" ? "TRIAL: these changes are on a trial or test roster, so this email came only to the trial address. Nothing was sent to Country Rostering." : "");
          const gids = new Set(list.map((r: any) => r.group_id));
          const replyTo = uniq([...(mgrs || []).filter((x: any) => gids.has(x.group_id)).map((x: any) => x.notify_email), c?.area_manager_email]);
          const cc = kind === "live" ? uniq([c?.country_rostering_cc]) : [];
          await send({ from: `${cluster} Team Rosters <${FROM}>`, to: [to], cc: cc.length ? cc : undefined,
            reply_to: kind === "live" && replyTo.length ? replyTo : undefined,
            subject: kind === "trial" ? `TRIAL — ${m.subject}` : m.subject, text: m.text, html: m.html, attachments: m.attachments });
        }
        await mark(list.map((r: any) => r.id)); // no address: nothing to send to, mark it done
        out.push({ to: to ? kind : "nobody (no address)", cluster, changes: list.length });
      }
    }
    return out;
  }
  if (layout === "station") {
    // Live: one email per station to Country Rostering (CC the cluster's CC address, replies to the team's roster managers).
    const real = rows.filter(isReal), trial = rows.filter((r: any) => !isReal(r));
    const { data: mgrs } = await sb.from("roster_managers").select("group_id,notify_email").in("group_id", [...new Set(rows.map((r: any) => r.group_id))]);
    for (const gid of [...new Set(rows.map((r: any) => r.group_id))]) {
      const team = gmap.get(gid)?.name || "Team";
      for (const [kind, set] of [["live", real], ["trial", trial]] as const) {
        const list = set.filter((r: any) => r.group_id === gid);
        if (!list.length) continue;
        const cluster = list[0].cluster, c = cmap.get(cluster);
        const banner = kind === "trial" ? "TRIAL: these changes are on a trial or test roster, so this email came only to the trial address. Nothing was sent to Country Rostering." : "";
        const m = stationEmail(team, list.map((r: any) => r.payload), now, { banner: banner || undefined });
        const to = kind === "live" ? (c?.country_rostering_email || "").trim() : (c?.trial_email || "").trim();
        if (to) {
          const replyTo = uniq([...(mgrs || []).filter((x: any) => x.group_id === gid).map((x: any) => x.notify_email), c?.area_manager_email]);
          const cc = kind === "live" ? uniq([c?.country_rostering_cc]) : [];
          await send({ from: `${team} Team Roster <${FROM}>`, to: [to], cc: cc.length ? cc : undefined,
            reply_to: kind === "live" && replyTo.length ? replyTo : undefined,
            subject: kind === "trial" ? `TRIAL — ${m.subject}` : m.subject, text: m.text, html: m.html });
        }
        await mark(list.map((r: any) => r.id)); // no address: nothing to send to, mark it done
        out.push({ to: to ? kind : "nobody (no address)", team, changes: list.length });
      }
    }
    return out;
  }
  // Live: one email per cluster, from that cluster, to Country Rostering (CC and Reply-To are that cluster's own).
  const real = rows.filter(isReal);
  for (const cluster of [...new Set(real.map((r: any) => r.cluster))].sort()) {
    const list = real.filter((r: any) => r.cluster === cluster);
    const c = cmap.get(cluster), cr = (c?.country_rostering_email || "").trim();
    if (!cr) continue; // handled below
    const cc = uniq([c?.country_rostering_cc]);
    const replyTo = uniq([c?.area_manager_email]);
    const teams = new Set(list.map((r: any) => r.group_id)).size;
    await send({ from: `${cluster} Team Rosters <${FROM}>`, to: [cr], cc: cc.length ? cc : undefined, reply_to: replyTo.length ? replyTo : undefined,
      subject: `Roster changes: ${cluster} — ${list.length} change${list.length === 1 ? "" : "s"}, ${teams} team${teams === 1 ? "" : "s"} — ${fmt(now)}`,
      ...both(summaryBody(list, gmap, now, cluster as string), list) });
    await mark(list.map((r: any) => r.id));
    out.push({ to: "country rostering", cluster, changes: list.length, teams });
  }
  // A live change whose cluster has lost its Country Rostering address: nothing to send to, mark it done.
  const orphan = real.filter((r: any) => !(cmap.get(r.cluster)?.country_rostering_email || "").trim());
  if (orphan.length) { await mark(orphan.map((r: any) => r.id)); out.push({ orphaned: orphan.length }); }
  // Trial clusters and the test team: a TRIAL copy to each cluster's trial address.
  const trial = rows.filter((r: any) => !isReal(r));
  for (const cluster of [...new Set(trial.map((r: any) => r.cluster))].sort()) {
    const list = trial.filter((r: any) => r.cluster === cluster);
    const t = (cmap.get(cluster)?.trial_email || "").trim();
    if (t) await send({ from: `${cluster} Team Rosters <${FROM}>`, to: [t],
      subject: `TRIAL — ${cluster} roster changes for Country Rostering: ${list.length} change${list.length === 1 ? "" : "s"}`,
      ...both(`TRIAL: these changes are on a trial or test roster, so this summary came only to the trial address. Nothing was sent to Country Rostering.\n\n` +
        `------------------------------\n\n` + summaryBody(list, gmap, now, cluster as string), list) });
    await mark(list.map((r: any) => r.id));
    out.push({ to: t ? "trial" : "nobody (no trial address)", cluster, changes: list.length });
  }
  return out;
}

Deno.serve(async (req) => {
  let mode = "", body: any = {};
  try { body = (await req.json()) || {}; mode = body.mode || ""; } catch (_) { /* wake calls send {} */ }
  if (mode === "digest") {
    try { return json({ digest: await digest() }); } catch (e) { return json({ error: String((e as Error).message || e) }, 500); }
  }
  if (mode === "cr-summary") {
    const h = Math.min(Math.max(Number(body.sample_hours) || 0, 0), 72);
    const layout = body.layout === "station" || body.layout === "cluster" ? body.layout : CR_LAYOUT;
    const sampleTo = h && typeof body.sample_to === "string" ? body.sample_to : "";
    const withPdf = (h && typeof body.pdf === "boolean") ? body.pdf as boolean : CR_PDF;
    try { return json({ summary: await crSummary(h, layout, sampleTo, withPdf) }); } catch (e) { return json({ error: String((e as Error).message || e) }, 500); }
  }
  const { data: jobs, error } = await sb.rpc("roster_email_claim");
  if (error) return json({ error: error.message }, 500);
  const results: unknown[] = [];
  for (const job of jobs || []) {
    try { await handle(job); await sb.rpc("roster_email_done", { p_id: job.id, p_error: null }); results.push({ id: job.id, ok: true }); }
    catch (e) {
      const msg = String((e as Error).message || e).slice(0, 500);
      await sb.rpc("roster_email_done", { p_id: job.id, p_error: msg }); results.push({ id: job.id, error: msg });
    }
  }
  return json({ processed: results.length, results });
});
