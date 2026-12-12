"use client";

import Link from "@/lib/AppLink";
import type { Service } from "@/data/services";
import { useCurrency } from "@/lib/currency";
import { priceSummary, priceText, serviceAction } from "@/lib/servicePricing";
import { CurrencyToggle } from "@/components/layout/CurrencyToggle";
import { buttonClass, Arrow } from "@/components/ui/Button";

export function PricePanel({ service }: { service: Service }) {
  const { currency } = useCurrency();
  const ps = priceSummary(service);
  const pt = priceText(ps, currency);
  const action = serviceAction(service);
  return (
    <aside className="rounded-[26px] border border-line bg-surface p-6 lg:sticky lg:top-28">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[14px] font-semibold text-muted">
          {ps.kind === "monthly" ? "Monthly service fee" : ps.kind === "fixed" ? "Fixed price" : "Pricing"}
        </p>
        {(ps.kind === "monthly" || ps.kind === "fixed") && <CurrencyToggle />}
      </div>
      <p className="mt-4 flex flex-wrap items-baseline gap-1.5">
        {pt.lead && <span className="text-[15px] text-muted">{pt.lead}</span>}
        <span className="font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.04em] text-paper">{pt.value}</span>
        {pt.unit && <span className="text-[15px] text-muted">{pt.unit}</span>}
      </p>
      <p className="mt-3 text-[14px] text-muted">
        {ps.kind === "monthly" && "Advertising budget separate. Initial consultation and service agreement required."}
        {ps.kind === "fixed" && (service.category.includes("ads") ? "Advertising budget separate. Pay by bank transfer." : "Pay by bank transfer. Receipt verified manually.")}
        {ps.kind === "custom" && "Scope and price agreed after a short consultation."}
        {ps.kind === "pending" && "Current rates are being confirmed. Request a quote and we'll get back to you."}
      </p>
      <Link href={action.href} className={buttonClass("primary", "lg", "mt-6 w-full")}>
        {action.label === "View options" ? "Choose an option" : action.label} <Arrow />
      </Link>
      {ps.kind !== "monthly" && (
        <Link href={`/book-a-meeting/?service=${service.slug}`} className={buttonClass("secondary", "md", "mt-3 w-full")}>
          Talk to us first
        </Link>
      )}
    </aside>
  );
}
