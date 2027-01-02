-- AR course: choose the dates from availability (owner, 2 Jan 2027). Run after course-setup.sql.
-- A group in the "nominating" phase: students tick EVERY date they can make, until a closing date. After closing, the
-- leader confirms one date per course day; the other options are cancelled, students who ticked the confirmed date are
-- booked, and anyone who didn't is flagged in course_unavailable (the existing "Can't make a day" list).
-- Every existing group stays in the "booking" phase, where nothing changes. Nothing here sends an email.
-- Three live functions change: course_home() returns extra fields, course_book() refuses while dates are being chosen,
-- course_cant_make() marks the note as the student's own.

alter table public.course_cohorts
  add column if not exists phase text not null default 'booking' check (phase in ('booking', 'nominating', 'deciding')),
  add column if not exists nominate_closes date,               -- last day students can tick (to midnight, Adelaide); only dates after it are options
  add column if not exists dates_confirmed_at timestamptz;

-- course_unavailable already holds one "can't make any date for this day" note per student per day. 'dates' = put there
-- when the dates were confirmed, not sent by the student.
alter table public.course_unavailable
  add column if not exists source text not null default 'student' check (source in ('student', 'dates'));

-- The ticks: one row per date a student can make.
create table if not exists public.course_nominations (
  workshop_id uuid not null references public.course_workshops(id) on delete cascade,
  student_id uuid not null references public.course_students(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (workshop_id, student_id)
);
create index if not exists course_nominations_student on public.course_nominations (student_id);
alter table public.course_nominations enable row level security;
drop policy if exists course_nominations_fac_all on public.course_nominations;
create policy course_nominations_fac_all on public.course_nominations for all to authenticated
  using (public.is_facilitator()) with check (public.is_facilitator());
revoke all on public.course_nominations from anon;

-- Can students tick right now?
create or replace function public.course_nominating(c public.course_cohorts) returns boolean
language sql stable set search_path = public as $$
  select c.phase = 'nominating' and c.nominate_closes is not null and course_today() <= c.nominate_closes
$$;

-- Is this date one of the options? Dates on or before the closing date run as booked and are left alone.
create or replace function public.course_is_option(w public.course_workshops, c public.course_cohorts) returns boolean
language sql stable set search_path = public as $$
  select w.cohort_id = c.id and not w.cancelled and w.date >= course_today() and w.date > c.nominate_closes
$$;

-- Has this student already done this course day?
create or replace function public.course_day_done(p_student uuid, p_cohort uuid, p_day int) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from course_attendance a join course_workshops x on x.id = a.workshop_id
                 where a.student_id = p_student and x.cohort_id = p_cohort and x.day_number = p_day and a.status in ('present', 'late'))
$$;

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
      'phase', c.phase, 'closes', c.nominate_closes, 'nominating', course_nominating(c), 'confirmed_at', c.dates_confirmed_at),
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
        'nominated', exists (select 1 from course_nominations n where n.workshop_id = w.id and n.student_id = me.id),
        'attended', (select a.status from course_attendance a where a.workshop_id = w.id and a.student_id = me.id),
        'can_cancel', course_starts_at(w) - now() > make_interval(hours => c.cancel_cutoff_hours)
      ) order by w.date, w.start_time) from course_workshops w where w.cohort_id = c.id), '[]'),
    'unavailable', coalesce((select jsonb_agg(jsonb_build_object('day', u.day_number, 'note', u.note, 'sent_at', u.sent_at, 'source', u.source))
                             from course_unavailable u where u.student_id = me.id and u.status = 'open'), '[]')
  ) into out;
  return out;
end $$;

