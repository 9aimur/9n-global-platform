# 9N Global Recruitment platform

Status: Phase 01 approved. Phase 02 built, waiting for the owner's approval and a Netlify test site. Start no phase before the owner approves the one before it.

Commands: `npm run check` (lint, types, unit), `npm run build`, `npm run e2e`. Next.js 16: read `node_modules/next/dist/docs` before using an API from memory.

- Owner is not a programmer: explain simply, give click-by-click steps, never require Git.
- Read `docs/` before changing anything; update the matching document with each change.
- Brand: `brand/9N-Global-Website-Brand-Sheet.pdf` and `brand/tokens.css` only. Inter only. No new colours. Never redraw the logo.
- Never invent company facts (licence, BAIRA, statistics, clients, testimonials). Mark missing ones "needs verification" and keep them unpublished.
- Database changes only through `supabase/migrations`. RLS on every table. Internal notes stay in separate tables.
- Secret keys are server-only and never in files.
- Files upload directly to Supabase storage, not through Netlify functions.
- TypeScript stays below 6.1 until eslint-config-next supports newer.
- Never deploy to 9nglobalrecruitment.com without the owner's explicit approval.
- Licence RL-2236 and BAIRA membership belong to Haor Human Resources Co.; always name it beside them.
- Keep the existing public page addresses (docs/03-sitemap.md).
- Add a page to `src/lib/navigation.ts` in the same change that creates it. No dead links.
- `src/proxy.ts` closes both portals. Phase 03 must check the user again in every page and server action.
- `/style-guide` shows all shared components and does not exist when `NEXT_PUBLIC_SITE_STAGE=live`.
- Defaults used until the owner says otherwise: partner named beside the licence, white text on orange buttons, 90 days before reapplying, Bangla pages planned.
- The GitHub repository is public by the owner's choice. Never commit candidate or employer data, real documents, keys, or internal business notes (`docs/01-website-audit.md`, `docs/08-roadmap.md` and `docs/internal/` are ignored; the owner has 01 and 08 in the Phase 02 ZIP).
