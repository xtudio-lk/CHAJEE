import { Suspense } from "react";
import Link from "@/lib/AppLink";
import { Catalog } from "@/components/services/Catalog";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { MonthlyTerms } from "@/components/pricing/MonthlyTerms";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCta } from "@/components/home/FinalCta";
import { advantages } from "@/data/business";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Digital Marketing Services & Packages Sri Lanka | CHAJEE",
  description:
    "Facebook, Instagram, WhatsApp and Google ads, social media management, graphic design and branding in Sri Lanka. Clear prices from LKR 1,500.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }]} />}
        title={<>Find the right service for your <span className="text-brand">business.</span></>}
        intro="Fixed-price services you can order today, or monthly management planned with you on a call."
      >
        <dl className="anim-rise mt-10 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line" style={{ ["--d" as string]: "200ms" }}>
          {[
            { k: "Services", v: "16" },
            { k: "Fixed-price from", v: "LKR 1,500" },
            { k: "Monthly from", v: "LKR 35,000" },
          ].map((s) => (
            <div key={s.k} className="bg-ink p-4 sm:p-5">
              <dt className="text-[13px] text-muted sm:text-[14px]">{s.k}</dt>
              <dd className="mt-1 font-display text-[1.15rem] font-bold text-paper sm:text-[1.6rem]">{s.v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-label="Service catalog" className="pb-24">
        <div className="container-x">
          <Suspense
            fallback={
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            }
          >
            <Catalog />
          </Suspense>
        </div>
      </section>

      <section aria-labelledby="monthly-title" className="section-y bg-ink-2" id="monthly" data-no-pill>
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="monthly-title" className="text-h2 lg:col-span-7">Monthly packages, side by side.</h2>
            <p className="text-lead text-muted lg:col-span-5">Starter, Growth and Scale for every objective. <Link href="/pricing/" className="font-semibold text-paper underline decoration-brand underline-offset-4">Full comparison</Link></p>
          </div>
          <div className="mt-10">
            <PricingExplorer />
          </div>
          <div className="mt-6 rounded-[22px] border border-line p-6">
            <MonthlyTerms full />
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section-y">
        <div className="container-x">
          <h2 id="why-title" className="text-h2 max-w-[16ch]" data-reveal>More than marketing. Focused on your growth.</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((a, i) => (
              <li key={a.title} className="bg-ink p-6" data-reveal style={{ ["--d" as string]: `${(i % 4) * 60}ms` }}>
                <span className="font-display text-[1.4rem] font-extrabold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[1.15rem] font-bold">{a.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta title="Need a customized package?" text="Tell us about your business and we'll plan the right mix of services." />
    </>
  );
}
