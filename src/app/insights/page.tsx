import Link from "@/lib/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { FinalCta } from "@/components/home/FinalCta";
import { articleList, insightCategories, publishedArticles } from "@/data/editorial";
import { buttonClass } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Marketing Insights | CHAJEE",
  description: "Practical marketing strategies, industry insights and ideas to help your business stay ahead.",
  path: "/insights/",
  noindex: publishedArticles.length === 0,
});

function Cover({ label }: { label: string }) {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[20px] border border-dashed border-white/15 bg-[repeating-linear-gradient(135deg,#141414_0_14px,#181818_14px_28px)]">
      <span className="font-display text-[15px] font-bold text-white/40">{label}</span>
    </div>
  );
}

export default function InsightsPage() {
  const [featured, ...rest] = articleList;
  const empty = publishedArticles.length === 0;
  return (
    <>
      <PageHero title={<>Insights for smarter <span className="text-brand">growth.</span></>} intro="Practical marketing strategies, industry insights and ideas to help your business stay ahead." />

      {empty && (
        <section className="pb-16">
          <div className="container-x">
            <div className="rounded-[26px] border border-line bg-surface p-8 text-center sm:p-12">
              <p className="font-display text-[1.6rem] font-bold text-paper">New insights are coming soon.</p>
              <p className="mt-2 text-body">In the meantime, explore our services or book a strategy call.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/services/" className={buttonClass("secondary", "md")}>Explore services</Link>
                <Link href="/book-a-meeting/" className={buttonClass("primary", "md")}>Book a strategy call</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {featured && (
        <section className="pb-24" aria-label="Articles">
          <div className="container-x">
            {empty && <PreviewTag className="mb-6">Layout preview — no articles published. Hidden in the public site.</PreviewTag>}
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="relative flex-1"><span className="sr-only">Search articles</span><input type="search" placeholder="Search articles" className="field" /></label>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {insightCategories.map((c, i) => (
                  <span key={c} className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-[14px] ${i === 0 ? "border-brand bg-brand text-ink" : "border-line text-body"}`}>{c}</span>
                ))}
              </div>
            </div>
            <article className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5"><Cover label="Cover image" /></div>
              <div className="lg:col-span-7">
                <p className="text-[14px] font-semibold text-brand">{featured.category}</p>
                <h2 className="text-h3 mt-2 text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)]"><Link href={`/insights/${featured.slug}/`} className="hover:text-brand">{featured.title}</Link></h2>
                <p className="mt-3 text-body">{featured.excerpt}</p>
                <Link href={`/insights/${featured.slug}/`} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand">Read article →</Link>
              </div>
            </article>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(rest.length ? rest : [featured, featured, featured]).map((a, i) => (
                <article key={i}>
                  <Cover label="Cover image" />
                  <p className="mt-4 text-[13px] font-semibold text-brand">{a.category}</p>
                  <h3 className="mt-1 font-display text-[1.2rem] font-bold"><Link href={`/insights/${a.slug}/`} className="hover:text-brand">{a.title}</Link></h3>
                  <p className="mt-2 text-[15px] text-muted">{a.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  );
}