-- As course-setup.sql, plus the phase check.
create or replace function public.course_book(p_workshop uuid, p_waitlist boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students; w course_workshops; c course_cohorts; other course_workshops; booked int; kind text := 'booked';
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet. Ask your facilitator.'; end if;
  select * into w from course_workshops where id = p_workshop for update;
  if w.id is null or w.cohort_id <> me.cohort_id then raise exception 'That date is not part of your course.'; end if;
  select * into c from course_cohorts where id = w.cohort_id;
  if c.phase <> 'booking' then raise exception 'The dates for this course are still being chosen. Tick the ones you can make on the course page.'; end if;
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

-- As course-setup.sql, plus source = 'student'.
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
  insert into course_unavailable (student_id, day_number, note, status, sent_at) values (me.id, p_day, left(coalesce(p_note, ''), 300), 'open', now())
    on conflict (student_id, day_number) do update set note = excluded.note, status = 'open', sent_at = now(), source = 'student';
  insert into course_events (cohort_id, kind, student_id, day_number, detail) values (me.cohort_id, 'cant_make', me.id, p_day, left(coalesce(p_note, ''), 300));
  return course_home();
end $$;

/* ----------------------------- students ----------------------------- */

-- Tick (or untick) one date. Ticking a date takes back "none of these suit" for that day.
create or replace function public.course_nominate(p_workshop uuid, p_on boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students; w course_workshops; c course_cohorts;
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet. Ask your facilitator.'; end if;
  select * into c from course_cohorts where id = me.cohort_id for share;   -- waits for, or holds off, the leader confirming
  select * into w from course_workshops where id = p_workshop;
  if w.id is null or w.cohort_id <> me.cohort_id then raise exception 'That date is not part of your course.'; end if;
  if not course_nominating(c) then raise exception 'Choosing dates has closed. Contact your facilitator.'; end if;
  if not p_on then
    delete from course_nominations where workshop_id = w.id and student_id = me.id;
    return course_home();
  end if;
  if w.cancelled then raise exception 'That date has been cancelled.'; end if;
  if not course_is_option(w, c) then raise exception 'That date is not one of the options.'; end if;
  if course_day_done(me.id, c.id, w.day_number) then raise exception 'You have already done Day %.', w.day_number; end if;
  insert into course_nominations (workshop_id, student_id) values (w.id, me.id) on conflict do nothing;
  update course_unavailable set status = 'withdrawn' where student_id = me.id and day_number = w.day_number and status = 'open';
  return course_home();
end $$;

-- "None of these suit": clears the day's ticks and sends the existing can't-make note.
create or replace function public.course_nominate_none(p_day int, p_note text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare me course_students; c course_cohorts;
begin
  me := course_me();
  if me.id is null then raise exception 'You are not on a course group yet.'; end if;
  select * into c from course_cohorts where id = me.cohort_id for share;
  if not course_nominating(c) then raise exception 'Choosing dates has closed. Contact your facilitator.'; end if;
  delete from course_nominations n using course_workshops w
    where w.id = n.workshop_id and n.student_id = me.id and w.cohort_id = c.id and w.day_number = p_day;
  perform course_cant_make(p_day, p_note, false);
  return course_home();
end $$;

/* ------------------------ facilitators and leaders ------------------------ */

-- Open date choosing, or change the closing date while it is open (also reopens it after closing).
-- Coming bookings become ticks, so nobody holds a date that might not run. Returns how many were turned into ticks.
create or replace function public.course_nominate_open(p_cohort uuid, p_closes date) returns int
language plpgsql security definer set search_path = public as $$
declare c course_cohorts; n int := 0;
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  select * into c from course_cohorts where id = p_cohort for update;
  if c.id is null then raise exception 'That group was not found.'; end if;
  if c.archived then raise exception 'This group is archived.'; end if;
  if p_closes is null or p_closes < course_today() then raise exception 'Choose a closing date from today on.'; end if;
  if not exists (select 1 from course_workshops where cohort_id = c.id and not cancelled and date > p_closes) then
    raise exception 'There are no dates after that closing date to choose from. Add the date options first.';
  end if;
  if c.phase <> 'booking' and exists (select 1 from course_workshops where cohort_id = c.id and not cancelled and date > c.nominate_closes and date <= p_closes and date >= course_today()) then
    raise exception 'That closing date is on or after one of the date options. Choose an earlier closing date.';
  end if;
  if c.phase = 'booking' then
    insert into course_nominations (workshop_id, student_id)
      select b.workshop_id, b.student_id from course_bookings b join course_workshops w on w.id = b.workshop_id
      where w.cohort_id = c.id and not w.cancelled and w.date > p_closes and b.status in ('confirmed', 'waitlist')
        and not course_day_done(b.student_id, c.id, w.day_number)
      on conflict do nothing;
    update course_bookings b set status = 'cancelled', updated_at = now() from course_workshops w
      where w.id = b.workshop_id and w.cohort_id = c.id and not w.cancelled and w.date > p_closes and b.status in ('confirmed', 'waitlist')
        and not exists (select 1 from course_attendance a where a.workshop_id = b.workshop_id and a.student_id = b.student_id);
    get diagnostics n = row_count;
    insert into course_events (cohort_id, kind, detail) values (c.id, 'nominate_open', 'closes ' || to_char(p_closes, 'FMDD Mon YYYY'));
  end if;
  update course_cohorts set phase = 'nominating', nominate_closes = p_closes, dates_confirmed_at = null where id = c.id;
  return n;
end $$;

-- Close early (p_stop false: go and decide) or call it off and go back to normal booking (p_stop true; ticks are kept).
create or replace function public.course_nominate_close(p_cohort uuid, p_stop boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare c course_cohorts;
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  select * into c from course_cohorts where id = p_cohort for update;
  if c.id is null or c.phase = 'booking' then raise exception 'This group is not choosing dates.'; end if;
  update course_cohorts set phase = case when p_stop then 'booking' else 'deciding' end,
    nominate_closes = case when p_stop then null else nominate_closes end where id = c.id;
  if p_stop then insert into course_events (cohort_id, kind) values (c.id, 'nominate_stop'); end if;
end $$;

-- Confirm the dates. p_choices = the one date to run for each day; p_open = days to leave as they are, for students to
-- book themselves (e.g. an induction that runs in several towns). Every day with a coming date must be in one or the other.
create or replace function public.course_nominate_confirm(p_cohort uuid, p_choices uuid[], p_open int[] default '{}') returns jsonb
language plpgsql security definer set search_path = public as $$
declare c course_cohorts; w course_workshops; s record; missing text; booked int; n_booked int := 0; n_wait int := 0; n_flag int := 0; n_cancel int; is_open boolean; st text; why text;
begin
  if not is_facilitator() then raise exception 'Facilitators only.'; end if;
  select * into c from course_cohorts where id = p_cohort for update;
  if c.id is null or c.phase = 'booking' then raise exception 'This group is not choosing dates.'; end if;
  if course_nominating(c) then raise exception 'Students can still choose dates until the closing date. Close it first.'; end if;
  p_choices := coalesce(p_choices, '{}'); p_open := coalesce(p_open, '{}');
  if (select count(*) from course_workshops x where x.id = any(p_choices) and course_is_option(x, c))
     <> cardinality(p_choices) then
    raise exception 'One of those dates has been cancelled, has passed or is not in this group. Refresh and try again.';
  end if;
  if exists (select 1 from course_workshops x where x.id = any(p_choices) group by x.day_number having count(*) > 1)
     or exists (select 1 from course_workshops x where x.id = any(p_choices) and x.day_number = any(p_open)) then
    raise exception 'Choose one date for each day.';
  end if;
  select string_agg(distinct x.day_number::text, ', ') into missing from course_workshops x
    where course_is_option(x, c) and x.day_number <> all(p_open)
      and not exists (select 1 from course_workshops y where y.id = any(p_choices) and y.day_number = x.day_number);
  if missing is not null then raise exception 'Choose a date for Day %.', missing; end if;

  -- the options not chosen
  update course_bookings b set status = 'cancelled', updated_at = now() from course_workshops x
    where x.id = b.workshop_id and course_is_option(x, c) and x.day_number <> all(p_open)
      and x.id <> all(p_choices) and b.status <> 'cancelled';
  update course_workshops x set cancelled = true, updated_at = now()
    where course_is_option(x, c) and x.day_number <> all(p_open) and x.id <> all(p_choices);
  get diagnostics n_cancel = row_count;

  -- Days left open: someone who ticked only one date is booked on it; everyone else books their own as usual.
  for w in select x.* from course_workshops x where x.id = any(p_choices) or (x.day_number = any(p_open) and course_is_option(x, c)) order by x.day_number, x.date loop
    is_open := w.id <> all(p_choices);
    if not is_open then insert into course_events (cohort_id, kind, workshop_id, day_number) values (c.id, 'date_confirmed', w.id, w.day_number); end if;
    -- first to tick, first booked, if the date has limited places
    for s in select cs.id, n.created_at as ticked from course_students cs
             left join course_nominations n on n.student_id = cs.id and n.workshop_id = w.id
             where cs.cohort_id = c.id and cs.active order by n.created_at nulls last, cs.added_at loop
      continue when course_day_done(s.id, c.id, w.day_number);
      -- already holds a place for this day (booked by a facilitator, or an earlier date whose roll isn't marked yet)
      continue when exists (select 1 from course_bookings b join course_workshops x on x.id = b.workshop_id
                            where b.student_id = s.id and x.cohort_id = c.id and x.day_number = w.day_number and not x.cancelled and b.status = 'confirmed'
                              and not exists (select 1 from course_attendance a where a.workshop_id = x.id and a.student_id = s.id));
      continue when is_open and (s.ticked is null or (select count(*) from course_nominations n join course_workshops x on x.id = n.workshop_id
                                                      where n.student_id = s.id and x.day_number = w.day_number and course_is_option(x, c)) > 1);
      if s.ticked is not null then
        select count(*) into booked from course_bookings b join course_students x on x.id = b.student_id
          where b.workshop_id = w.id and b.status = 'confirmed' and x.active;
        st := case when w.capacity is not null and booked >= w.capacity then 'waitlist' else 'confirmed' end;
        insert into course_bookings (workshop_id, student_id, status, booked_at) values (w.id, s.id, st, clock_timestamp())
          on conflict (workshop_id, student_id) do update set status = excluded.status, booked_at = excluded.booked_at, updated_at = now();
        insert into course_events (cohort_id, kind, student_id, workshop_id, day_number)
          values (c.id, case st when 'confirmed' then 'auto_booked' else 'auto_waitlist' end, s.id, w.id, w.day_number);
        if st = 'confirmed' then n_booked := n_booked + 1; else n_wait := n_wait + 1; end if;
      else
        n_flag := n_flag + 1;
        -- a student's own "none of these suit" note stays as they wrote it
        continue when exists (select 1 from course_unavailable where student_id = s.id and day_number = w.day_number and status = 'open' and source = 'student');
        why := case when exists (select 1 from course_nominations n join course_workshops x on x.id = n.workshop_id
                                 where n.student_id = s.id and x.cohort_id = c.id and x.day_number = w.day_number and x.date > c.nominate_closes)
                    then 'Ticked a different date, not the confirmed one' else 'Did not answer for this day' end;
        insert into course_unavailable (student_id, day_number, note, status, sent_at, source) values (s.id, w.day_number, why, 'open', now(), 'dates')
          on conflict (student_id, day_number) do update set note = excluded.note, status = 'open', sent_at = now(), source = 'dates';
        insert into course_events (cohort_id, kind, student_id, workshop_id, day_number, detail) values (c.id, 'flagged', s.id, w.id, w.day_number, why);
      end if;
    end loop;
  end loop;
  update course_cohorts set phase = 'booking', nominate_closes = null, dates_confirmed_at = now() where id = c.id;
  return jsonb_build_object('booked', n_booked, 'waitlist', n_wait, 'flagged', n_flag, 'cancelled', n_cancel);
end $$;

revoke execute on function public.course_day_done(uuid, uuid, int) from public, anon, authenticated;
revoke execute on function public.course_nominate(uuid, boolean) from public, anon;
revoke execute on function public.course_nominate_none(int, text) from public, anon;
revoke execute on function public.course_nominate_open(uuid, date) from public, anon;
revoke execute on function public.course_nominate_close(uuid, boolean) from public, anon;
revoke execute on function public.course_nominate_confirm(uuid, uuid[], int[]) from public, anon;
grant execute on function public.course_nominate(uuid, boolean) to authenticated;
grant execute on function public.course_nominate_none(int, text) to authenticated;
grant execute on function public.course_nominate_open(uuid, date) to authenticated;
grant execute on function public.course_nominate_close(uuid, boolean) to authenticated;
grant execute on function public.course_nominate_confirm(uuid, uuid[], int[]) to authenticated;
