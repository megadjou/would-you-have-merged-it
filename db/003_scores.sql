-- Saved scores for people who sign in. Answers stay under a random number and are never linked to an account.
create table public.scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  set_id text not null check (length(set_id) between 1 and 20),
  best smallint not null check (best between 0 and 5),
  games integer not null default 0,
  updated timestamptz not null default now(),
  primary key (user_id, set_id)
);
alter table public.scores enable row level security;
revoke all on public.scores from anon, authenticated;
grant select on public.scores to authenticated;
create policy "people see their own scores" on public.scores
  for select to authenticated using ((select auth.uid()) = user_id);

-- Keeps the best score. p_played is false when we only copy what the browser remembered.
create function public.save_score(p_set text, p_score integer, p_played boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid());
begin
  if me is null or p_score is null or p_score not between 0 and 5
     or not (p_set = 'mix' or exists (select 1 from public.questions q where split_part(q.id, '/', 1) = p_set)) then return; end if;
  insert into public.scores as s (user_id, set_id, best, games) values (me, p_set, p_score, p_played::int)
  on conflict (user_id, set_id) do update
    set best = greatest(s.best, excluded.best), games = s.games + excluded.games, updated = now();
end $$;
-- Deletes the account and, through the reference above, its scores.
create function public.delete_me()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is not null then delete from auth.users where id = (select auth.uid()); end if;
end $$;
revoke execute on function public.save_score(text, integer, boolean), public.delete_me() from public, anon;
grant execute on function public.save_score(text, integer, boolean), public.delete_me() to authenticated;
