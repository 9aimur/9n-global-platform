import { NextResponse, type NextRequest } from "next/server";
import { portalRedirect } from "@/lib/portal-access";

/** First layer only. Every portal page and action also checks access itself from Phase 03. */
export function proxy(request: NextRequest) {
  const target = portalRedirect(request.nextUrl.pathname);
  if (!target) return NextResponse.next();
  return NextResponse.redirect(new URL(target, request.url));
}

export const config = { matcher: ["/admin/:path*", "/candidate/:path*"] };
