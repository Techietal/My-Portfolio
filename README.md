# Silaparasetti Lohith Portfolio

This repository now runs the portfolio on Next.js 15 App Router, with Sanity as the sole content source. Vercel hosts the site and the embedded Studio is available at `/studio`.

## Local setup

1. Copy `.env.example` to `.env.local` and fill in the Sanity project values.
2. Install dependencies with `npm install`.
3. Seed the production dataset once (requires an Editor/write token):

   ```bash
   SANITY_API_WRITE_TOKEN=... npm run import:sanity
   ```

4. Run the application with `npm run dev`, then edit content at `http://localhost:3000/studio`.

The importer reads `src/data/defaultContent.js`, uploads `Passport.png` and `og-image.png`, and creates the matching documents. It is deliberately one-off: do not re-run it after editors have begun creating content.

## Vercel and Sanity configuration

Set these variables in Vercel (and locally for development):

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_VERSION`
- `SANITY_API_READ_TOKEN` (only needed for draft/preview work)
- `SANITY_REVALIDATE_SECRET`
- `NEXT_PUBLIC_SITE_URL`

Add the Vercel deployment URL and `http://localhost:3000` to Sanity’s CORS origins. Create a Sanity webhook with:

- URL: `https://<your-domain>/api/revalidate`
- Trigger: create, update, and delete
- Filter: `_type in ["siteSettings", "aboutSection", "contactSection", "footer", "stat", "experience", "project", "publication", "skillGroup", "achievement", "socialLink"]`
- Secret: the value of `SANITY_REVALIDATE_SECRET`

The signed endpoint revalidates the portfolio tag and root layout. Published changes therefore appear without a Vercel redeploy.

## Commands

- `npm run dev` — Next.js development server
- `npm run build` — production build verification
- `npm run start` — serve a production build
- `npm run import:sanity` — import the existing portfolio source content and assets
- `npm run sanity:dev` — Sanity CLI development command (the deployed Studio remains `/studio`)

Collections with an `order` field are configured with Sanity’s orderable-document plugin. The importer seeds each collection’s initial rank; thereafter drag-and-drop updates the `orderRank` consumed by the public site.
