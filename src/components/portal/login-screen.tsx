import { LockKeyhole } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Frame for the sign-in pages. The working form is added with Supabase in Phase 03. */
export function LoginScreen({ title, text }: { title: string; text: string }) {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-alt px-4 py-10">
      <Card className="w-full max-w-md p-7 sm:p-9">
        <Link href="/" aria-label="9N Global Recruitment, home"><Logo height={58} /></Link>
        <h1 className="mt-8 text-3xl">{title}</h1>
        <p className="mt-2">{text}</p>
        <p className="mt-6 flex gap-3 rounded-field border border-line bg-alt p-4 text-[15px] text-heading"><LockKeyhole className="size-5 shrink-0 text-sky" aria-hidden />Sign-in is not open yet. It will work after the database is connected.</p>
        <Button asChild variant="outline" className="mt-6 w-full"><Link href="/">Back to the website</Link></Button>
      </Card>
    </main>
  );
}
