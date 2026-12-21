# Mitesh Mountain Stories

Personal mountaineering and trekking website, hosted on Vercel and powered by Supabase.

## Development

Requires Node.js and npm:

```sh
npm install
npm run dev
```

## Supabase setup

The private admin dashboard is available at `/admin`. Sign in with a Supabase Auth account
whose email is listed in the server-side `ADMIN_EMAILS` allowlist (comma-separated).
The dashboard includes the enquiry inbox and an editor for the homepage, About, Guiding,
Trek Experiences, Speaking, and Enquire pages, plus navigation, footer, images, and trek stories.
Page layouts stay fixed. Images can be changed with secure `https` image URLs. Experiences can be
saved as drafts or published to the public Trek Experiences page.

Add the exact sign-in email to `ADMIN_EMAILS` in the server environment and redeploy to grant
admin access. Existing saved homepage and trek content is migrated when it is next loaded.

The editor stores JSON content in the private Supabase Storage bucket `site-content`, created
the first time content is saved. The server requires:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_EMAILS`

The browser build requires `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
Never expose the service-role key to the browser or use a `VITE_` prefix for it.

Website enquiries are stored in the `public.enquiries` table and are visible in the admin inbox.
No email service is used. Keep visitor access to enquiry records disabled with row-level security.

For Vercel, configure the browser variables as build environment variables and the server
variables as runtime environment variables, then redeploy after changing them. For local
development, put the same values in an ignored `.env.local` file.

Password reset emails return to `/admin`; allow `https://kkkkk-xi.vercel.app/admin` in
Supabase Auth's URL Configuration redirect allow list (and your local admin URL for development).

If you use Drizzle Kit to manage the database schema, set `SUPABASE_DB_URL` to the Supabase
Postgres connection string before running migrations.
