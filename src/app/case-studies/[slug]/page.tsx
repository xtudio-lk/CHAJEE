import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudyList } from "@/data/editorial";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudyList.length ? caseStudyList.map((c) => ({ slug: c.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyList.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: `${c.client} Case Study | CHAJEE`, description: c.challenge, path: `/case-studies/${c.slug}/`, noindex: c.sample });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudyList.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <article className="pb-20 pt-10 sm:pt-14">
        <div className="container-x">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Case study", path: `/case-studies/${c.slug}/` }]} />
          {c.sample && <PreviewTag className="mt-6">Case study layout preview — real, verified data only at launch</PreviewTag>}
          <p className="mt-6 text-[15px] text-muted">{c.industry} · {c.period}</p>
          <h1 className="mt-2 text-[clamp(2.4rem,1.6rem+3vw,4.4rem)] tracking-[-0.045em]">{c.client}</h1>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-line bg-line lg:grid-cols-4">
            {c.metrics.map((m) => (
              <div key={m.label} className="bg-ink p-6">
                <dt className="text-[14px] text-muted">{m.label}</dt>
                <dd className="mt-2 font-display text-[2rem] font-extrabold text-brand">{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="rounded-[24px] border border-line p-6"><h2 className="font-display text-[1.3rem] font-bold">The challenge</h2><p className="mt-3 text-body">{c.challenge}</p></section>
            <section className="rounded-[24px] border border-line p-6"><h2 className="font-display text-[1.3rem] font-bold">The strategy</h2><p className="mt-3 text-body">{c.strategy}</p></section>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {["Before", "After"].map((l) => (
              <div key={l} className="grid aspect-[16/10] place-items-center rounded-[24px] border border-dashed border-white/15 bg-[repeating-linear-gradient(135deg,#141414_0_14px,#181818_14px_28px)]"><span className="font-display font-bold text-white/40">{l} visual</span></div>
            ))}
          </div>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
