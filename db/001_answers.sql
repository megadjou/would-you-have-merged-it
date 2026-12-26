-- Answers and percentages. The tables are closed; the page can only call answer().
create table public.questions (
  id text primary key,
  approved integer not null default 0,
  total integer not null default 0
);
create table public.answers (
  player uuid not null,          -- a random id made in the browser, not a person
  question text not null references public.questions(id),
  approved boolean not null,
  at timestamptz not null default now(),
  primary key (player, question)
);
create index answers_question on public.answers(question);
alter table public.questions enable row level security;
alter table public.answers enable row level security;
revoke all on public.questions, public.answers from anon, authenticated;

-- Stores a player's first answer to a question and returns the counts.
create function public.answer(p_player uuid, p_question text, p_approved boolean)
returns json
language plpgsql security definer set search_path = '' as $$
declare added integer; result json;
begin
  if p_player is null or p_approved is null
     or not exists (select 1 from public.questions q where q.id = p_question) then return null; end if;
  insert into public.answers(player, question, approved) values (p_player, p_question, p_approved)
    on conflict do nothing;
  get diagnostics added = row_count;
  if added = 1 then
    update public.questions q
       set total = q.total + 1, approved = q.approved + p_approved::int
     where q.id = p_question;
  end if;
  select json_build_object('approved', q.approved, 'total', q.total) into result
    from public.questions q where q.id = p_question;
  return result;
end $$;
revoke execute on function public.answer(uuid, text, boolean) from public;
grant execute on function public.answer(uuid, text, boolean) to anon;
grant execute on function public.answer(uuid, text, boolean) to authenticated;
