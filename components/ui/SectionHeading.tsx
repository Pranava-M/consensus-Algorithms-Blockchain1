import { FadeUp } from "@/components/ui/RevealText";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  tag,
  title,
  lede,
  align = "left",
  className,
}: {
  tag: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center mx-auto", className)}>
      <FadeUp>
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-ink-900/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {tag}
        </span>
      </FadeUp>
      <FadeUp delay={0.08}>
        <h2 className="max-w-3xl font-display text-[clamp(28px,4.2vw,48px)] font-medium leading-[1.08] tracking-tight text-ink-900">
          {title}
        </h2>
      </FadeUp>
      {lede && (
        <FadeUp delay={0.16}>
          <p className={cn("mt-5 max-w-2xl text-[16px] leading-[1.7] text-ink-500", align === "center" && "mx-auto")}>
            {lede}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
