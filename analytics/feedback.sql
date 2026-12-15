-- Anonymous, deliberately structured reports: no user identifier, run ID, or free text.
create table public.nl_question_feedback (
  report_id uuid primary key,
  submitted_at timestamptz not null default now(),
  level smallint not null check (level between 0 and 3),
  variant smallint not null check (variant between 0 and 2),
  question_index smallint not null check (question_index between 0 and 19),
  reason smallint not null check (reason between 0 and 6),
  language text not null check (language in ('nl','ru','uk','en'))
);
alter table public.nl_question_feedback enable row level security;
revoke all on table public.nl_question_feedback from public, anon, authenticated;
grant insert (report_id,level,variant,question_index,reason,language) on public.nl_question_feedback to anon;
grant select on public.nl_question_feedback to authenticated;
create policy "Anonymous question feedback can only be submitted" on public.nl_question_feedback
  for insert to anon with check (true);
create policy "Only verified approved admin can read feedback" on public.nl_question_feedback
  for select to authenticated using ((select nl_analytics_private.is_admin()));
create index nl_question_feedback_submitted_idx on public.nl_question_feedback(submitted_at desc, report_id desc);
