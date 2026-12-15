-- Nederlandse Les: minimal, volunteer-only statistics. No learner accounts,
-- contact details, exact browser identifiers, selected wrong answers or text.
-- Admin allowlist is configured privately in the database, never in the repo.
create schema if not exists nl_analytics_private;
revoke all on schema nl_analytics_private from public, anon, authenticated;
grant usage on schema nl_analytics_private to anon, authenticated;

create table nl_analytics_private.admins (
  email text primary key check (email = lower(email) and length(email) between 3 and 254)
);
alter table nl_analytics_private.admins enable row level security;
revoke all on table nl_analytics_private.admins from public, anon, authenticated;

create function nl_analytics_private.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select (select auth.uid()) is not null and exists (
    select 1 from auth.users u
    join nl_analytics_private.admins a on a.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
  );
$$;
revoke all on function nl_analytics_private.is_admin() from public, anon, authenticated;
grant execute on function nl_analytics_private.is_admin() to authenticated;

-- Validate structure, per-question mark bounds, order of levels and retry rules.
create function nl_analytics_private.valid_attempts(p jsonb, reason text)
returns boolean language plpgsql immutable security invoker set search_path = ''
as $$
declare
  a jsonb; m jsonb; n int; i int := 0;
  lv int; vt int; at int; completed boolean; score int; answered int;
  old_lv int := -1; old_vt int := -1; old_at int := 0;
  old_score int := -1; old_complete boolean := false;
begin
  if jsonb_typeof(p) is distinct from 'array' or octet_length(p::text) > 16000 then return false; end if;
  n := jsonb_array_length(p);
  if n not between 1 and 8 then return false; end if;
  for a in select value from jsonb_array_elements(p) loop
    i := i+1;
    if jsonb_typeof(a) is distinct from 'object' then return false; end if;
    if (select count(*) from jsonb_object_keys(a)) <> 5 or not (a ?& array['level','variant','attempt','complete','marks']) then return false; end if;
    if jsonb_typeof(a->'level') is distinct from 'number' or (a->>'level') not in ('0','1','2','3')
      or jsonb_typeof(a->'variant') is distinct from 'number' or (a->>'variant') not in ('0','1','2')
      or jsonb_typeof(a->'attempt') is distinct from 'number' or (a->>'attempt') not in ('1','2')
      or jsonb_typeof(a->'complete') is distinct from 'boolean'
      or jsonb_typeof(a->'marks') is distinct from 'array' then return false; end if;
    lv := (a->>'level')::int; vt := (a->>'variant')::int; at := (a->>'attempt')::int;
    completed := (a->>'complete')::boolean;
    if jsonb_array_length(a->'marks') <> 20 then return false; end if;
    answered := 0; score := 0;
    for m in select value from jsonb_array_elements(a->'marks') loop
      if m = 'null'::jsonb then continue; end if;
      if jsonb_typeof(m) is distinct from 'number' or m::text not in ('0','1','2') then return false; end if;
      answered := answered+1; if m::text = '1' then score := score+1; end if;
    end loop;
    if answered = 0 or (completed and answered <> 20) then return false; end if;
    if not completed and (i<>n or reason='finished') then return false; end if;
    if i=1 then
      if lv<>0 or at<>1 then return false; end if;
    elsif not old_complete then return false;
    elsif lv=old_lv then
      if old_at<>1 or at<>2 or old_score not between 10 and 14 or vt=old_vt then return false; end if;
    elsif lv<>old_lv+1 or at<>1 or old_score<15 then return false;
    end if;
    old_lv:=lv; old_vt:=vt; old_at:=at; old_score:=score; old_complete:=completed;
  end loop;
  if reason='finished' and ((old_score>=15 and old_lv<3) or (old_score between 10 and 14 and old_at=1)) then return false; end if;
  return true;
exception when others then return false;
end;
$$;
revoke all on function nl_analytics_private.valid_attempts(jsonb,text) from public, anon, authenticated;
grant execute on function nl_analytics_private.valid_attempts(jsonb,text) to anon, authenticated;

create table public.nl_test_results (
  run_id uuid primary key,
  submitted_at timestamptz not null default now(),
  elapsed_seconds smallint not null check(elapsed_seconds between 0 and 3600),
  end_reason text not null check(end_reason in ('finished','stopped','time')),
  attempts jsonb not null,
  constraint nl_valid_attempts check (nl_analytics_private.valid_attempts(attempts,end_reason))
);
alter table public.nl_test_results enable row level security;
revoke all on table public.nl_test_results from public, anon, authenticated;
grant insert (run_id, elapsed_seconds, end_reason, attempts) on public.nl_test_results to anon;
grant select on public.nl_test_results to authenticated;
create policy "Volunteer results can only be submitted" on public.nl_test_results
  for insert to anon with check (true);
create policy "Only verified approved admin can read" on public.nl_test_results
  for select to authenticated using ((select nl_analytics_private.is_admin()));
create index nl_test_results_submitted_at_idx on public.nl_test_results (submitted_at desc, run_id desc);

-- This invoker function reveals only whether the authenticated user is authorized.
create function public.nl_analytics_access()
returns boolean language sql stable security invoker set search_path = ''
as $$ select nl_analytics_private.is_admin(); $$;
revoke all on function public.nl_analytics_access() from public, anon, authenticated;
grant execute on function public.nl_analytics_access() to authenticated;
