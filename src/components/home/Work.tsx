import Link from "@/lib/AppLink";
import { caseStudyList, portfolioList } from "@/data/editorial";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { cn } from "@/lib/cn";

/** CMS-ready. Hidden entirely when no approved work or case studies exist. */
export function Work() {
  if (!portfolioList.length && !caseStudyList.length) return null;
  const sample = portfolioList.some((p) => !p.published) || caseStudyList.some((c) => c.sample);

  return (
    <section aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="work-title" className="text-h2" data-reveal>See our work.</h2>
          {sample && <PreviewTag>Layout only — hidden until approved work is supplied</PreviewTag>}
        </div>
      </div>

      {portfolioList.length > 0 && (
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-[max(48px,calc((100vw_-_1280px)/2_+_48px))]" tabIndex={0} aria-label="Portfolio gallery">
          {portfolioList.map((p, i) => (
            <figure
              key={p.id}
              className={cn(
                "relative shrink-0 snap-start overflow-hidden rounded-[24px] border border-dashed border-white/15 bg-[repeating-linear-gradient(135deg,#141414_0_14px,#181818_14px_28px)]",
                p.shape === "tall" ? "aspect-[3/4] w-[68vw] max-w-[320px]" : p.shape === "wide" ? "aspect-[4/3] w-[84vw] max-w-[520px]" : "aspect-square w-[72vw] max-w-[380px]",
              )}
            >
              <div className="absolute inset-0 grid place-items-center text-center">
                <span className="font-display text-[1.1rem] font-bold text-white/40">{p.kind}</span>
              </div>
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-[13px] text-muted">
                {String(i + 1).padStart(2, "0")} · {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {caseStudyList.length > 0 && (
        <div className="container-x mt-6">
          {caseStudyList.map((c) => (
            <article key={c.slug} className="grid gap-6 rounded-[26px] border border-dashed border-white/15 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[14px] text-muted">{c.industry} · {c.period}</p>
                <h3 className="text-h3 mt-2">{c.client}</h3>
                <p className="mt-3 text-body">{c.challenge}</p>
                <Link href={`/case-studies/${c.slug}/`} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand hover:underline">Read case study →</Link>
              </div>
              <dl className="grid grid-cols-2 gap-3 lg:col-span-7">
                {c.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl bg-white/[0.03] p-4">
                    <dt className="text-[14px] text-muted">{m.label}</dt>
                    <dd className="mt-1 font-display text-[1.6rem] font-bold text-paper">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
