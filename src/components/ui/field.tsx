"use client";

import { CircleAlert } from "lucide-react";
import { useId, type ComponentProps, type ReactElement } from "react";
import { cloneElement } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-field border border-line bg-white px-3.5 text-heading transition-colors placeholder:text-note hover:border-sky disabled:bg-alt disabled:text-note aria-invalid:border-2 aria-invalid:border-accent";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "min-h-12", className)} {...props} />;
}
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={4} className={cn(control, "py-3", className)} {...props} />;
}
export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(control, "min-h-12", className)} {...props} />;
}

type ControlProps = { id?: string; required?: boolean; "aria-invalid"?: boolean; "aria-describedby"?: string };

/** Label, hint and error around one control. Errors use words and an icon, not colour alone. */
export function Field({ label, hint, error, required, children }: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactElement<ControlProps>;
}) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[15px] font-semibold text-heading">
        {label}
        {!required && <span className="font-normal text-note"> (optional)</span>}
      </label>
      {cloneElement(children, {
        id,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": message ? messageId : undefined,
      })}
      {message && (
        <p id={messageId} role={error ? "alert" : undefined} className={cn("flex items-center gap-1.5 text-sm", error ? "font-semibold text-heading" : "text-note")}>
          {error && <CircleAlert className="size-4 shrink-0 text-accent" aria-hidden />}
          {message}
        </p>
      )}
    </div>
  );
}
