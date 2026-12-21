## Project rules
- Shared site chrome and section pieces live in `src/components/site/`; page copy and data lists live in `src/lib/site-content.ts` to keep routes thin.
- Enquiries are stored in `public.enquiries` by `submitEnquiry` in `src/lib/enquiry.functions.ts` using the server admin client. The table must not allow visitors to read submissions.
- Keep the Supabase service-role key in server-only configuration; never expose it to browser code.
- All wording, images, and logo are original; never copy content from the reference site the layout was modelled on.
