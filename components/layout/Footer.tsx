import { NAV_LINKS, REFERENCES } from "@/data/content";
import { FadeUp } from "@/components/ui/RevealText";

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-900/[0.08] bg-cream">
      <div className="container-px mx-auto max-w-[1400px] py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <FadeUp>
            <div className="max-w-sm">
              <div className="font-display text-lg font-semibold tracking-tight text-ink-900">
                consensus<span className="text-accent">::</span>explorer
              </div>
              <p className="mt-4 text-[13.5px] leading-[1.7] text-ink-400">
                An educational, comparative reference on blockchain consensus algorithms — how
                networks agree, what it costs them, and which real chains made each trade-off.
              </p>
              <p className="mt-4 text-[11px] text-ink-400/70">
                Figures throughout (TPS, block time, trilemma scores) are simplified,
                order-of-magnitude approximations for teaching purposes — always check a chain&apos;s
                current documentation for production numbers.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
                Navigate
              </div>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[13.5px] text-ink-500 hover:text-ink-900 transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.16}>
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
                References &amp; further reading
              </div>
              <ul className="space-y-2.5">
                {REFERENCES.slice(0, 5).map((r, i) => (
                  <li key={i} className="text-[12.5px] leading-[1.6] text-ink-400">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink-900/[0.08] pt-8 font-mono text-[11px] text-ink-400 sm:flex-row">
          <span>Built as an educational reference · data simplified for teaching purposes</span>
          <a href="#top" className="text-ink-500 hover:text-ink-900 transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
