import Link from "@/lib/AppLink";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { MonthlyTerms } from "@/components/pricing/MonthlyTerms";
import { buttonClass, Arrow } from "@/components/ui/Button";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y scroll-mt-20" data-no-pill>
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-title" className="text-h2 lg:col-span-7" data-reveal>Find a plan that fits your business.</h2>
          <p className="text-lead text-muted lg:col-span-5" data-reveal>Choose your goal and compare what’s included. All prices are monthly service fees.</p>
        </div>

        <div className="mt-12" data-reveal>
          <PricingExplorer />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="rounded-[26px] border border-line p-6 sm:p-8 lg:col-span-8" data-reveal>
            <MonthlyTerms full />
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-[26px] bg-card p-6 sm:p-8 lg:col-span-4" data-reveal>
            <div>
              <p className="text-[14px] font-semibold text-brand">Social media management</p>
              <p className="mt-2 font-display text-[1.5rem] font-bold leading-tight text-paper">Customized packages.</p>
              <p className="mt-2 text-[15px] text-muted">Strategy, content, publishing and reporting. Priced to your scope.</p>
            </div>
            <Link href="/book-a-meeting/?service=social-media-management" className={buttonClass("secondary", "md")}>
              Request a custom plan <Arrow />
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-[15px] text-muted">
          Need a one-time setup instead? <Link href="/services/?category=one-time-ads" className="font-semibold text-paper underline decoration-brand underline-offset-4 hover:text-brand">See fixed-price ads from LKR 1,500</Link>
        </p>
      </div>
    </section>
  );
}
