-- Daily roster digest for the area manager (28 Nov 2026 plan; Resend free plan is 100 emails a day).
-- The area manager no longer gets an alert per change; the roster-email function (mode "digest") sends one email a day per live cluster.
alter table public.roster_email_queue add column if not exists digest_sent_at timestamptz;
update public.roster_email_queue set digest_sent_at = now() where kind = 'change' and digest_sent_at is null;  -- history is not re-sent

select cron.unschedule('roster-digest') where exists (select 1 from cron.job where jobname = 'roster-digest');
-- 20:37 UTC = 7:07 am Adelaide in summer (6:07 am in winter)
select cron.schedule('roster-digest', '37 20 * * *', $job$
  select net.http_post(
    url := 'https://ekaodnbnpsuayvmxvxbm.supabase.co/functions/v1/roster-email',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVrYW9kbmJucHN1YXl2bXh2eGJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NzIxMzQsImV4cCI6MjEwNzM0ODEzNH0.q3lTeCQAQjYeMUNl6lwsrxUAsTijJikABW4Ua2N4bmI'),
    body := '{"mode":"digest"}'::jsonb, timeout_milliseconds := 60000)
$job$);
