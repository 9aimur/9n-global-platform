import Image from "next/image";
import { cn } from "@/lib/utils";

// The official files have wide empty margins. This window hides the margin; the artwork is not altered.
const file = { width: 3200, height: 1200 };
const box = { x: 552, y: 275, width: 2139, height: 650 };

export function Logo({ on = "white", height = 50, className }: { on?: "white" | "blue"; height?: number; className?: string }) {
  const k = height / box.height;
  return (
    <span className={cn("relative block shrink-0 overflow-hidden", className)} style={{ width: Math.round(box.width * k), height }}>
      <Image
        src={on === "white" ? "/brand/9N-Global-Horizontal-on-White.png" : "/brand/9N-Global-Horizontal-on-Blue.png"}
        alt="9N Global Recruitment"
        width={Math.round(file.width * k)}
        height={Math.round(file.height * k)}
        loading="eager"
        className="absolute max-w-none"
        style={{ left: -box.x * k, top: -box.y * k }}
      />
    </span>
  );
}
