import { company } from "@/lib/company";

export function PartnerLine() {
  return <>Representative of <b className="font-semibold">{company.partner.name}</b>, Govt. Approved Recruiting Agency, Licence No. <b className="font-semibold">{company.partner.licence}</b>, BAIRA Member</>;
}
