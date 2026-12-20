-- =============================================================================
-- Make the first admin
-- =============================================================================
-- 1. Sign up on the website with your own email and confirm it.
-- 2. Replace the email below and run this in the Supabase SQL Editor.
-- After that, use the website's Admin -> Members page to change roles.
-- =============================================================================

update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com');
