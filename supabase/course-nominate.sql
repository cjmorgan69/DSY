-- AR course: ask for availability first, then decide the dates (/ar/course/), 2 Jan 2027. Run after course-setup.sql.
-- Phases of a group (course_cohorts.phase):
--   booking     normal booking (the default: every existing group stays here)
--   planned     availability first, not opened yet: students see no dates and can't book
--   nominating  students tick every date they can make, until the end of nominate_closes (Adelaide)
--   closed      closed early by the facilitator; still to decide
--   confirmed   dates decided: normal booking again, on the final dates
-- Ticks are in course_availability (one row per student per date they can make). "None of these" and the flags for
-- students who can't make a confirmed date reuse course_unavailable (source says which). Nothing here sends email.

alter table public.course_cohorts
  add column if not exists phase text not null default 'booking' check (phase in ('booking', 'planned', 'nominating', 'closed', 'confirmed')),
  add column if not exists nominate_closes date;
-- 'planned' was added after the first version went live (NOT yet applied to the live database, 2 Jan 2027).
alter table public.course_cohorts drop constraint if exists course_cohorts_phase_check;
alter table public.course_cohorts add constraint course_cohorts_phase_check check (phase in ('booking', 'planned', 'nominating', 'closed', 'confirmed'));

-- student = they said so; no_match = the confirmed date was not one they ticked; no_answer = they never answered that day
alter table public.course_unavailable
  add column if not exists source text not null default 'student' check (source in ('student', 'no_match', 'no_answer'));

create table if not exists public.course_availability (
  workshop_id uuid not null references public.course_workshops(id) on delete cascade,
  student_id uuid not null references public.course_students(id) on delete cascade,
  nominated_at timestamptz not null default now(),
  primary key (workshop_id, student_id)
);
create index if not exists course_availability_student on public.course_availability (student_id);
alter table public.course_availability enable row level security;
drop policy if exists course_availability_fac_all on public.course_availability;
create policy course_availability_fac_all on public.course_availability for all to authenticated
  using (public.is_facilitator()) with check (public.is_facilitator());
revoke all on public.course_availability from anon;
grant select, insert, update, delete on public.course_availability to authenticated;

-- Are ticks still open for this group?
create or replace function public.course_nominating(c public.course_cohorts) returns boolean
language sql stable set search_path = public as $$
  select c.phase = 'nominating' and c.nominate_closes is not null and course_today() <= c.nominate_closes $$;

/* ------- existing functions, same as course-setup.sql plus the phase, the ticks and the source of a flag ------- */

create or replace function public.course_home() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me course_students; c course_cohorts; out jsonb;
begin
  me := course_me();
  if me.id is null then
    return jsonb_build_object('enrolled', false,
      'name', (select full_name from profiles where id = auth.uid()),
      'staff_id', (select staff_id from profiles where id = auth.uid()));
  end if;
  select * into c from course_cohorts where id = me.cohort_id;
  select jsonb_build_object(
    'enrolled', true,
    'today', course_today(),
    'student', jsonb_build_object('first_name', me.first_name, 'last_name', me.last_name),
    'cohort', jsonb_build_object('name', c.name, 'course_name', c.course_name, 'total_days', c.total_days, 'cutoff_hours', c.cancel_cutoff_hours,
      'phase', c.phase, 'nominate_closes', c.nominate_closes, 'nominating', course_nominating(c)),
    'days', coalesce((select jsonb_agg(jsonb_build_object('day', d.day_number, 'title', d.title, 'links', d.links, 'extra', d.extra) order by d.day_number)
                      from course_days d where d.cohort_id = c.id), '[]'),
    'workshops', coalesce((select jsonb_agg(jsonb_build_object(
        'id', w.id, 'day', w.day_number, 'date', w.date, 'start', to_char(w.start_time, 'HH24:MI'), 'end', to_char(w.end_time, 'HH24:MI'),
        'location', w.location, 'notes', w.notes, 'capacity', w.capacity, 'cancelled', w.cancelled,
        'booked', (select count(*) from course_bookings b join course_students s on s.id = b.student_id where b.workshop_id = w.id and b.status = 'confirmed' and s.active),
        'waitlist', (select count(*) from course_bookings b join course_students s on s.id = b.student_id where b.workshop_id = w.id and b.status = 'waitlist' and s.active),
        'my', (select b.status from course_bookings b where b.workshop_id = w.id and b.student_id = me.id and b.status <> 'cancelled'),
        'my_place', (select count(*) + 1 from course_bookings b2 join course_students s2 on s2.id = b2.student_id
                     where b2.workshop_id = w.id and b2.status = 'waitlist' and s2.active
                       and b2.booked_at < (select b.booked_at from course_bookings b where b.workshop_id = w.id and b.student_id = me.id)),
        'can_make', exists (select 1 from course_availability v where v.workshop_id = w.id and v.student_id = me.id),
        'attended', (select a.status from course_attendance a where a.workshop_id = w.id and a.student_id = me.id),
        'can_cancel', course_starts_at(w) - now() > make_interval(hours => c.cancel_cutoff_hours)
      ) order by w.date, w.start_time) from course_workshops w where w.cohort_id = c.id), '[]'),
    'unavailable', coalesce((select jsonb_agg(jsonb_build_object('day', u.day_number, 'note', u.note, 'sent_at', u.sent_at, 'source', u.source))
                             from course_unavailable u where u.student_id = me.id and u.status = 'open'), '[]')
  ) into out;
  return out;
