"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessagePage } from "@/components/ui/states";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <MessagePage title="Something went wrong" text="The page could not be loaded. Please try again. If it keeps happening, call our office.">
      <Button onClick={() => retry()}>Try again</Button>
      <Button asChild variant="outline"><Link href="/">Go to the home page</Link></Button>
    </MessagePage>
  );
}
