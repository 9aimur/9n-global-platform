import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";
import { isLive } from "@/lib/env";

export default function HomePage() {
  return (
    <section className="on-blue bg-brand text-light">
      <div className="wrap grid items-center gap-8 py-12 md:grid-cols-[1.15fr_.85fr] md:py-20">
        <div className="order-2 md:order-1">
          <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.04] text-white">Reliable manpower for employers worldwide</h1>
          <p className="mt-6 mb-8 max-w-xl text-lg">We sign agreements directly with overseas companies, select suitable workers for every agreed profession, and manage their deployment from Bangladesh.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="main"><a href={company.phoneHref}>Call our office</a></Button>
            {!isLive && <Button asChild variant="onBlue"><Link href="/style-guide">See the building blocks</Link></Button>}
          </div>
        </div>
        <Image src="/brand/9n-logo-3d.png" alt="" width={430} height={430} preload className="order-1 w-56 md:order-2 md:w-full md:max-w-[430px] md:justify-self-center" />
      </div>
    </section>
  );
}
