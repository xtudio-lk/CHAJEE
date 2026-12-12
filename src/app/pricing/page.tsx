import Link from "@/lib/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlanTable } from "@/components/pricing/PlanTable";
import { MonthlyTerms } from "@/components/pricing/MonthlyTerms";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { CurrencyToggle } from "@/components/layout/CurrencyToggle";
import { FinalCta } from "@/components/home/FinalCta";
import { monthlyOrder, monthlyPlans } from "@/data/pricing";
import { buttonClass, Arrow } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Digital Marketing Packages Sri Lanka | Monthly Ad Management | CHAJEE",
  description:
    "Compare CHAJEE monthly advertising packages for eCommerce, lead generation, WhatsApp and Instagram DM. Starter, Growth and Scale from LKR 35,000 per month.",
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing/" }]} />}
        title={<>Monthly packages, <span className="text-brand">compared.</span></>}
        intro="All prices are monthly service fees. Advertising budgets are separate. An initial strategy meeting and service agreement are required."
      >
        <div className="mt-8 flex items-center gap-3"><span className="text-[15px] text-muted">Show prices in</span><CurrencyToggle /></div>
      </PageHero>

      <section className="pb-16" data-no-pill>
        <div className="container-x"><PricingExplorer showTable={false} /></div>
      </section>

      <section aria-labelledby="matrix-title" className="bg-ink-2 py-20" data-no-pill>
        <div className="container-x">
          <h2 id="matrix-title" className="text-h2">Everything included.</h2>
          <div className="mt-10 grid gap-10">
            {monthlyOrder.map((k) => (
              <div key={k} id={k} className="scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-h3">{monthlyPlans[k].label}</h3>
                  <Link href={`/services/${monthlyPlans[k].serviceSlug}/`} className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">Service details →</Link>
                </div>
                <PlanTable plan={k} />
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-[22px] border border-line p-6"><MonthlyTerms full /></div>
          <div className="mt-6 flex flex-col gap-4 rounded-[22px] bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-[1.3rem] font-bold text-paper">Social media management</p>
              <p className="text-muted">Customized packages. Scope and price agreed with you.</p>
            </div>
            <Link href="/book-a-meeting/?service=social-media-management" className={buttonClass("primary", "md")}>Request a custom plan <Arrow /></Link>
          </div>
        </div>
      </section>
      <FinalCta title="Not sure which package is right?" text="Let's discuss your business goals and find the right strategy for your growth." />
    </>
  );
}
