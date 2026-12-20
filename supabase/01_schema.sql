-- =============================================================================
-- ACT Christian Fellowship: schema, row level security and storage
-- =============================================================================
-- Run in the Supabase SQL Editor after 00_drop_old_schema.sql.
-- Safe to re-run: every statement is idempotent.
--
-- Roles
--   member       anyone who signed up. Writes articles (admin approves them).
--   prayer_team  member who can read prayer requests and mark them prayed.
--   admin        approves articles, manages site content and roles.
--
-- Security model
--   RLS is the real access control. The app's own checks are only for UX.
--   Prayer requests are inserted ONLY by the server (service role), so no
--   browser can insert or read them directly.
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Types
-- -----------------------------------------------------------------------------
do $$ begin
  create type public.user_role as enum ('member', 'prayer_team', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.article_status as enum ('draft', 'pending', 'published', 'rejected');
exception when duplicate_object then null; end $$;

-- -----------------------------------------------------------------------------
-- Profiles (one row per auth user, created by trigger)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  role         public.user_role not null default 'member',
  created_at   timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
      split_part(new.email, '@', 1),
      'Member'
    ), 80)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role of the calling user (null when logged out). Used by RLS policies.
create or replace function public.my_role()
returns public.user_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where id = (select auth.uid());
$$;

