import type { Metadata } from "next";
import Link from "@/lib/AppLink";
import { notFound } from "next/navigation";
import { articleList } from "@/data/editorial";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { JsonLd } from "@/components/ui/JsonLd";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return articleList.length ? articleList.map((a) => ({ slug: a.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleList.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta({ title: a.seo?.title ?? `${a.title} | CHAJEE`, description: a.seo?.description ?? a.excerpt, path: `/insights/${a.slug}/`, noindex: a.sample });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleList.find((x) => x.slug === slug);
  if (!a) notFound();
  const date = new Date(a.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <article className="pb-20 pt-10 sm:pt-14">
        <div className="container-x max-w-3xl">
          <Breadcrumbs items={[{ name: "Insights", path: "/insights/" }, { name: a.title, path: `/insights/${a.slug}/` }]} />
          {a.sample && <PreviewTag className="mt-6">Article layout preview — not real content</PreviewTag>}
          <header className="mt-6 text-center">
            <p className="text-[14px] font-semibold text-brand">{a.category}</p>
            <h1 className="mt-3 text-[clamp(2rem,1.5rem+2.2vw,3.4rem)] tracking-[-0.04em]">{a.title}</h1>
            <p className="mt-4 text-[15px] text-muted">{a.author} · <time dateTime={a.date}>{date}</time> · {a.readMinutes} min read</p>
          </header>
        </div>
        <div className="container-x mt-10 max-w-5xl">
          <div className="grid aspect-[21/9] place-items-center rounded-[26px] border border-dashed border-white/15 bg-[repeating-linear-gradient(135deg,#141414_0_14px,#181818_14px_28px)]"><span className="font-display font-bold text-white/40">Cover image</span></div>
        </div>
        <div className="container-x mt-12 max-w-[68ch] space-y-6 text-[1.1rem] leading-[1.75] text-body">
          {a.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2 className="mb-3 mt-4 font-display text-[1.6rem] font-bold">{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
          <p className="pt-6"><Link href="/insights/" className="font-semibold text-brand">← All insights</Link></p>
        </div>
      </article>
      <FinalCta />
      {!a.sample && <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.date, author: { "@type": "Organization", name: a.author } }} />}
    </>
  );
}
