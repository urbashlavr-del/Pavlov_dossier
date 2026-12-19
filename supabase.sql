-- Выполните этот SQL в Supabase → SQL Editor.
create table if not exists public.reviews (
  id bigint generated always as identity primary key,
  display_name text not null check (char_length(display_name) between 1 and 40),
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 1000),
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.review_invites (
  token_hash text primary key,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;
alter table public.review_invites enable row level security;

drop policy if exists "Anyone can read published reviews" on public.reviews;
create policy "Anyone can read published reviews"
on public.reviews for select
using (status = 'published');

revoke all on public.review_invites from anon, authenticated;
revoke insert, update, delete on public.reviews from anon, authenticated;
grant select on public.reviews to anon, authenticated;

-- Одноразовый токен проверяется на сервере базы, в таблице хранится только его SHA-256.
create extension if not exists pgcrypto;

create or replace function public.submit_client_review(
  invite_token text,
  reviewer_name text,
  review_rating integer,
  review_body text
) returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  hashed text;
begin
  if invite_token is null or length(invite_token) < 20 then
    raise exception 'INVITE_INVALID';
  end if;
  hashed := encode(digest(invite_token, 'sha256'), 'hex');
  update public.review_invites
    set used_at = now()
    where token_hash = hashed and used_at is null;
  if not found then
    raise exception 'INVITE_INVALID_OR_USED';
  end if;
  if reviewer_name is null or length(trim(reviewer_name)) not between 1 and 40
     or review_rating not between 1 and 5
     or review_body is null or length(trim(review_body)) not between 10 and 1000 then
    raise exception 'REVIEW_INVALID';
  end if;
  insert into public.reviews(display_name, rating, body, status)
  values (trim(reviewer_name), review_rating, trim(review_body), 'pending');
end;
$$;

revoke all on function public.submit_client_review(text,text,integer,text) from public;
grant execute on function public.submit_client_review(text,text,integer,text) to anon, authenticated;

-- Чтобы создать персональное приглашение, сгенерируйте случайный токен локально,
-- затем сохраните SHA-256 токена в review_invites.
-- Пример SQL после генерации токена:
-- insert into public.review_invites(token_hash) values ('ВСТАВЬТЕ_SHA256_ХЕШ_ТОКЕНА');

-- Публикация отзыва: Supabase → Table Editor → reviews → status = published.
