"use client";

import { X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

const overlay = "fixed inset-0 z-50 bg-heading/60";

export function DialogContent({ title, description, children, className }: { title: string; description?: string; children?: ReactNode; className?: string }) {
  return (
    <D.Portal>
      <D.Overlay className={overlay} />
      <D.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn("fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-32px)] max-w-lg -translate-1/2 overflow-y-auto rounded-card bg-white p-6", className)}
      >
        <D.Title className="pr-10 text-xl">{title}</D.Title>
        {description && <D.Description className="mt-2">{description}</D.Description>}
        {children}
        <D.Close asChild>
          <Button variant="ghost" size="icon" className="absolute top-3 right-3" aria-label="Close"><X /></Button>
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

/** Side menu for phones. */
export function SheetContent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className={overlay} />
      <D.Content aria-describedby={undefined} className="fixed inset-y-0 right-0 z-50 w-[min(320px,88vw)] overflow-y-auto bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <D.Title className="text-lg">{title}</D.Title>
          <D.Close asChild><Button variant="ghost" size="icon" aria-label="Close menu"><X /></Button></D.Close>
        </div>
        {children}
      </D.Content>
    </D.Portal>
  );
}

/** Asks before an important action. Stays open and shows the problem if the action fails. */
export function ConfirmDialog({ trigger, title, description, confirmLabel, onConfirm }: {
  trigger: ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => Promise<void> | void;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function confirm() {
    setBusy(true);
    setFailed(false);
    try {
      await onConfirm();
      setOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!busy) { setOpen(next); setFailed(false); } }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent title={title} description={description}>
        {failed && <p role="alert" className="mt-4 rounded-field border-2 border-accent p-3 font-semibold text-heading">This did not work. Nothing was changed. Please try again.</p>}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <DialogClose asChild><Button variant="outline" disabled={busy}>Go back</Button></DialogClose>
          <Button onClick={confirm} loading={busy}>{confirmLabel}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
