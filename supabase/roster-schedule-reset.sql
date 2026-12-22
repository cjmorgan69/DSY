-- Weekly schedule follows the current sent cut-off, and can be reset (owner, 22 Dec 2026).
-- Replaces roster_schedule_first and roster_schedule_get from roster-stage4c.sql / roster-stage4d.sql.

-- First roster day of a send at "at": the current cut-off, as long as its roster day (from 08:00) is the day of the
-- send or later. Before 22 Dec 2026 a cut-off earlier in the day than the send (cut-off Mon 08:00, send Mon 17:00) was
-- ignored and a week was missed. No cut-off, or one from before the send day: the next chosen weekday.
create or replace function public.roster_schedule_first(p_group uuid, p_first_dow integer, at timestamptz)
returns date language sql stable security definer set search_path to 'public' as $$
  select coalesce(
    (select ((sent_until at time zone 'Australia/Adelaide') - interval '8 hours')::date from public.roster_sent
     where group_id = p_group
       and ((sent_until at time zone 'Australia/Adelaide') - interval '8 hours')::date
           >= ((at at time zone 'Australia/Adelaide') - interval '8 hours')::date),
    (select min(d::date) from generate_series((at at time zone 'Australia/Adelaide')::date + 1, (at at time zone 'Australia/Adelaide')::date + 7, interval '1 day') d
     where extract(dow from d) = p_first_dow))
$$;

-- As before, plus the current cut-off (sent_until, and cutoff_day = the roster day it falls on).
create or replace function public.roster_schedule_get(p_group uuid)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare s public.roster_schedules; f date; cut timestamptz; cut_day date;
begin
  if not public.roster_can_manage(p_group) then raise exception 'Only a manager or Team Leader can see the schedule.'; end if;
  select sent_until into cut from public.roster_sent where group_id = p_group;
  cut_day := ((cut at time zone 'Australia/Adelaide') - interval '8 hours')::date;
  select * into s from public.roster_schedules where group_id = p_group;
  if s.group_id is null then
    return jsonb_build_object('enabled', false, 'send_dow', 4, 'send_hour', 12, 'first_dow', 1, 'days', 7, 'remind', true, 'exists', false, 'people', 0,
      'sent_until', cut, 'cutoff_day', cut_day);
  end if;
  f := case when s.enabled and s.next_send_at is not null then public.roster_schedule_first(p_group, s.first_dow, s.next_send_at) end;
  return jsonb_build_object('exists', true, 'enabled', s.enabled, 'send_dow', s.send_dow, 'send_hour', s.send_hour, 'first_dow', s.first_dow,
    'days', s.days, 'remind', s.remind, 'next_send_at', case when s.enabled then s.next_send_at end,
    'skipped', s.enabled and s.skip_send_at is not null and s.skip_send_at = s.next_send_at,
    'next_first', f, 'next_last', f + (s.days - 1), 'last_run_at', s.last_run_at, 'last_result', s.last_result,
    'sent_until', cut, 'cutoff_day', cut_day,
    'people', (select count(distinct x.member_id) from public.roster_push_subs x join public.memberships m on m.member_id = x.member_id where m.group_id = p_group));
end $$;

-- Reset schedule: the cut-off goes to p_first 08:00 (back or forward) and any skip or waiting retry is cleared, so the
-- next send starts from there. The weekly settings are kept.
create or replace function public.roster_schedule_restart(p_group uuid, p_first date)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare today date := (now() at time zone 'Australia/Adelaide')::date;
begin
  if not public.roster_can_manage(p_group) then raise exception 'Only a manager or Team Leader can reset the schedule.'; end if;
  if p_first is null or p_first < today or p_first > today + 60 then
    raise exception 'Choose a first roster day from today to 60 days ahead.';
  end if;
  if exists (select 1 from public.roster_sent where group_id = p_group) then perform public.roster_reset_sent(p_group); end if;
  perform public.roster_set_sent(p_group, (p_first + time '08:00') at time zone 'Australia/Adelaide', false);
  update public.roster_schedules set next_send_at = public.roster_next_send(send_dow, send_hour, now()), skip_send_at = null,
    attempts = 0, claimed_at = null, updated_at = now(), updated_by = auth.uid()
  where group_id = p_group;
  insert into public.roster_change_log (group_id, by_id, action, details)
  values (p_group, auth.uid(), 'Schedule reset', jsonb_build_object('first', p_first));
  return public.roster_schedule_get(p_group);
end $$;
revoke all on function public.roster_schedule_restart(uuid, date) from public, anon;
grant execute on function public.roster_schedule_restart(uuid, date) to authenticated;
