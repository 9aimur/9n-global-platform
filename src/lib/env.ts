import { z } from "zod";

/** Public settings only. Server secrets get their own server-only module in Phase 03. */
const schema = z.object({
  siteUrl: z.url().transform((u) => u.replace(/\/$/, "")),
  stage: z.enum(["preview", "live"]),
});

export function parsePublicEnv(source: { siteUrl?: string; stage?: string }) {
  return schema.parse({
    siteUrl: source.siteUrl || "http://localhost:3000",
    // Anything not explicitly live stays hidden from search engines.
    stage: source.stage || "preview",
  });
}

export const env = parsePublicEnv({
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  stage: process.env.NEXT_PUBLIC_SITE_STAGE,
});

export const isLive = env.stage === "live";
