import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export default function Marquee({
  children,
  className,
  reverse = false,
  speed = "32s",
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  speed?: string;
}) {
  return (
    <div className={cn("relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,white_10%,white_90%,transparent)]", className)}>
      <div
        className="flex shrink-0 animate-marquee items-center gap-10 py-2"
        style={{ animationDuration: speed, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {children}
      </div>
      <div
        className="flex shrink-0 animate-marquee items-center gap-10 py-2"
        style={{ animationDuration: speed, animationDirection: reverse ? "reverse" : "normal" }}
        aria-hidden
      >
        {children}
      </div>
    </div>
  );
}
