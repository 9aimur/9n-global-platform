# Testing report

## Phase 02, 29 December 2026

| Check | Result |
|---|---|
| Code rules (ESLint) and types (TypeScript) | Pass, no warnings |
| Unit tests | 17 of 17 pass |
| Browser tests, desktop and phone size | 18 pass, 2 skipped on purpose (phone menu on desktop; page refresh on phone) |
| Production build | Pass |
| Netlify build with its Next.js adapter, run locally | Completes. Server functions packaged. The portal guard was packaged too, but its settings could not be read because `edge.netlify.com` is blocked in the workspace; confirm on the real test site that `/admin` leads to the login page |
| Real Netlify site | **Not done.** Needs the owner's Netlify account |

Browser tests cover: pages open and fit the screen, no dead links, portals closed without sign-in, hidden from search engines, security headers, phone menu, form errors, list search, sort and pages, confirmation question, stored page refresh. Browser used: Chromium only; Safari and Firefox are checked in Phase 09.