-- -----------------------------------------------------------------------------
-- Articles
-- -----------------------------------------------------------------------------
create table if not exists public.articles (
  id               uuid primary key default gen_random_uuid(),
  author_id        uuid not null references public.profiles (id) on delete cascade,
  title            text not null check (char_length(title) between 1 and 200),
  slug             text not null unique check (slug ~ '^[a-z0-9-]{3,120}$'),
  excerpt          text check (char_length(excerpt) <= 300),
  body             text not null check (char_length(body) between 1 and 50000),
  language         text not null check (language in ('en', 'am')),
  cover_image_path text check (char_length(cover_image_path) <= 300),
  status           public.article_status not null default 'draft',
  review_note      text check (char_length(review_note) <= 1000),
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists articles_published_idx on public.articles (status, published_at desc);
create index if not exists articles_author_idx    on public.articles (author_id);

-- Keeps authors from publishing their own work or editing review fields, and
-- maintains published_at / updated_at. Admins pass through.
create or replace function public.articles_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  caller_is_admin boolean := coalesce(public.my_role() = 'admin', false);
begin
  new.updated_at := now();

  if tg_op = 'UPDATE' then
    new.id         := old.id;
    new.author_id  := old.author_id;
    new.slug       := old.slug;
    new.created_at := old.created_at;
  end if;

  if (select auth.uid()) is not null and not caller_is_admin then
    if new.status not in ('draft', 'pending') then
      raise exception 'Only an admin can publish or reject an article'
        using errcode = '42501';
    end if;
    new.review_note := case when tg_op = 'UPDATE' then old.review_note else null end;
  end if;

  if new.status = 'published' then
    new.published_at := coalesce(new.published_at, now());
  else
    new.published_at := null;
  end if;

  return new;
end;
$$;

drop trigger if exists articles_before_write on public.articles;
create trigger articles_before_write
  before insert or update on public.articles
  for each row execute function public.articles_before_write();

-- -----------------------------------------------------------------------------
-- Site content (the slim CMS). Keys and defaults live in lib/content.ts;
-- a row here overrides the default for that key.
-- -----------------------------------------------------------------------------
create table if not exists public.site_content (
  key        text primary key check (key ~ '^[a-z0-9_.]{1,64}$'),
  value_en   text not null default '' check (char_length(value_en) <= 10000),
  value_am   text not null default '' check (char_length(value_am) <= 10000),
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles (id) on delete set null
);

create or replace function public.site_content_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  return new;
end;
$$;

drop trigger if exists site_content_before_write on public.site_content;
create trigger site_content_before_write
  before insert or update on public.site_content
  for each row execute function public.site_content_before_write();

-- -----------------------------------------------------------------------------
-- Prayer requests. No link to any user on purpose: a request is either
-- signed with a free-text name or fully anonymous.
-- -----------------------------------------------------------------------------
create table if not exists public.prayer_requests (
  id         uuid primary key default gen_random_uuid(),
  name       text check (char_length(name) between 1 and 80),
  body       text not null check (char_length(body) between 5 and 2000),
  status     text not null default 'open' check (status in ('open', 'prayed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists prayer_requests_status_idx on public.prayer_requests (status, created_at desc);

-- Rate limiting for the public prayer form. Stores only a keyed hash of the
-- client address, never the address itself. Server-only (service role).
create table if not exists public.submission_log (
  id         bigint generated always as identity primary key,
  key_hash   text not null,
  created_at timestamptz not null default now()
);

create index if not exists submission_log_key_idx on public.submission_log (key_hash, created_at);

-- -----------------------------------------------------------------------------
-- Admin functions
-- -----------------------------------------------------------------------------
create or replace function public.admin_list_members()
returns table (
  id           uuid,
  display_name text,
  role         public.user_role,
  email        text,
  created_at   timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if public.my_role() is distinct from 'admin' then
    raise exception 'Admins only' using errcode = '42501';
  end if;

  return query
    select p.id, p.display_name, p.role, u.email::text, p.created_at
    from public.profiles p
    join auth.users u on u.id = p.id
    order by p.created_at desc;
end;
$$;

create or replace function public.set_user_role(target uuid, new_role public.user_role)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.my_role() is distinct from 'admin' then
    raise exception 'Admins only' using errcode = '42501';
  end if;

  if new_role <> 'admin'
     and exists (select 1 from public.profiles where id = target and role = 'admin')
     and (select count(*) from public.profiles where role = 'admin') <= 1 then
    raise exception 'Cannot remove the last admin' using errcode = 'P0001';
  end if;

  update public.profiles set role = new_role where id = target;
end;
$$;

-- -----------------------------------------------------------------------------
-- Privileges: start from nothing, grant exactly what each role needs.
-- -----------------------------------------------------------------------------
revoke all on public.profiles, public.articles, public.site_content,
              public.prayer_requests, public.submission_log
  from anon, authenticated;

grant select on public.profiles, public.articles, public.site_content
  to anon, authenticated;

grant update (display_name) on public.profiles to authenticated;
grant insert, update, delete on public.articles to authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant select, delete on public.prayer_requests to authenticated;
grant update (status) on public.prayer_requests to authenticated;
-- submission_log: no grants. Service role only.

revoke execute on function public.admin_list_members() from public, anon;
revoke execute on function public.set_user_role(uuid, public.user_role) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.admin_list_members() to authenticated;
grant execute on function public.set_user_role(uuid, public.user_role) to authenticated;
grant execute on function public.my_role() to anon, authenticated;

-- -----------------------------------------------------------------------------
-- Row level security
-- -----------------------------------------------------------------------------
alter table public.profiles        enable row level security;
alter table public.articles        enable row level security;
alter table public.site_content    enable row level security;
alter table public.prayer_requests enable row level security;
alter table public.submission_log  enable row level security;

-- profiles: names are public (article bylines); you can rename yourself only.
drop policy if exists "profiles: public read" on public.profiles;
create policy "profiles: public read" on public.profiles
  for select using (true);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- articles
drop policy if exists "articles: read" on public.articles;
create policy "articles: read" on public.articles
  for select using (
    status = 'published'
    or author_id = (select auth.uid())
    or (select public.my_role()) = 'admin'
  );

drop policy if exists "articles: author insert" on public.articles;
create policy "articles: author insert" on public.articles
  for insert to authenticated
  with check (author_id = (select auth.uid()) and status in ('draft', 'pending'));

drop policy if exists "articles: author update" on public.articles;
create policy "articles: author update" on public.articles
  for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()) and status in ('draft', 'pending'));

drop policy if exists "articles: author delete" on public.articles;
create policy "articles: author delete" on public.articles
  for delete to authenticated
  using (author_id = (select auth.uid()));

drop policy if exists "articles: admin all" on public.articles;
create policy "articles: admin all" on public.articles
  for all to authenticated
  using ((select public.my_role()) = 'admin')
  with check ((select public.my_role()) = 'admin');

-- site_content
drop policy if exists "site_content: public read" on public.site_content;
create policy "site_content: public read" on public.site_content
  for select using (true);

drop policy if exists "site_content: admin all" on public.site_content;
create policy "site_content: admin all" on public.site_content
  for all to authenticated
  using ((select public.my_role()) = 'admin')
  with check ((select public.my_role()) = 'admin');

-- prayer_requests: no insert policy (server inserts with the service role).
drop policy if exists "prayer: team read" on public.prayer_requests;
create policy "prayer: team read" on public.prayer_requests
  for select to authenticated
  using ((select public.my_role()) in ('prayer_team', 'admin'));

drop policy if exists "prayer: team update" on public.prayer_requests;
create policy "prayer: team update" on public.prayer_requests
  for update to authenticated
  using ((select public.my_role()) in ('prayer_team', 'admin'))
  with check ((select public.my_role()) in ('prayer_team', 'admin'));

drop policy if exists "prayer: admin delete" on public.prayer_requests;
create policy "prayer: admin delete" on public.prayer_requests
  for delete to authenticated
  using ((select public.my_role()) = 'admin');

-- submission_log: RLS on, no policies => only the service role can touch it.

-- -----------------------------------------------------------------------------
-- Storage: public 'covers' bucket for article cover images.
-- Members upload into a folder named after their user id; admins anywhere.
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('covers', 'covers', true, 1572864, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "covers: upload own folder" on storage.objects;
create policy "covers: upload own folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'covers'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.my_role()) = 'admin'
    )
  );

drop policy if exists "covers: see own or admin" on storage.objects;
create policy "covers: see own or admin" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'covers'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.my_role()) = 'admin'
    )
  );

drop policy if exists "covers: delete own or admin" on storage.objects;
create policy "covers: delete own or admin" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'covers'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.my_role()) = 'admin'
    )
  );
