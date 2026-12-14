-- Country Rostering summary (owner, 14 Dec 2026): Country Rostering get at most two emails a day, about 07:00 and
-- 19:00 Adelaide, listing every change across the three clusters grouped by team then person.
-- A change is held for the summary when its shift starts 24 hours or more after that summary; sooner changes
-- (but more than 24 hours out) are still emailed straight away; within 24 hours the crew phones.
-- The roster-email function sets cr_due_at when it holds a change, and cr_summary_at once the summary has gone.
alter table public.roster_email_queue add column if not exists cr_due_at timestamptz;
alter table public.roster_email_queue add column if not exists cr_summary_at timestamptz;
create index if not exists roster_email_queue_cr_due on public.roster_email_queue (cr_due_at) where cr_due_at is not null and cr_summary_at is null;

select cron.unschedule('roster-cr-summary') where exists (select 1 from cron.job where jobname = 'roster-cr-summary');
-- Minute 31 UTC = minute 01 Adelaide (UTC+9:30 or +10:30) every hour; the function sends only what is due, so the
-- summary goes at 07:01 and 19:01 Adelaide, summer or winter, and a failed send is retried the next hour.
select cron.schedule('roster-cr-summary', '31 * * * *', $job$
  select net.http_post(
    url := 'https://ekaodnbnpsuayvmxvxbm.supabase.co/functions/v1/roster-email',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVrYW9kbmJucHN1YXl2bXh2eGJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NzIxMzQsImV4cCI6MjEwNzM0ODEzNH0.q3lTeCQAQjYeMUNl6lwsrxUAsTijJikABW4Ua2N4bmI'),
    body := '{"mode":"cr-summary"}'::jsonb, timeout_milliseconds := 60000)
$job$);
