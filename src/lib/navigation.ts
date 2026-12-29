export type NavItem = { href: string; label: string };

/** Public menu. Add a page here in the same change that creates it, so no link is ever dead. */
export const siteNav: NavItem[] = [{ href: "/", label: "Home" }];

export function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
