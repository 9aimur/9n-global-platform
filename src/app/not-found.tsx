import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessagePage } from "@/components/ui/states";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <MessagePage title="We could not find that page" text="The address may be wrong, or the page may have moved.">
      <Button asChild><Link href="/">Go to the home page</Link></Button>
    </MessagePage>
  );
}
