# Supabase content setup

Use this if you want to edit portfolio content from Supabase without redeploying.

## 1. Create the tables

Create a free Supabase project, open SQL Editor, then run:

```bash
npm run supabase:seed-sql
```

Copy the printed SQL into Supabase SQL Editor and run it. This creates public-read tables:

- `portfolio_profile`
- `portfolio_sections`
- `portfolio_links`
- `portfolio_projects`
- `portfolio_experiences`
- `portfolio_skill_groups`
- `portfolio_achievements`
- `portfolio_publications`
- `portfolio_stats`

## 2. Connect the portfolio

In `My-Portfolio/.env.local`, use:

```text
VITE_CONTENT_SOURCE=supabase
VITE_SUPABASE_CONTENT_MODE=normalized
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key_here
VITE_SUPABASE_CONTENT_ID=main
```

Restart the Vite dev server after changing env vars.

## 3. Edit content

Open Supabase Dashboard -> Table Editor, then edit the relevant table.

Examples:

- Hero, SEO, About, CTA text: `portfolio_profile` row `main`
- Navigation and section titles: `portfolio_sections`
- Social/contact links: `portfolio_links`
- Projects: `portfolio_projects`
- Experience: `portfolio_experiences`
- Skills: `portfolio_skill_groups`

Save a row and refresh the portfolio. No redeploy is needed.

The anon key is safe for public reads because row level security only allows `select` for anonymous users.
