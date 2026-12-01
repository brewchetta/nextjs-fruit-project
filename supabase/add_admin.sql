-- Make an existing user an admin (can add/edit/delete fruit at /admin).
-- Not a migration: it changes data, not schema. Run it in the Supabase SQL Editor.
--
-- 1. Dashboard -> Authentication -> Users -> "Add user" (email + password).
--    Recommended: Authentication -> Sign In / Providers -> Email -> turn OFF
--    "Allow new users to sign up", so only accounts you create exist.
-- 2. Replace the email below with that user's email and run this.

insert into public.admins (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict (user_id) do nothing;

-- Check it worked (should return one row):
-- select u.email from public.admins a join auth.users u on u.id = a.user_id;

-- To revoke admin access later:
-- delete from public.admins where user_id = (select id from auth.users where email = 'admin@example.com');
