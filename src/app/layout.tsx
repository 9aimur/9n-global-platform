import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import { company } from "@/lib/company";
import { env, isLive } from "@/lib/env";
import "./globals.css";

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: `${company.name} | Manpower Recruitment Agency in Bangladesh`, template: `%s | ${company.name}` },
  description:
    "9N Global Recruitment supplies skilled and unskilled Bangladeshi workers to overseas companies through direct agreements.",
  robots: isLive ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: company.name, images: [{ url: "/brand/social-share.png", width: 1200, height: 450 }] },
};

export const viewport: Viewport = { themeColor: "#0F3F96" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: "var(--surface)", color: "var(--text-heading)", border: "1px solid var(--border)", fontFamily: "inherit" },
          }}
        />
      </body>
    </html>
  );
}
