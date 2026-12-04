-- BOOK RO SERVICE: database for website tracking, bookings and the admin panel.
-- Run once in a fresh Supabase project (SQL Editor -> paste -> Run).

-- ---------------------------------------------------------------------------
-- Admins: only users listed here can read data in the admin panel.
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------------
-- Visitor sessions
-- ---------------------------------------------------------------------------
create table if not exists public.sessions (
  id uuid primary key,
  visitor_id uuid,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  landing_page text,
  last_path text,
  referrer text,
  source text,
  medium text,
  campaign text,
  term text,
  content text,
  gclid text,
  device_type text,
  browser text,
  os text,
  screen text,
  user_agent text,
  ip_hash text,
  page_view_count integer not null default 0,
  is_returning boolean not null default false,
  risk_score integer not null default 0,
  risk_reasons text[] not null default '{}',
  is_flagged boolean not null default false
);
create index if not exists sessions_first_seen_idx on public.sessions (first_seen desc);
create index if not exists sessions_last_seen_idx on public.sessions (last_seen desc);
create index if not exists sessions_visitor_idx on public.sessions (visitor_id);
create index if not exists sessions_ip_hash_idx on public.sessions (ip_hash, first_seen desc);

create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.sessions (id) on delete cascade,
  path text,
  title text,
  referrer text,
  created_at timestamptz not null default now()
);
create index if not exists page_views_session_idx on public.page_views (session_id);
create index if not exists page_views_created_idx on public.page_views (created_at desc);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.sessions (id) on delete cascade,
  name text not null,
  label text,
  path text,
  metadata jsonb,
  created_at timestamptz not null default now()
);
create index if not exists events_session_idx on public.events (session_id);
create index if not exists events_created_idx on public.events (created_at desc);

-- ---------------------------------------------------------------------------
-- Bookings (leads)
-- ---------------------------------------------------------------------------
create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  location text not null default '',
  service_type text not null default '',
  status text not null default 'new'
    check (status in ('new','contacted','interested','follow_up','converted','not_interested','invalid','spam')),
  notes text,
  assigned_to text,
  follow_up_at timestamptz,
  session_id uuid references public.sessions (id) on delete set null,
  visitor_id uuid,
  landing_page text
);
create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists bookings_session_idx on public.bookings (session_id);

-- ---------------------------------------------------------------------------
-- Row level security: the public website never touches tables directly (the
-- `ingest` edge function writes with the service role). Admins can read
-- everything and update bookings.
-- ---------------------------------------------------------------------------
alter table public.admins enable row level security;
alter table public.sessions enable row level security;
alter table public.page_views enable row level security;
alter table public.events enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "admins read own row" on public.admins;
create policy "admins read own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "admins read sessions" on public.sessions;
create policy "admins read sessions" on public.sessions
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins read page_views" on public.page_views;
create policy "admins read page_views" on public.page_views
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins read events" on public.events;
create policy "admins read events" on public.events
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins read bookings" on public.bookings;
create policy "admins read bookings" on public.bookings
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins update bookings" on public.bookings;
create policy "admins update bookings" on public.bookings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Dashboard numbers for the admin Overview page.
-- ---------------------------------------------------------------------------
create or replace function public.admin_overview(since timestamptz)
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  result json;
begin
  if not public.is_admin() then
    raise exception 'not authorised' using errcode = '42501';
  end if;

  with s as (
    select * from public.sessions where first_seen >= since
  ),
  pv as (
    select * from public.page_views where created_at >= since
  ),
  ev as (
    select * from public.events where created_at >= since
  )
  select json_build_object(
    'sessions', (select count(*) from s),
    'unique_visitors', (select count(distinct visitor_id) from s),
    'page_views', (select count(*) from pv),
    'live_now', (select count(*) from public.sessions where last_seen >= now() - interval '2 minutes'),
    'leads', (select count(*) from public.bookings where created_at >= since),
    'calls', (select count(*) from ev where name = 'call_click'),
    'whatsapp', (select count(*) from ev where name = 'whatsapp_click'),
    'bounce_rate', coalesce((
      select round(100.0 * count(*) filter (where page_view_count <= 1) / nullif(count(*), 0), 1) from s
    ), 0),
    'avg_duration_seconds', coalesce((
      select round(avg(extract(epoch from (last_seen - first_seen))))::int from s
    ), 0),
    'traffic', coalesce((
      select json_object_agg(src, n) from (
        select coalesce(source, 'direct') as src, count(*) as n from s group by 1
      ) t
    ), '{}'::json),
    'devices', coalesce((
      select json_object_agg(dev, n) from (
        select coalesce(device_type, 'unknown') as dev, count(*) as n from s group by 1
      ) t
    ), '{}'::json),
    'top_pages', coalesce((
      select json_agg(json_build_object('path', path, 'views', views)) from (
        select path, count(*) as views from pv group by path order by views desc limit 8
      ) t
    ), '[]'::json),
    'top_ctas', coalesce((
      select json_agg(json_build_object('name', name, 'label', label, 'clicks', clicks)) from (
        select name, label, count(*) as clicks from ev
        where name in ('call_click', 'whatsapp_click', 'button_click', 'link_click')
        group by name, label order by clicks desc limit 8
      ) t
    ), '[]'::json),
    'daily', coalesce((
      select json_agg(json_build_object('day', day, 'views', views) order by day) from (
        select to_char(date_trunc('day', created_at at time zone 'Asia/Kolkata'), 'YYYY-MM-DD') as day,
               count(*) as views
        from pv group by 1
      ) t
    ), '[]'::json)
  ) into result;

  return result;
end;
$$;

revoke all on function public.admin_overview(timestamptz) from public, anon;
grant execute on function public.admin_overview(timestamptz) to authenticated;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Table privileges. New Supabase projects do not grant these automatically,
-- so without them the ingest function fails with "permission denied".
-- ---------------------------------------------------------------------------
grant usage on schema public to service_role, authenticated;
grant select, insert, update, delete
  on public.sessions, public.page_views, public.events, public.bookings, public.admins
  to service_role;
grant usage, select on all sequences in schema public to service_role;
grant select
  on public.sessions, public.page_views, public.events, public.bookings, public.admins
  to authenticated;
grant update (status, notes, assigned_to, follow_up_at, updated_at) on public.bookings to authenticated;
revoke all
  on public.sessions, public.page_views, public.events, public.bookings, public.admins
  from anon;
