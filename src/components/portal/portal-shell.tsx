"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, SheetContent } from "@/components/ui/dialog";
import { isCurrent } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { adminNav, candidateNav, type PortalGroup } from "./portal-nav";

function NavLinks({ groups, blue, onNavigate }: { groups: PortalGroup[]; blue: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Portal menu" className="grid gap-0.5">
      {groups.map((group, i) => (
        <div key={group.title ?? i} className="grid gap-0.5">
          {group.title && <p className={cn("mt-4 mb-1 px-3 text-[13px] font-semibold", blue ? "text-white" : "text-note")}>{group.title}</p>}
          {group.links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={onNavigate} aria-current={isCurrent(pathname, href) ? "page" : undefined}
              className={cn("flex min-h-10 items-center gap-3 rounded-field px-3 text-[15px] font-semibold", blue ? "text-light hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-brand" : "text-heading hover:bg-alt aria-[current=page]:bg-brand aria-[current=page]:text-white")}>
              <Icon className="size-5 shrink-0" aria-hidden />{label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

/** Frame shared by both portals: blue menu for staff, white menu for candidates. */
export function PortalShell({ area, children }: { area: "admin" | "candidate"; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const admin = area === "admin";
  const groups = admin ? adminNav : candidateNav;
  return (
    <div className="min-h-dvh bg-alt lg:grid lg:grid-cols-[248px_1fr]">
      <aside className={cn("hidden px-3.5 py-6 lg:block", admin ? "on-blue bg-brand" : "border-r border-line bg-white")}>
        <Logo on={admin ? "blue" : "white"} height={46} className="mx-2.5 mb-6" />
        <NavLinks groups={groups} blue={admin} />
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-line bg-white px-5 py-3 lg:hidden">
          <Logo height={42} />
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button variant="ghost" size="icon" className="text-heading" aria-label="Open menu"><Menu className="size-7!" /></Button></DialogTrigger>
            <SheetContent title="Menu"><NavLinks groups={groups} blue={false} onNavigate={() => setOpen(false)} /></SheetContent>
          </Dialog>
        </header>
        <main id="main" className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
