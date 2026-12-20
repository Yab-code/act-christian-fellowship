-- =============================================================================
-- ACT Christian Fellowship: remove the OLD schema
-- =============================================================================
-- Run this ONCE in the Supabase SQL Editor, BEFORE 01_schema.sql.
--
-- !!! THIS PERMANENTLY DELETES DATA !!!
-- Back up anything you want to keep first (Table Editor -> each table ->
-- Export to CSV), especially prayer_requests, members, events and cms.
--
-- The old tables had RLS policies of `USING (true)`, which let anyone holding
-- the public anon key read and change every row. That is why they are
-- removed instead of migrated in place.
-- =============================================================================

-- Old wide-open storage policies on the 'uploads' bucket.
drop policy if exists "Public View Uploads" on storage.objects;
drop policy if exists "Allow All Uploads"   on storage.objects;
drop policy if exists "Allow All Updates"   on storage.objects;
drop policy if exists "Allow All Deletes"   on storage.objects;
-- The 'uploads' bucket itself must be emptied and deleted from the dashboard
-- (Storage -> uploads -> delete bucket). Supabase blocks deleting storage
-- objects with SQL.

drop table if exists public.event_rsvps      cascade;
drop table if exists public.events           cascade;
drop table if exists public.cms              cascade;
drop table if exists public.announcements    cascade;
drop table if exists public.gallery          cascade;
drop table if exists public.prayer_requests  cascade;
drop table if exists public.bible_resources  cascade;
drop table if exists public.scriptures       cascade;
drop table if exists public.applications     cascade;
drop table if exists public.members          cascade;
drop table if exists public.departments      cascade;
drop table if exists public.admins           cascade;
drop table if exists public.audit_logs       cascade;
drop table if exists public.contact_messages cascade;
