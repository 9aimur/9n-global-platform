"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, SheetContent } from "@/components/ui/dialog";
import { isCurrent, siteNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white">
      <div className="wrap flex h-[72px] items-center gap-8 lg:h-[88px]">
        <Link href="/" aria-label="9N Global Recruitment, home"><Logo height={52} /></Link>
        <nav aria-label="Main menu" className="ml-auto hidden gap-7 lg:flex">
          {siteNav.map((item) => {
            const current = isCurrent(pathname, item.href);
            return <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined} className={cn("border-b-2 py-1 text-[15px] font-semibold hover:text-brand", current ? "border-accent text-brand" : "border-transparent text-heading")}>{item.label}</Link>;
          })}
        </nav>
        <Button asChild size="sm" className="hidden lg:inline-flex"><Link href="/candidate/login">Candidate login</Link></Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button variant="ghost" size="icon" className="ml-auto text-heading lg:hidden" aria-label="Open menu"><Menu className="size-7!" /></Button></DialogTrigger>
          <SheetContent title="Menu">
            <nav aria-label="Phone menu" className="grid gap-1">
              {[...siteNav, { href: "/candidate/login", label: "Candidate login" }].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isCurrent(pathname, item.href) ? "page" : undefined} className="rounded-field px-3 py-3 font-semibold text-heading hover:bg-alt aria-[current=page]:text-brand">{item.label}</Link>
              ))}
            </nav>
          </SheetContent>
        </Dialog>
      </div>
    </header>
  );
}
