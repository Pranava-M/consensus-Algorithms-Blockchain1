import Marquee from "@/components/ui/Marquee";
import { MATRIX_CHAINS } from "@/data/algorithms";
import { FadeUp } from "@/components/ui/RevealText";
import SectionBackground from "@/components/ui/SectionBackground";

export default function TrustedBy() {
  const row1 = MATRIX_CHAINS.slice(0, 10);
  const row2 = MATRIX_CHAINS.slice(10);

  return (
    <section className="relative border-y border-ink-900/[0.08] py-14">
      <SectionBackground variant="chain-flow" />
      <div className="container-px mx-auto max-w-[1400px]">
        <FadeUp>
          <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
            Live today, across every consensus family
          </p>
        </FadeUp>
      </div>

      <div className="space-y-4">
        <Marquee speed="38s">
          {row1.map((c) => (
            <span
              key={c.name}
              className="flex items-center gap-2 rounded-full border border-ink-900/[0.08] bg-ink-900/[0.03] px-5 py-2.5 font-display text-sm text-ink-500"
            >
              {c.name}
              <span className="font-mono text-[10px] uppercase text-ink-400">{c.algo}</span>
            </span>
          ))}
        </Marquee>
        <Marquee speed="42s" reverse>
          {row2.map((c) => (
            <span
              key={c.name}
              className="flex items-center gap-2 rounded-full border border-ink-900/[0.08] bg-ink-900/[0.03] px-5 py-2.5 font-display text-sm text-ink-500"
            >
              {c.name}
              <span className="font-mono text-[10px] uppercase text-ink-400">{c.algo}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
