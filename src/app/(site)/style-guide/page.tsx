import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StageTracker } from "@/components/ui/stage-tracker";
import { StatusBadge } from "@/components/ui/status-badge";
import { statuses } from "@/lib/application-status";
import { Demos } from "./demos";

const colours = [
  ["9N Blue", "bg-brand"], ["9N Orange", "bg-accent"], ["Sky Blue", "bg-sky"], ["Light Blue", "bg-light"],
  ["Light grey", "bg-alt"], ["Border", "bg-line"], ["Headings", "bg-heading"], ["Body text", "bg-body"], ["Small notes", "bg-note"],
] as const;

export default function StyleGuidePage() {
  return (
    <div className="wrap grid gap-14 py-14">
      <div>
        <h1 className="text-4xl sm:text-5xl">Building blocks</h1>
        <p className="mt-4 max-w-2xl text-lg">Every page and both portals are built from these parts. All rows and names here are samples.</p>
        <Button asChild variant="outline" className="mt-6"><Link href="/style-guide/system-check">Open the system check</Link></Button>
      </div>
      <section><h2 className="mb-5 text-2xl">Colours</h2>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">{colours.map(([name, bg]) => <li key={name} className="text-sm"><span className={`mb-2 block h-16 rounded-field border border-line ${bg}`} />{name}</li>)}</ul>
      </section>
      <section><h2 className="mb-5 text-2xl">Application stages</h2>
        <Card><StageTracker current="interview_scheduled" /></Card>
        <div className="mt-5 flex flex-wrap gap-2">{statuses.map((s) => <StatusBadge key={s} status={s} />)}</div>
      </section>
      <Demos />
    </div>
  );
}
