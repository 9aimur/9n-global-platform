import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { siteNav } from "@/lib/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteNav.map((item) => ({ url: `${env.siteUrl}${item.href === "/" ? "" : item.href}` }));
}
