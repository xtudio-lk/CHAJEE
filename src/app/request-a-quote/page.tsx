import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Request a Quote | CHAJEE", description: "Request a custom quotation for social media management, Google Ads, tracking, video, design and more.", path: "/request-a-quote/" });

export default function Page() {
  return (
    <section className="pb-24 pt-10 sm:pt-14">
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ name: "Services", path: "/services/" }, { name: "Request a quote", path: "/request-a-quote/" }]} />
        <h1 className="mt-6 text-[clamp(2.2rem,1.6rem+2.6vw,3.8rem)] tracking-[-0.045em]">Request a quote.</h1>
        <p className="text-lead mt-3 text-muted">Tell us what you need. We&apos;ll reply with a clear scope and price.</p>
        <div className="mt-10">
          <Suspense fallback={null}><QuoteForm /></Suspense>
        </div>
      </div>
    </section>
  );
}
