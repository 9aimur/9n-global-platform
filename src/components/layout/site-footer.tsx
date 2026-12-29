import { Logo } from "@/components/brand/logo";
import { company } from "@/lib/company";
import { PartnerLine } from "./partner-line";

export function SiteFooter() {
  return (
    <footer className="on-blue bg-brand text-[15px] text-light">
      <div className="wrap grid gap-10 pt-14 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <Logo on="blue" height={58} />
        <div><h2 className="mb-3 text-base text-white">Office</h2><address className="not-italic">{company.address}</address><p className="mt-2">{company.hours}</p></div>
        <div className="grid content-start gap-2"><h2 className="mb-1 text-base text-white">Contact</h2>
          <a className="hover:text-white" href={company.phoneHref}>{company.phone}</a>
          <a className="hover:text-white" href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
      <div className="wrap"><p className="border-t border-sky py-6 text-sm"><PartnerLine /></p></div>
    </footer>
  );
}
