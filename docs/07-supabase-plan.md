# Supabase plan

Click-by-click instructions are written in Phase 3, when you need them. This is what will be set up.

| Item | Plan |
|---|---|
| Projects | Two: one for testing, one for real data |
| Database | All changes through numbered files in `supabase/migrations` |
| Sign-in | Email and password, verification on; two-step login for staff |
| Redirect addresses | Local, Netlify preview, then the live domain |
| First Super Admin | You sign up normally, then run one short SQL command in the Supabase dashboard. No default password exists. |

## Storage

| Bucket | Access | Path |
|---|---|---|
| `candidate-documents` | Private | `{candidate_id}/{document_id}` |
| `employer-documents` | Private | `{employer_id}/{document_id}` |
| `website-assets` | Public | approved website images only |

Private files open through signed links that expire after about a minute. File names are random, so they reveal nothing. Each upload has its type and size checked by the bucket, then its content checked before staff can use it.

## Environment variables

| Name | Public? |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public |
| `NEXT_PUBLIC_SUPABASE_URL` | Public |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public (safe because RLS is on) |
| `SUPABASE_SECRET_KEY` | **Server only** |
| `RESEND_API_KEY` | **Server only** |
| `EMAIL_FROM` | Server only |

Secrets are typed into Netlify's settings page by you, never into files or chat.

## Plan level

Real candidate passports call for daily backups and a project that does not pause when idle. Those normally need Supabase's paid plan; the free plan is fine for testing. Check current terms and prices on supabase.com before launch.
