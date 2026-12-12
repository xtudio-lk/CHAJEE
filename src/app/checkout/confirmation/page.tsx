import { Suspense } from "react";
import { OrderConfirmation } from "./OrderConfirmation";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Order Received | CHAJEE", description: "Your CHAJEE order has been received and is pending payment verification.", path: "/checkout/confirmation/", noindex: true });

export default function Page() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <div className="container-x max-w-2xl">
        <Suspense fallback={null}>
          <OrderConfirmation />
        </Suspense>
      </div>
    </section>
  );
}
