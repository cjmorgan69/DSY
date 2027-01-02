-- Which cluster the dashboard's Training sessions panel opens on for a leader with no cluster of their own
-- (owner, 2 Jan 2027). Display only: it gives and takes away no access. Applied 2 Jan 2027.
alter table public.user_settings add column if not exists sessions_cluster text
  check (sessions_cluster is null or sessions_cluster in ('Lower Eyre','Central Eyre','West Coast'));
