import type { Metadata } from "next";
import Link from "@/lib/AppLink";
import { notFound } from "next/navigation";
import { getService, services, categoryLabel, servicesForGoal } from "@/data/services";
import { monthlyPlans } from "@/data/pricing";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { AccordionItem } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { PricePanel } from "@/components/services/PricePanel";
import { FixedOptions } from "@/components/services/FixedOptions";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { PlanTable } from "@/components/pricing/PlanTable";
import { MonthlyTerms } from "@/components/pricing/MonthlyTerms";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = Array.from(new Set(s.goals.flatMap((g) => servicesForGoal(g))))
    .filter((r) => r.slug !== s.slug)
    .slice(0, 3);
  const priced = s.items?.filter((i) => i.price) ?? [];

  return (
    <>
      <section className="relative overflow-x-clip pb-16 pt-10 sm:pt-14 lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[800px] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,0,0.09),transparent)]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: s.name, path: `/services/${s.slug}/` }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Link href={`/services/?category=${s.category}`} className="inline-flex min-h-9 items-center rounded-full border border-line px-3 text-[13px] font-medium text-muted hover:text-paper">
                {categoryLabel(s.category)}
              </Link>
              <h1 className="anim-rise mt-5 text-[clamp(2.3rem,1.6rem+3vw,4.2rem)] leading-[1] tracking-[-0.045em]">{s.name}</h1>
              <p className="anim-rise text-lead mt-5 max-w-[48ch] text-body" style={{ ["--d" as string]: "80ms" }}>{s.intro}</p>
              <p className="mt-4 text-[15px] text-muted"><span className="font-semibold text-paper">Best for:</span> {s.suitableFor}</p>
              <div className="mt-8"><ServiceVisual visual={s.visual} /></div>
            </div>
            <div className="lg:col-span-5">
              <PricePanel service={s} />
            </div>
          </div>
        </div>
      </section>

      {/* Options / packages */}
      {s.items && (
        <section id="options" aria-labelledby="options-title" className="scroll-mt-24 pb-20" data-no-pill>
          <div className="container-x">
            <h2 id="options-title" className="text-h3 font-bold">Choose an option</h2>
            <p className="mt-2 text-muted">{priced.length} fixed-price options. Order online, pay by bank transfer.</p>
            <div className="mt-6"><FixedOptions items={s.items} serviceSlug={s.slug} /></div>
            {s.notes?.map((n) => (
              <p key={n} className="mt-3 text-[14px] text-muted">{n} <PreviewTag>Awaiting approval</PreviewTag></p>
            ))}
          </div>
        </section>
      )}
      {s.plan && (
        <section id="options" aria-labelledby="plans-title" className="scroll-mt-24 bg-ink-2 py-20" data-no-pill>
          <div className="container-x">
            <h2 id="plans-title" className="text-h2">Starter, Growth or Scale.</h2>
            <p className="text-lead mt-3 text-muted">{monthlyPlans[s.plan].objective}</p>
            <div className="mt-10"><PricingExplorer initial={s.plan} lockPlan showTable={false} /></div>
            <div className="mt-6"><PlanTable plan={s.plan} /></div>
            <div className="mt-6 rounded-[22px] border border-line p-6"><MonthlyTerms full /></div>
          </div>
        </section>
      )}

      {/* Details */}
      <section aria-label="Service details" className="py-20">
        <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <DetailCard title="What you get" items={s.deliverables} tone="yes" />
          <DetailCard title="Not included" items={s.exclusions} tone="no" />
          <DetailCard title="What we need from you" items={s.materials} tone="need" tag={s.materialsProposed ? "Proposed list" : undefined} />
        </div>
        <div className="container-x mt-4">
          <div className="flex flex-wrap items-center gap-3 rounded-[22px] border border-line p-5 text-[15px]">
            <span className="font-semibold text-paper">Delivery timeline</span>
            <span className="text-muted">Confirmed with you before work starts.</span>
            <PreviewTag>Approved timelines pending</PreviewTag>
          </div>
        </div>
      </section>

      {s.faqs.length > 0 && (
        <section aria-labelledby="sfaq-title" className="pb-20">
          <div className="container-x grid gap-8 lg:grid-cols-12">
            <h2 id="sfaq-title" className="text-h3 font-bold lg:col-span-4">Common questions</h2>
            <div className="lg:col-span-8">
              {s.faqs.map((f) => (
                <AccordionItem key={f.q} q={f.q}>{f.a}</AccordionItem>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line py-20">
          <div className="container-x">
            <h2 id="related-title" className="text-h3 font-bold">Often chosen together</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ServiceCard key={r.slug} service={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.summary,
          serviceType: categoryLabel(s.category),
          areaServed: "LK",
          url: new URL(`/services/${s.slug}/`, SITE_URL).toString(),
          provider: { "@type": "Organization", name: "CHAJEE", url: SITE_URL },
          ...(priced.length
            ? { offers: priced.map((i) => ({ "@type": "Offer", name: i.name, price: i.price!.LKR, priceCurrency: "LKR" })) }
            : s.plan
              ? { offers: monthlyPlans[s.plan].tiers.map((t) => ({ "@type": "Offer", name: `${t.name} (monthly)`, price: t.price.LKR, priceCurrency: "LKR" })) }
              : {}),
        }}
      />
    </>
  );
}

function DetailCard({ title, items, tone, tag }: { title: string; items: readonly string[]; tone: "yes" | "no" | "need"; tag?: string }) {
  return (
    <div className="rounded-[22px] border border-line bg-surface p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-display text-[1.15rem] font-bold">{title}</h2>
        {tag && <PreviewTag>{tag}</PreviewTag>}
      </div>
      <ul className="mt-4 space-y-3 text-[15px]">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-body">
            <span aria-hidden className={`mt-[3px] grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${tone === "yes" ? "bg-brand text-ink" : tone === "no" ? "bg-white/10 text-paper" : "border border-brand/50 text-brand"}`}>
              {tone === "yes" ? "✓" : tone === "no" ? "–" : "•"}
            </span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
