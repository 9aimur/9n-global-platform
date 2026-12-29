import { PartnerLine } from "@/components/layout/partner-line";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isLive } from "@/lib/env";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-brand px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to main content</a>
      {!isLive && <p className="bg-heading px-5 py-2 text-center text-sm text-white">Test website. The official site is www.9nglobalrecruitment.com.</p>}
      <div className="border-b border-line bg-alt text-sm text-heading"><p className="wrap py-2"><PartnerLine /></p></div>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
