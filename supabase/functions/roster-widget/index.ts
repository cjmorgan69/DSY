// roster-widget: the dashboard's "Roster · next 24 hours" counts for the owner's iPhone widget (17 Dec 2026).
// Public GET (verify_jwt off), counts only: the same numbers public.roster_coverage already gives anyone.
// No names, no bookings. Window as on /dashboard/: 3 hours back to 21 hours ahead of the current hour.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const TEAMS = [
  { name: "Cummins", cluster: "Lower Eyre", path: "lowereyre/cummins" },
  { name: "Tumby Bay", cluster: "Lower Eyre", path: "lowereyre/tumbybay" },
  { name: "Port Neill", cluster: "Lower Eyre", path: "lowereyre/portneill" },
  { name: "Coffin Bay", cluster: "Lower Eyre", path: "lowereyre/coffinbay" },
  { name: "Cowell", cluster: "Central Eyre", path: "centraleyre/cowell" },
  { name: "Cleve", cluster: "Central Eyre", path: "centraleyre/cleve" },
  { name: "Lock", cluster: "Central Eyre", path: "centraleyre/lock" },
  { name: "Elliston", cluster: "Central Eyre", path: "centraleyre/elliston" },
  { name: "Kimba", cluster: "West Coast", path: "westcoast/kimba" },
  { name: "Wudinna", cluster: "West Coast", path: "westcoast/wudinna" },
  { name: "Streaky Bay", cluster: "West Coast", path: "westcoast/streakybay" },
  { name: "Port Kenny", cluster: "West Coast", path: "westcoast/port_kenny" },
];
const HOUR = 3600000;

// Operational day (8am to 8am Adelaide) that holds this moment.
function opDate(ms: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Adelaide" }).format(new Date(ms - 8 * HOUR));
}

Deno.serve(async (req) => {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, OPTIONS" };
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    const now = Date.now();
    const days = [...new Set([opDate(now - 3 * HOUR), opDate(now + 21 * HOUR)])];
    const url = Deno.env.get("SUPABASE_URL")!, key = Deno.env.get("SUPABASE_ANON_KEY")!;
    const replies = await Promise.all(days.map(async (d) => {
      const r = await fetch(url + "/rest/v1/rpc/roster_coverage", {
        method: "POST",
        headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
        body: JSON.stringify({ p_teams: TEAMS.map((t) => t.name), p_date: d }),
      });
      if (!r.ok) throw new Error("coverage HTTP " + r.status);
      return r.json();
    }));
    const byStart = new Map<number, { label: string; counts: number[] }>();
    let shorts: string[] = [];
    for (const rep of replies) {
      const col = new Map<string, number>();
      rep.teams.forEach((t: { name: string; shortName: string }, i: number) => col.set(t.name, i));
      if (!shorts.length) shorts = TEAMS.map((t) => rep.teams[col.get(t.name) ?? -1]?.shortName ?? t.name.slice(0, 2));
      for (const h of rep.hours) {
        byStart.set(Date.parse(h.start), {
          label: h.label,
          counts: TEAMS.map((t) => (col.has(t.name) ? h.counts[col.get(t.name)!] : null)),
        });
      }
    }
    const starts = [...byStart.keys()].sort((a, b) => a - b);
    let ni = starts.findIndex((s) => s <= now && now < s + HOUR);
    if (ni < 0) ni = 0;
    const first = Math.max(0, ni - 3);
    const window = starts.slice(first, first + 24);
    const body = {
      ok: true,
      generatedAt: new Date(now).toISOString(),
      hours: window.map((s) => ({ start: new Date(s).toISOString(), label: byStart.get(s)!.label })),
      teams: TEAMS.map((t, i) => ({
        name: t.name,
        short: shorts[i],
        cluster: t.cluster,
        link: "https://dsytraining.com/modules/rosters/" + t.path + "/",
        counts: window.map((s) => byStart.get(s)!.counts[i]),
      })),
    };
    return new Response(JSON.stringify(body), {
      headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "max-age=120" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String((e as Error).message || e) }), {
      status: 502,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }
});
