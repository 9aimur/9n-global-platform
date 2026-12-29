import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLive } from "@/lib/env";

export const metadata: Metadata = { title: "Building blocks", robots: { index: false } };

/** Test pages. They do not exist on the live site. */
export default function StyleGuideLayout({ children }: LayoutProps<"/style-guide">) {
  if (isLive) notFound();
  return children;
}
