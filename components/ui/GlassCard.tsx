import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export default function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass group rounded-3xl shadow-glass-inset transition-all duration-500 hover:border-ink-900/20",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
