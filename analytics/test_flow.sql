-- Optional test lifecycle analytics. Insert-only from browser; read only by existing admin.
create table public.nl_test_flow (
  run_id uuid not null,
  seq integer not null check (seq between 1 and 100000),
  mode smallint not null check (mode between -1 and 3),
  stage text not null check (stage in ('start','progress','pause','finished','stopped','time','restart')),
  level smallint not null check (level between 0 and 3 and (mode=-1 or mode=level)),
  variant smallint not null check (variant between 0 and 2),
  question smallint not null check (question between 1 and 20),
  answered smallint not null check (answered between 0 and 20),
  marks smallint[] check (marks is null or (
    mode>=0 and stage in ('finished','stopped','time') and array_ndims(marks)=1 and cardinality(marks)=20
    and array_remove(marks,null) <@ array[0,1,2]::smallint[]
    and (stage<>'finished' or cardinality(array_remove(marks,null))=20)
  )),
  submitted_at timestamptz not null default now(),
  primary key (run_id,seq)
);
alter table public.nl_test_flow enable row level security;
revoke all on public.nl_test_flow from public,anon,authenticated;
grant insert (run_id,seq,mode,stage,level,variant,question,answered,marks) on public.nl_test_flow to anon,authenticated;
grant select on public.nl_test_flow to authenticated;
create policy flow_insert on public.nl_test_flow for insert to anon,authenticated with check (true);
create policy flow_admin_read on public.nl_test_flow for select to authenticated using ((select public.nl_analytics_access()));
create index nl_test_flow_submitted_idx on public.nl_test_flow(submitted_at);
