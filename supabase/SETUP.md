# Supabase setup for BOOK RO SERVICE

Bookings, visitor tracking and the admin panel all use one Supabase project.
To set up a new project:

## 1. Create the database

Supabase dashboard → **SQL Editor** → New query → paste all of
[`migrations/20261204000000_init.sql`](migrations/20261204000000_init.sql) → **Run**.

Run the whole file, including the grants at the end. New Supabase projects don't
grant table access automatically, and without the grants every booking fails with
"permission denied".

## 2. Deploy the `ingest` function

Dashboard → **Edge Functions** → **Deploy a new function** → **Via Editor**:

- Name: `ingest`
- Paste [`functions/ingest/index.ts`](functions/ingest/index.ts)
- After deploying, open the function's **Details** and turn **Verify JWT** **off**.

Or with the Supabase CLI: `supabase functions deploy ingest --no-verify-jwt`.

## 3. Create the admin login

1. **Authentication → Users → Add user → Create new user**: enter the admin email
   and a strong password, tick **Auto Confirm User**.
2. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
3. SQL Editor → run (replace the email):

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'admin@example.com';
   ```

Only users in `public.admins` can see data in the admin panel.

## 4. Connect the website

Copy **Project URL** and the **Publishable key** (Project Settings → API Keys) into
[`client/lib/supabase.ts`](../client/lib/supabase.ts).
