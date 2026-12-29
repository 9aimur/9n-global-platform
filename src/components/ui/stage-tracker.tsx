import { Check } from "lucide-react";
import { pipeline, statusLabels } from "@/lib/application-status";
import { cn } from "@/lib/utils";

/** Shows a candidate how far an application has come. */
export function StageTracker({ current }: { current: (typeof pipeline)[number] }) {
  const at = pipeline.indexOf(current);
  return (
    <ol className="grid gap-0 lg:grid-cols-8">
      {pipeline.map((stage, i) => {
        const done = i < at || current === "deployed";
        const now = i === at && !done;
        return (
          <li
            key={stage}
            aria-current={i === at ? "step" : undefined}
            className={cn(
              "relative flex items-center gap-3 pb-3 text-sm lg:block lg:pb-0 lg:text-center",
              i > 0 && "before:absolute before:-top-3 before:left-3 before:h-6 before:w-[3px] lg:before:top-[13px] lg:before:right-1/2 lg:before:left-auto lg:before:h-[3px] lg:before:w-full",
              i > 0 && (i <= at ? "before:bg-brand" : "before:bg-line"),
              i <= at ? "font-semibold text-heading" : "text-note",
            )}
          >
            <span className={cn("relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-[3px] bg-white lg:mx-auto lg:mb-2", done ? "border-brand bg-brand text-white" : now ? "border-accent" : "border-line")}>
              {done && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
            </span>
            {statusLabels[stage]}
            {done && <span className="sr-only">, done</span>}
          </li>
        );
      })}
    </ol>
  );
}
