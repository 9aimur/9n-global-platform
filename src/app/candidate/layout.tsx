import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function CandidateLayout({ children }: LayoutProps<"/candidate">) {
  return children;
}
