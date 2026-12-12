import { founder } from "@/data/business";
import { isPreview } from "@/config/site";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { cn } from "@/lib/cn";

export function Founder() {
  const showPortraitSlot = founder.portrait || isPreview;
  return (
    <section aria-labelledby="founder-title" className="on-light section-y bg-paper text-ink">
      <div className={cn("container-x grid gap-10 lg:gap-16", showPortraitSlot && "lg:grid-cols-12")}>
        {showPortraitSlot && (
          <div className="lg:col-span-4" data-reveal>
            {founder.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={founder.portrait.src} alt={founder.portrait.alt} className="aspect-[3/4] w-full rounded-[26px] object-cover" />
            ) : (
              <div className="relative grid aspect-[3/4] w-full max-w-[260px] lg:max-w-[420px] place-items-center rounded-[26px] border-2 border-dashed border-ink/20 bg-paper-2">
                <div className="text-center">
                  <span className="mx-auto grid size-24 place-items-center rounded-full bg-ink font-display text-[2rem] font-extrabold text-brand">CJ</span>
                  <p className="mt-4 px-6 text-[15px] text-ink-soft">Approved founder portrait · 3:4</p>
                </div>
                <PreviewTag tone="light" className="absolute left-4 top-4">Portrait placeholder</PreviewTag>
              </div>
            )}
          </div>
        )}
        <div className={cn(showPortraitSlot && "lg:col-span-8")}>
          <h2 id="founder-title" className="text-h2 max-w-[16ch] !text-ink" data-reveal>Meet the person behind CHAJEE.</h2>
          <blockquote className="mt-8 border-l-4 border-brand pl-6" data-reveal>
            <p className="font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.8rem)] font-semibold leading-snug tracking-[-0.02em] text-ink">“{founder.excerpt}”</p>
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" data-reveal>
            <div>
              <p className="font-display text-[1.2rem] font-bold">{founder.name}</p>
              <p className="text-ink-soft">{founder.role}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {founder.credentials.map((c) => (
                <li key={c} className="rounded-full border border-ink/15 px-3 py-1.5 text-[14px] text-ink">{c}</li>
              ))}
            </ul>
          </div>

          <details className="group mt-8 rounded-2xl border border-ink/10" data-reveal>
            <summary className="flex min-h-14 items-center justify-between gap-4 px-5 font-semibold">
              Read the full message
              <span aria-hidden className="grid size-8 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-4 px-5 pb-6 text-[1.0625rem] leading-relaxed text-ink-soft">
              <h3 className="font-display text-[1.3rem] font-bold !text-ink">{founder.statementHeading}</h3>
              {founder.statement.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="text-ink">
                <strong>{founder.name}</strong>
                <br />
                {founder.role} - CHAJEE
                <br />
                {founder.credentials.join(" | ")}
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl bg-paper-2 p-5">
                  <h3 className="font-display text-[1.05rem] font-bold !text-ink">Our vision</h3>
                  <p className="mt-2 text-[15px]">{founder.vision}</p>
                </div>
                <div className="rounded-xl bg-paper-2 p-5">
                  <h3 className="font-display text-[1.05rem] font-bold !text-ink">Our mission</h3>
                  <p className="mt-2 text-[15px]">{founder.mission}</p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
