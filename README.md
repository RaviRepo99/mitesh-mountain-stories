# Mitesh Mountain Stories

https://www.nimsdai.com ( CLONE THIS WEBSITE SAME TO SAME

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mitesh-mountain-stories.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/357a8055-07dd-45ae-bc48-30d96f5fb6d3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Admin dashboard

The private admin dashboard is available at `/admin`. Sign in with a Supabase Auth account whose
email is included in the server-side `ADMIN_EMAILS` allowlist (comma-separated). The dashboard
includes the enquiry inbox and a website editor for homepage copy and trek experiences. Experiences
can be saved as drafts or published to the public Trek Experiences page.

The editor stores its JSON content in the private Supabase Storage bucket `site-content`, created
automatically the first time content is saved. The server requires `SUPABASE_URL`,
`SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_EMAILS`. For local Wrangler
preview, set these in `.output/server/.dev.vars` beside Wrangler's generated config, or pass them
with `--var`. Configure them in your deployment environment as well. Never expose the service-role
key to the browser.

For Vercel, configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for the build, and
the four server variables above for the deployment. Set `LOVABLE_API_KEY` as a server variable
only if owner email alerts are needed. Redeploy after changing environment variables; never commit
`.env` or put the service-role key in a `VITE_` variable.
