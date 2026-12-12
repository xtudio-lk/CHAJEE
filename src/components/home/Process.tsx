import { fullProcess, ninetyDays, roasTargetNote, stages } from "@/data/content";
import { ButtonLink, Arrow } from "@/components/ui/Button";

const stageArt = [
  // Understand: magnifier over a business profile
  <svg key="u" viewBox="0 0 120 80" className="h-20 w-auto" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="8" y="10" width="64" height="56" rx="8" className="text-white/25" />
    <path d="M18 26h30M18 36h40M18 46h22" className="text-white/25" />
    <circle cx="80" cy="44" r="18" className="text-brand" />
    <path d="m93 57 14 14" className="text-brand" strokeWidth="3" strokeLinecap="round" />
  </svg>,
  // Create: ad artwork being composed
  <svg key="c" viewBox="0 0 120 80" className="h-20 w-auto" fill="none" strokeWidth="2" aria-hidden>
    <rect x="10" y="8" width="44" height="60" rx="8" stroke="rgba(255,255,255,.25)" />
    <rect x="18" y="16" width="28" height="22" rx="4" fill="#FFD600" />
    <path d="M18 46h28M18 54h18" stroke="rgba(255,255,255,.25)" />
    <rect x="64" y="20" width="44" height="48" rx="8" stroke="#FFD600" />
    <path d="m78 44 8 8 14-16" stroke="#FFD600" strokeWidth="3" strokeLinecap="round" />
  </svg>,
  // Improve: chart with test variants
  <svg key="i" viewBox="0 0 120 80" className="h-20 w-auto" fill="none" strokeWidth="2" aria-hidden>
    <path d="M8 70h104" stroke="rgba(255,255,255,.25)" />
    <rect x="16" y="44" width="14" height="26" rx="3" fill="rgba(255,255,255,.18)" />
    <rect x="38" y="34" width="14" height="36" rx="3" fill="rgba(255,255,255,.18)" />
    <rect x="60" y="22" width="14" height="48" rx="3" fill="#FFD600" />
    <rect x="82" y="38" width="14" height="32" rx="3" fill="rgba(255,255,255,.18)" />
    <circle cx="67" cy="12" r="5" fill="#FFD600" />
  </svg>,
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="section-y bg-ink-2">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="process-title" className="text-h2 lg:col-span-7" data-reveal>How we help you grow.</h2>
          <p className="text-lead text-muted lg:col-span-5" data-reveal>Three simple stages. You always know what happens next.</p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line */}
          <svg aria-hidden className="absolute left-0 top-[52px] hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="8" x2="92" y1="1" y2="1" stroke="#FFD600" strokeOpacity=".5" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="6 6" style={{ animation: "flow 1.2s linear infinite" }} />
          </svg>
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-brand/60 via-brand/30 to-transparent md:hidden" />
          {stages.map((s, i) => (
            <li key={s.n} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }} className="relative pl-16 md:pl-0">
              <span className="absolute left-0 top-0 grid size-14 place-items-center rounded-2xl border border-brand/40 bg-ink font-display text-[1.1rem] font-extrabold text-brand md:relative md:mb-0">
                {s.n}
              </span>
              <div className="md:mt-8">
                <div className="text-paper">{stageArt[i]}</div>
                <h3 className="text-h3 mt-4">{s.title}</h3>
                <p className="mt-2 max-w-[30ch] text-body">{s.text}</p>
                <p className="mt-3 text-[14px] font-medium text-brand">{s.tag}</p>
              </div>
            </li>
          ))}
        </ol>

        <details className="group mt-16 overflow-hidden rounded-[26px] border border-line bg-ink" data-reveal>
          <summary className="flex min-h-[72px] items-center justify-between gap-4 px-6 sm:px-8">
            <span className="font-display text-[1.2rem] font-bold text-paper sm:text-[1.4rem]">Explore our 90-day approach</span>
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand text-[1.3rem] font-bold text-ink transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="border-t border-line px-6 pb-8 pt-8 sm:px-8">
            <ol className="grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-4">
              {ninetyDays.map((m, i) => (
                <li key={m.label} className="bg-ink-2 p-5">
                  <div className="flex items-center gap-2">
                    {[0, 1, 2, 3].map((d) => (
                      <span key={d} className={`h-1.5 flex-1 rounded-full ${d <= i ? "bg-brand" : "bg-white/10"}`} />
                    ))}
                  </div>
                  <p className="mt-4 text-[14px] font-semibold text-brand">{m.label}</p>
                  <h3 className="mt-1 font-display text-[1.15rem] font-bold">{m.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{m.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-4 lg:grid-cols-12">
              <div className="on-brand rounded-2xl bg-brand p-6 text-ink lg:col-span-5">
                <p className="font-display text-[3rem] font-extrabold leading-none tracking-[-0.05em]">10X</p>
                <p className="mt-2 font-semibold">Target ROAS for eligible eCommerce businesses</p>
                <p className="mt-3 text-[15px] text-ink/80">{roasTargetNote}</p>
              </div>
              <div className="rounded-2xl border border-line p-6 lg:col-span-7">
                <h3 className="font-display text-[1.15rem] font-bold">Our full process</h3>
                <ol className="mt-4 space-y-3">
                  {fullProcess.map((p, i) => (
                    <li key={p.title} className="flex gap-4">
                      <span className="font-display font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="font-semibold text-paper">{p.title}.</span> <span className="text-body">{p.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-6">
              <ButtonLink href="/book-a-meeting/?service=ecommerce-sales-ads">Book a strategy call <Arrow /></ButtonLink>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
