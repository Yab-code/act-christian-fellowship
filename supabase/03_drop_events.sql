-- =============================================================================
-- ACT Christian Fellowship: remove events (2026-12-12)
-- =============================================================================
-- The site no longer has events. Run this ONCE in the Supabase SQL Editor on a
-- database that already ran 01_schema.sql before this change.
-- It deletes every event row. Event cover images stay in the 'covers' bucket
-- under events/; delete that folder from the dashboard if you want them gone.
-- =============================================================================

drop table if exists public.events cascade;