end $$;

create or replace function public.course_book(p_workshop uuid, p_waitlist boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students; w course_workshops; c course_cohorts; other course_workshops; booked int; kind text := 'booked';
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet. Ask your facilitator.'; end if;
  select * into w from course_workshops where id = p_workshop for update;
  if w.id is null or w.cohort_id <> me.cohort_id then raise exception 'That date is not part of your course.'; end if;
  select * into c from course_cohorts where id = w.cohort_id;
  if c.phase in ('planned', 'nominating', 'closed') then raise exception 'Dates are not final yet. Tick the dates you can make on the AR course page; you are booked once they are confirmed.'; end if;
  if w.cancelled then raise exception 'That date has been cancelled.'; end if;
  if w.date < course_today() then raise exception 'That date has already run.'; end if;
  if exists (select 1 from course_attendance a join course_workshops x on x.id = a.workshop_id
             where a.student_id = me.id and x.day_number = w.day_number and x.cohort_id = w.cohort_id and a.status in ('present', 'late')) then
    raise exception 'You have already done Day %.', w.day_number;
  end if;
  if exists (select 1 from course_bookings where workshop_id = w.id and student_id = me.id and status = 'confirmed') then
    raise exception 'You are already booked on this date.';
  end if;

  select count(*) into booked from course_bookings b join course_students s on s.id = b.student_id
    where b.workshop_id = w.id and b.status = 'confirmed' and s.active;

  if w.capacity is not null and booked >= w.capacity then
    if not p_waitlist then raise exception 'That date is full.'; end if;
    if exists (select 1 from course_bookings b join course_workshops x on x.id = b.workshop_id
               where b.student_id = me.id and x.day_number = w.day_number and x.cohort_id = w.cohort_id
                 and b.status = 'confirmed' and x.date >= course_today() and x.id <> w.id) then
      raise exception 'You are booked on another date for Day %. Cancel it first to wait for this one.', w.day_number;
    end if;
    insert into course_bookings (workshop_id, student_id, status) values (w.id, me.id, 'waitlist')
      on conflict (workshop_id, student_id) do update set status = 'waitlist', booked_at = now(), updated_at = now();
    insert into course_events (cohort_id, kind, student_id, workshop_id, day_number) values (w.cohort_id, 'waitlist', me.id, w.id, w.day_number);
    return course_home();
  end if;

  -- swap out an upcoming booking for the same day (needs to be outside the cut-off to let go of it)
  for other in select x.* from course_bookings b join course_workshops x on x.id = b.workshop_id
               where b.student_id = me.id and x.cohort_id = w.cohort_id and x.day_number = w.day_number
                 and b.status = 'confirmed' and x.id <> w.id and x.date >= course_today() loop
    if course_starts_at(other) - now() <= make_interval(hours => c.cancel_cutoff_hours) then
      raise exception 'Your Day % date is less than % hours away, so it cannot be changed here. Contact your facilitator.', w.day_number, c.cancel_cutoff_hours;
    end if;
    update course_bookings set status = 'cancelled', updated_at = now() where workshop_id = other.id and student_id = me.id;
    kind := 'switched';
    perform course_fill_waitlist(other.id);
  end loop;

  insert into course_bookings (workshop_id, student_id, status) values (w.id, me.id, 'confirmed')
    on conflict (workshop_id, student_id) do update set status = 'confirmed', booked_at = now(), updated_at = now();
  -- leave other waiting lists for this day
  update course_bookings b set status = 'cancelled', updated_at = now() from course_workshops x
    where x.id = b.workshop_id and b.student_id = me.id and x.day_number = w.day_number and b.status = 'waitlist' and x.id <> w.id;
  update course_unavailable set status = 'booked' where student_id = me.id and day_number = w.day_number and status = 'open';
  insert into course_events (cohort_id, kind, student_id, workshop_id, day_number) values (w.cohort_id, kind, me.id, w.id, w.day_number);
  return course_home();
end $$;

create or replace function public.course_cant_make(p_day int, p_note text default '', p_withdraw boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students;
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet.'; end if;
  if p_withdraw then
    update course_unavailable set status = 'withdrawn' where student_id = me.id and day_number = p_day and status = 'open';
    insert into course_events (cohort_id, kind, student_id, day_number) values (me.cohort_id, 'withdrew', me.id, p_day);
    return course_home();
  end if;
  if not exists (select 1 from course_workshops where cohort_id = me.cohort_id and day_number = p_day)
     and not exists (select 1 from course_days where cohort_id = me.cohort_id and day_number = p_day) then
    raise exception 'That day is not part of your course.';
  end if;
  if exists (select 1 from course_bookings b join course_workshops x on x.id = b.workshop_id
             where b.student_id = me.id and x.day_number = p_day and x.cohort_id = me.cohort_id and b.status = 'confirmed' and x.date >= course_today()) then
    raise exception 'You are booked for Day %. Cancel that booking first.', p_day;
  end if;
  insert into course_unavailable (student_id, day_number, note, status, sent_at, source) values (me.id, p_day, left(coalesce(p_note, ''), 300), 'open', now(), 'student')
    on conflict (student_id, day_number) do update set note = excluded.note, status = 'open', sent_at = now(), source = 'student';
  insert into course_events (cohort_id, kind, student_id, day_number, detail) values (me.cohort_id, 'cant_make', me.id, p_day, left(coalesce(p_note, ''), 300));
  return course_home();
end $$;

/* ----------------------------- student ----------------------------- */

-- Save a student's whole answer for one day: every date they can make, or p_none = none of them.
-- An empty answer with p_none false clears the day.
create or replace function public.course_nominate(p_day int, p_workshops uuid[], p_none boolean default false, p_note text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students; c course_cohorts; ids uuid[] := coalesce(p_workshops, '{}');
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet. Ask your facilitator.'; end if;
  select * into c from course_cohorts where id = me.cohort_id for share;  -- waits for a decision in progress
  if not course_nominating(c) then raise exception 'Nominations have closed. Contact your facilitator to change your dates.'; end if;
  if p_none then ids := '{}'; end if;
  if not exists (select 1 from course_workshops where cohort_id = c.id and day_number = p_day and not cancelled and date >= course_today()) then
    raise exception 'That day has no dates to choose from.';
  end if;
  if exists (select 1 from unnest(ids) i where not exists (select 1 from course_workshops w
             where w.id = i and w.cohort_id = c.id and w.day_number = p_day and not w.cancelled and w.date >= course_today())) then
    raise exception 'One of those dates has changed. Reload the page and try again.';
  end if;
  delete from course_availability v using course_workshops w
    where w.id = v.workshop_id and v.student_id = me.id and w.cohort_id = c.id and w.day_number = p_day and v.workshop_id <> all (ids);
  insert into course_availability (workshop_id, student_id) select distinct i, me.id from unnest(ids) i on conflict do nothing;
  if p_none then
    insert into course_unavailable (student_id, day_number, note, status, sent_at, source)
      values (me.id, p_day, left(coalesce(p_note, ''), 300), 'open', now(), 'student')
      on conflict (student_id, day_number) do update set note = excluded.note, status = 'open', sent_at = now(), source = 'student';
  else
    update course_unavailable set status = 'withdrawn' where student_id = me.id and day_number = p_day and status = 'open';
  end if;
  return course_home();
end $$;

/* --------------------------- facilitator --------------------------- */

-- Open (or move the closing date of) a group's nominations.
create or replace function public.course_nominate_open(p_cohort uuid, p_closes date) returns void
language plpgsql security definer set search_path = public as $$
declare c course_cohorts; first_date date;
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  select * into c from course_cohorts where id = p_cohort for update;
  if c.id is null then raise exception 'That group was not found.'; end if;
  if c.phase = 'confirmed' then raise exception 'The dates for this group are already confirmed.'; end if;
  if p_closes is null or p_closes < course_today() then raise exception 'Choose a closing date from today on.'; end if;
  select min(date) into first_date from course_workshops where cohort_id = p_cohort and not cancelled and date >= course_today();
  if first_date is null then raise exception 'Add the date options first.'; end if;
  if p_closes >= first_date then raise exception 'Close before the first date option (%).', to_char(first_date, 'FMDD Mon'); end if;
  update course_cohorts set phase = 'nominating', nominate_closes = p_closes where id = p_cohort;
end $$;

-- Close early (ready to decide), or p_stop = give up and go back to normal booking.
create or replace function public.course_nominate_close(p_cohort uuid, p_stop boolean default false) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  update course_cohorts set phase = case when p_stop then 'booking' else 'closed' end
    where id = p_cohort and phase in ('nominating', 'closed');
  if not found then raise exception 'This group is not collecting availability.'; end if;
end $$;

-- Confirm the dates. p_picks = one date per day; p_keep = days left with all their dates for students to book themselves
-- (e.g. inductions at different stations). Every day that has dates must be in one or the other.
-- For each picked day: the other dates are cancelled, students who ticked the picked date are booked (the waiting list if
-- it is full, first to answer first), and everyone else still to do that day is flagged in course_unavailable.
create or replace function public.course_decide(p_cohort uuid, p_picks uuid[], p_keep int[] default '{}') returns jsonb
language plpgsql security definer set search_path = public as $$
declare c course_cohorts; w course_workshops; s record; n int; missing text; opts uuid[]; taken int;
  booked int := 0; waiting int := 0; flagged int := 0; dropped int := 0;
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  select * into c from course_cohorts where id = p_cohort for update;
  if c.id is null then raise exception 'That group was not found.'; end if;
  if c.phase not in ('nominating', 'closed') then raise exception 'This group is not waiting for a decision.'; end if;
  if course_nominating(c) then raise exception 'Nominations are still open. Close them first.'; end if;

  p_picks := coalesce(p_picks, '{}'); p_keep := coalesce(p_keep, '{}');
  perform 1 from course_workshops where cohort_id = p_cohort for update;
  if exists (select 1 from unnest(p_picks) i where not exists (select 1 from course_workshops x
             where x.id = i and x.cohort_id = p_cohort and not x.cancelled and x.date >= course_today())) then
    raise exception 'One of the chosen dates has changed. Reload the page and try again.';
  end if;
  if exists (select 1 from course_workshops x where x.id = any (p_picks) group by x.day_number having count(*) > 1)
     or exists (select 1 from course_workshops x where x.id = any (p_picks) and x.day_number = any (p_keep)) then
    raise exception 'Choose one date for each day.';
  end if;
  select string_agg(t.day_number::text, ', ' order by t.day_number) into missing from (
    select distinct x.day_number from course_workshops x where x.cohort_id = p_cohort and not x.cancelled and x.date >= course_today()
      and x.day_number <> all (p_keep)
      and not exists (select 1 from course_workshops y where y.id = any (p_picks) and y.day_number = x.day_number)) t;
  if missing is not null then raise exception 'Choose a date for Day %.', missing; end if;

  for w in select * from course_workshops where id = any (p_picks) order by day_number loop
    select array_agg(id) into opts from course_workshops
      where cohort_id = p_cohort and day_number = w.day_number and not cancelled and date >= course_today();
    update course_workshops set cancelled = true, updated_at = now() where id = any (opts) and id <> w.id;
    get diagnostics n = row_count; dropped := dropped + n;
    update course_bookings set status = 'cancelled', updated_at = now()
      where workshop_id = any (opts) and workshop_id <> w.id and status <> 'cancelled';

    -- First let go of, and flag, everyone who can't be on the picked date; then fill the places.
    for s in
      select st.id,
        exists (select 1 from course_availability v where v.student_id = st.id and v.workshop_id = w.id) as can,
        exists (select 1 from course_availability v where v.student_id = st.id and v.workshop_id = any (opts))
          or exists (select 1 from course_unavailable u where u.student_id = st.id and u.day_number = w.day_number and u.status = 'open' and u.source = 'student') as answered,
        exists (select 1 from course_bookings b where b.student_id = st.id and b.workshop_id = w.id and b.status = 'confirmed') as had
      from course_students st
      where st.cohort_id = p_cohort and st.active
        and not exists (select 1 from course_attendance a join course_workshops x on x.id = a.workshop_id
                        where a.student_id = st.id and x.cohort_id = p_cohort and x.day_number = w.day_number and a.status in ('present', 'late'))
    loop
      continue when s.can or (s.had and not s.answered);   -- an earlier booking on this date stands unless they answered otherwise
      update course_bookings set status = 'cancelled', updated_at = now() where workshop_id = w.id and student_id = s.id and status <> 'cancelled';
      insert into course_unavailable (student_id, day_number, note, status, sent_at, source)
        values (s.id, w.day_number, '', 'open', now(), case when s.answered then 'no_match' else 'no_answer' end)
        on conflict (student_id, day_number) do update set note = '', status = 'open', sent_at = now(), source = excluded.source
          where not (course_unavailable.status = 'open' and course_unavailable.source = 'student');  -- keep their own note
      insert into course_events (cohort_id, kind, student_id, workshop_id, day_number)
        values (p_cohort, case when s.answered then 'flag_no_match' else 'flag_no_answer' end, s.id, w.id, w.day_number);
      flagged := flagged + 1;
    end loop;

    select count(*) into taken from course_bookings b join course_students st on st.id = b.student_id
      where b.workshop_id = w.id and b.status = 'confirmed' and st.active;
    for s in
      select st.id from course_availability v join course_students st on st.id = v.student_id
      where v.workshop_id = w.id and st.active
        and not exists (select 1 from course_bookings b where b.workshop_id = w.id and b.student_id = st.id and b.status = 'confirmed')
        and not exists (select 1 from course_attendance a join course_workshops x on x.id = a.workshop_id
                        where a.student_id = st.id and x.cohort_id = p_cohort and x.day_number = w.day_number and a.status in ('present', 'late'))
      order by v.nominated_at, st.id
    loop
      insert into course_bookings (workshop_id, student_id, status, booked_at)
        values (w.id, s.id, case when w.capacity is null or taken < w.capacity then 'confirmed' else 'waitlist' end, clock_timestamp())
        on conflict (workshop_id, student_id) do update set status = excluded.status, booked_at = excluded.booked_at, updated_at = now();
      update course_unavailable set status = 'booked' where student_id = s.id and day_number = w.day_number and status = 'open';
      if w.capacity is null or taken < w.capacity then
        taken := taken + 1;
        insert into course_events (cohort_id, kind, student_id, workshop_id, day_number) values (p_cohort, 'auto_booked', s.id, w.id, w.day_number);
      else
        waiting := waiting + 1;
        insert into course_events (cohort_id, kind, student_id, workshop_id, day_number) values (p_cohort, 'waitlist', s.id, w.id, w.day_number);
      end if;
    end loop;
    booked := booked + taken;
  end loop;

  update course_cohorts set phase = 'confirmed' where id = p_cohort;
  return jsonb_build_object('booked', booked, 'waitlist', waiting, 'flagged', flagged, 'cancelled_dates', dropped);
end $$;

revoke execute on function public.course_nominate(int, uuid[], boolean, text) from public, anon;
revoke execute on function public.course_nominate_open(uuid, date) from public, anon;
revoke execute on function public.course_nominate_close(uuid, boolean) from public, anon;
revoke execute on function public.course_decide(uuid, uuid[], int[]) from public, anon;
grant execute on function public.course_nominate(int, uuid[], boolean, text) to authenticated;
grant execute on function public.course_nominate_open(uuid, date) to authenticated;
grant execute on function public.course_nominate_close(uuid, boolean) to authenticated;
grant execute on function public.course_decide(uuid, uuid[], int[]) to authenticated;
