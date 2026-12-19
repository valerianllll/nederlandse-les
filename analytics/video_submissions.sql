create table public.nl_video_submissions (
 submission_id uuid primary key,
 submitted_at timestamptz not null default now(),
 lesson_id text not null check (lesson_id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
 lesson_title text not null check (char_length(lesson_title) between 1 and 200),
 learner_name text not null check (char_length(btrim(learner_name)) between 1 and 80),
 language text not null check(language in ('nl','ru','uk','en')),
 answers jsonb not null check (jsonb_typeof(answers)='array' and jsonb_array_length(answers) between 1 and 100 and octet_length(answers::text)<=200000),
 reviewed_at timestamptz
);
alter table public.nl_video_submissions enable row level security;
revoke all on public.nl_video_submissions from public, anon, authenticated;
grant insert (submission_id,lesson_id,lesson_title,learner_name,language,answers) on public.nl_video_submissions to anon;
grant select on public.nl_video_submissions to authenticated;
grant update (reviewed_at) on public.nl_video_submissions to authenticated;
create policy "Learners submit only" on public.nl_video_submissions for insert to anon with check (reviewed_at is null);
create policy "Approved teachers read submissions" on public.nl_video_submissions for select to authenticated using ((select nl_analytics_private.is_admin()));
create policy "Approved teachers mark submissions" on public.nl_video_submissions for update to authenticated using ((select nl_analytics_private.is_admin())) with check ((select nl_analytics_private.is_admin()));
create index nl_video_submissions_date_idx on public.nl_video_submissions (submitted_at desc, submission_id desc);
