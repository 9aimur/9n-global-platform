# Platform architecture

One Next.js application, one Supabase project, one Netlify site.

```mermaid
flowchart LR
  V[Visitor] --> N[Netlify: Next.js app]
  C[Candidate] --> N
  A[Staff] --> N
  N -->|user session, RLS applies| DB[(Supabase PostgreSQL)]
  N --> AU[Supabase Auth]
  C -->|one-time signed upload| ST[Supabase private storage]
  A -->|short-lived signed link| ST
  N --> E[Resend email]
```

## Folder plan

```
src/app/(site)       public website
src/app/candidate    Candidate Portal
src/app/admin        Admin Portal
src/app/api          webhooks, sitemap helpers, health check
src/components/ui    shared buttons, forms, tables, dialogs
src/features/*       jobs, applications, candidates, cms ... (queries, actions, validation)
src/lib              supabase clients, auth, permissions, email
supabase/migrations  every database change, in order
tests                unit, database access, end-to-end
```

## Three layers of protection

1. Route check: signed-out users are sent to the right login page.
2. Server check: every page and action verifies the user and the permission again.
3. Database check: Row Level Security refuses the row even if layers 1 and 2 had a bug.

The secret Supabase key is used only in a few server-only modules (invite staff, send system email). It is never used to answer a normal page request.

## Library versions (checked on npm, 29 December 2026)

| Library | Version | Note |
|---|---|---|
| Next.js | 16.5 | Route protection file is `proxy.ts` (formerly `middleware.ts`) |
| React | 19 | |
| TypeScript | **6.0, not 7** | Next.js's lint rules currently require a version below 6.1 |
| Tailwind CSS | 4 | shared components follow the shadcn/ui pattern (Radix parts), written in this project |
| supabase-js / ssr | 2.121 / 0.12 | supabase-js needs Node 22 or newer |
| Zod, React Hook Form, TanStack Table, Recharts | 4, 7, **8**, 3 | Table stays on 8, the version shadcn-style components are written for |
| Node.js | 22 | set on Netlify too |

## Netlify compatibility

Verdict: suitable. Netlify documents zero-configuration support for Next.js 16 through its OpenNext adapter, including server rendering, route handlers and middleware.

| Risk | How the design handles it |
|---|---|
| Netlify functions accept about 6 MB per request (figure from Netlify's forum; confirm in Phase 2) | Files go straight from the browser to private Supabase storage through a one-time signed upload. Passports never pass through Netlify. |
| Functions have a short time limit | Reports are paged and calculated in the database; large exports are split |
| CMS edits must appear without a deployment | Saving in the CMS refreshes the affected pages on demand |
| Private pages must not be cached | Portal pages are always rendered per request with no shared caching |

Phase 2 ends with a small deployment to a free `*.netlify.app` address to prove login, server actions and page refresh before anything is built on top. The live domain is not touched.

## Email

Resend, branded templates, every attempt written to `email_logs`. The sending domain needs DNS records added, which does not affect the current website. Supabase sign-up and password emails use the same provider.

## Verification method

Email verification at launch. SMS verification needs a paid SMS provider and can be added later without redesign. Staff can also create a candidate record for a person who has no email address and link a login to it later.
