import { about, stats } from "@/data/business";
import { isPreview } from "@/config/site";
import { CountUp } from "@/components/ui/CountUp";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { cn } from "@/lib/cn";

export function Stats() {
  const visible = stats.filter((s) => s.verified || isPreview);
  const byId = Object.fromEntries(visible.map((s) => [s.id, s]));

  return (
    <section aria-labelledby="about-title" className="section-y">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="about-title" className="text-h2 lg:col-span-7" data-reveal>
            A growth partner since <span className="text-brand">2022.</span>
          </h2>
          <p className="text-lead text-muted lg:col-span-5" data-reveal>
            Sri Lankan performance marketing and creative agency. We plan, design and run ads for startups, growing businesses and established brands.
          </p>
        </div>

        {visible.length > 0 && (
          <>
            {visible.some((s) => !s.verified) && <PreviewTag className="mt-10">Figures from the brief — verify before publishing</PreviewTag>}
            <div className="mt-6 grid gap-4 md:grid-cols-12 md:grid-rows-[auto_auto] lg:gap-5">
              {byId.brands && (
                <article data-reveal className="on-light flex min-h-[260px] flex-col justify-between rounded-[28px] bg-paper p-7 text-ink md:col-span-7 md:row-span-2 md:min-h-[440px] lg:p-10">
                  <BrandsDots />
                  <div>
                    <p className="font-display text-[clamp(4.5rem,3rem+7vw,9.5rem)] font-extrabold leading-[0.85] tracking-[-0.06em]">
                      <CountUp value={byId.brands.value} suffix={byId.brands.suffix} />
                    </p>
                    <p className="mt-4 text-[1.2rem] font-semibold">{byId.brands.label}</p>
                    <p className="text-[15px] text-ink-soft">{byId.brands.note}</p>
                  </div>
                </article>
              )}
              {byId.spend && (
                <article data-reveal style={{ ["--d" as string]: "80ms" }} className="relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[28px] border border-line bg-card p-7 pt-36 md:col-span-5 lg:p-8 lg:pt-36">
                  <SpendBars />
                  <p className="relative font-display text-[clamp(2.6rem,2rem+2.6vw,4rem)] font-extrabold leading-none tracking-[-0.05em] text-paper">
                    <CountUp value={byId.spend.value} prefix={byId.spend.prefix} suffix={byId.spend.suffix} />
                  </p>
                  <p className="relative mt-3 text-[1.05rem] font-semibold text-paper">{byId.spend.label}</p>
                </article>
              )}
              {byId.roas && (
                <article data-reveal style={{ ["--d" as string]: "160ms" }} className="on-brand flex min-h-[220px] flex-col justify-between rounded-[28px] bg-brand p-7 text-ink md:col-span-5 lg:p-8">
                  <p className="font-display text-[clamp(2.6rem,2rem+2.6vw,4rem)] font-extrabold leading-none tracking-[-0.05em]">
                    <CountUp value={byId.roas.value} suffix={byId.roas.suffix} />
                  </p>
                  <div>
                    <p className="text-[1.05rem] font-semibold">{byId.roas.label}</p>
                    <p className="mt-1 text-[14px] text-ink/75">{byId.roas.note}</p>
                  </div>
                </article>
              )}
            </div>
          </>
        )}

        <details className="group mt-6 rounded-2xl border border-line" data-reveal>
          <summary className="flex min-h-14 items-center justify-between gap-4 px-5 text-[15px] font-semibold text-paper">
            More about CHAJEE
            <span aria-hidden className="text-brand transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="grid gap-4 px-5 pb-6 text-body md:grid-cols-3">
            <h3 className="text-h3 md:col-span-3">{about.heading}</h3>
            {about.paragraphs.map((p) => (
              <p key={p} className="text-[16px] leading-relaxed">{p}</p>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

function BrandsDots() {
  // 100 dots = 100 brands. Purely decorative.
  return (
    <div aria-hidden className="grid w-full max-w-[420px] grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5">
      {Array.from({ length: 100 }).map((_, i) => (
        <span key={i} className={cn("aspect-square rounded-full", i % 23 === 0 ? "bg-brand" : "bg-ink/80")} />
      ))}
    </div>
  );
}

function SpendBars() {
  const h = [22, 30, 26, 38, 34, 46, 52, 48, 60, 66, 72, 84];
  return (
    <div aria-hidden className="absolute inset-x-7 top-7 flex h-20 items-end gap-1.5 lg:inset-x-8">
      {h.map((v, i) => (
        <span key={i} className={cn("flex-1 rounded-t-[4px]", i === h.length - 1 ? "bg-brand" : "bg-white/10")} style={{ height: `${v}%` }} />
      ))}
    </div>
  );
}
