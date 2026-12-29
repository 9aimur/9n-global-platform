import type { MetadataRoute } from "next";
import { env, isLive } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/candidate/", "/api/"] },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
