import { Suspense } from "react";
import { CheckoutForm } from "@/components/forms/CheckoutForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Complete Your Order | CHAJEE", description: "Review your selected CHAJEE service and provide the information we need to get started.", path: "/checkout/", noindex: true });

export default function CheckoutPage() {
  return (
    <section className="pb-24 pt-10 sm:pt-14">
      <div className="container-x">
        <Breadcrumbs items={[{ name: "Services", path: "/services/" }, { name: "Checkout", path: "/checkout/" }]} />
        <h1 className="mt-6 text-[clamp(2.2rem,1.6rem+2.6vw,3.8rem)] tracking-[-0.045em]">Complete your order.</h1>
        <p className="text-lead mt-3 max-w-[52ch] text-muted">Review your selected service and provide the information we need to get started.</p>
        <div className="mt-10">
          <Suspense fallback={<p className="text-muted">Loading checkout…</p>}>
            <CheckoutForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
