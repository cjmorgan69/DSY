// Sends a draft email to the owner ONLY (the Lower Eyre trial address in roster_contacts), so a draft can be read as it
// will appear. The address comes from the database, never from the request. Body: {subject, text, attachments:[{filename, content(base64)}]}.
import { createClient } from "npm:@supabase/supabase-js@2";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });
Deno.serve(async (req) => {
  try {
    const b = await req.json();
    const { data } = await sb.from("roster_contacts").select("trial_email").eq("cluster", "Lower Eyre").maybeSingle();
    const to = (data?.trial_email || "").trim();
    if (!to) return json({ error: "no trial address" }, 400);
    const r = await fetch("https://api.resend.com/emails", { method: "POST",
      headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Rosters <EProsters@dsytraining.com>", to: [to], subject: String(b.subject || "Draft"), text: String(b.text || ""),
        attachments: Array.isArray(b.attachments) ? b.attachments.slice(0, 5) : undefined }) });
    return json({ ok: r.ok, status: r.status, body: (await r.text()).slice(0, 300) }, r.ok ? 200 : 500);
  } catch (e) { return json({ error: String(e) }, 500); }
});
