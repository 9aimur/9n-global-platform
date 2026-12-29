import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({ icon: Icon = Inbox, title, text, action }: { icon?: LucideIcon; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-2 px-6 py-12 text-center">
      <Icon className="size-8 text-sky" aria-hidden />
      <h3 className="text-lg">{title}</h3>
      <p className="max-w-md">{text}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-field bg-line", className)} />;
}

export function PageLoading() {
  return (
    <div role="status" className="wrap grid gap-4 py-16">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-40" />
    </div>
  );
}

/** Full-page message used for "not found" and errors. */
export function MessagePage({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main id="main" className="wrap grid min-h-[70vh] content-center justify-items-start gap-4 py-16">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="max-w-xl text-lg">{text}</p>
      <div className="mt-2 flex flex-wrap gap-3">{children}</div>
    </main>
  );
}
