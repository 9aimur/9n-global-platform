const publicPortalPages = new Set(["/candidate/login", "/admin/login"]);

/**
 * Where a portal request must be sent, or null to let it through.
 * Until sign-in exists (Phase 03) nobody is signed in, so every other portal page is closed.
 */
export function portalRedirect(pathname: string, signedIn = false): string | null {
  const area = /^\/(admin|candidate)(\/|$)/.exec(pathname)?.[1];
  if (!area || publicPortalPages.has(pathname.replace(/\/$/, "")) || signedIn) return null;
  return `/${area}/login`;
}
