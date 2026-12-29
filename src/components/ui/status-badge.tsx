import { Ban, Check, CircleDashed, CircleX } from "lucide-react";
import { statusLabels, type ApplicationStatus } from "@/lib/application-status";
import { cn } from "@/lib/utils";

const tone: Record<ApplicationStatus, string> = {
  new: "border-line bg-alt text-heading",
  under_review: "border-line bg-alt text-heading",
  shortlisted: "border-sky bg-white text-brand",
  interview_scheduled: "border-sky bg-white text-brand",
  selected: "border-brand bg-brand text-white",
  medical_processing: "border-brand bg-brand text-white",
  visa_processing: "border-brand bg-brand text-white",
  deployed: "border-brand bg-brand text-white",
  rejected: "border-accent bg-white text-heading",
  cancelled: "border-line bg-white text-body",
};
const icons = { new: CircleDashed, deployed: Check, rejected: CircleX, cancelled: Ban } as const;

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const Icon = status in icons ? icons[status as keyof typeof icons] : null;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[13px] font-semibold whitespace-nowrap", tone[status])}>
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {statusLabels[status]}
    </span>
  );
}
