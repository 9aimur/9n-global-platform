"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { refreshSystemCheck } from "@/features/system-check/actions";

export function RefreshButton() {
  const [pending, start] = useTransition();
  return (
    <Button loading={pending} onClick={() => start(async () => {
      try {
        await refreshSystemCheck();
        toast.success("The page was made again.");
      } catch {
        toast.error("The server did not answer. Please try again.");
      }
    })}>Make the page again</Button>
  );
}
