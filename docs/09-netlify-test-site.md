# Put the test site online

This makes a **new, separate** Netlify site with a free address. Your current website and domain are not touched.

Dragging the folder into Netlify is not suitable: that method is for finished static files, and this application must be built by Netlify. Netlify therefore reads the project from a private GitHub repository. Claude puts the files there; you do not type any Git commands.

1. Open https://app.netlify.com and sign in.
2. Choose **Add new project**, then **Import an existing project**.
3. Choose **GitHub** and allow access to the new private repository only.
4. Select the repository. Netlify reads the build settings from the project, so leave them as shown.
5. Give the site a name, for example `9n-global-test`. The address becomes `https://9n-global-test.netlify.app`.
6. Open **Environment variables** on the same page and add:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://9n-global-test.netlify.app` (your chosen name) |
   | `NEXT_PUBLIC_SITE_STAGE` | `preview` |

7. Press **Deploy**. Do **not** add your domain.
8. Send the address to Claude for checking.

Netlify changes its wording from time to time. If a button has a different name, send a screenshot.

## Check that it works

Open `/style-guide/system-check` on the test address. Reload: the time stays the same. Press **Make the page again**: the time changes. This proves the server features work on Netlify.

Then open `/admin/candidates` on the test address. It must take you to the staff login page.

## If the deployment fails

- Open the failed deployment, copy the last lines of the log and send them to Claude.
- "Invalid" followed by `stage` or `siteUrl`: one of the two values above is misspelled.
