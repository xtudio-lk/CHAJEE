"use client";

import Link from "@/lib/AppLink";
import { categoryLabel, type Service } from "@/data/services";
import { useCurrency } from "@/lib/currency";
import { priceSummary, priceText, serviceAction } from "@/lib/servicePricing";
import { Glyph } from "@/components/visuals/Glyph";
import { buttonClass } from "@/components/ui/Button";

export function ServiceCard({ service }: { service: Service }) {
  const { currency } = useCurrency();
  const pt = priceText(priceSummary(service), currency);
  const action = serviceAction(service);
  return (
    <article className="group relative flex flex-col rounded-[24px] border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/20">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-white/[0.05] text-brand transition-colors group-hover:bg-brand group-hover:text-ink">
          <Glyph name={service.visual} />
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[12px] font-medium text-muted">{categoryLabel(service.category)}</span>
      </div>
      <h3 className="mt-5 font-display text-[1.3rem] font-bold leading-tight">
        <Link href={`/services/${service.slug}/`} className="after:absolute after:inset-0 after:content-['']">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] text-body">{service.summary}</p>
      <p className="mt-3 text-[14px] text-muted"><span className="text-body">Best for:</span> {service.suitableFor}</p>

      <div className="mt-auto pt-6">
        <div className="flex items-baseline gap-1.5 border-t border-line pt-4">
          {pt.lead && <span className="text-[13px] text-muted">{pt.lead}</span>}
          <span className="font-display text-[1.3rem] font-bold text-paper">{pt.value}</span>
          {pt.unit && <span className="text-[13px] text-muted">{pt.unit}</span>}
        </div>
        <div className="relative z-[1] mt-4 grid grid-cols-2 gap-2">
          <Link href={`/services/${service.slug}/`} className={buttonClass("secondary", "sm")}>Details</Link>
          <Link href={action.href} className={buttonClass("primary", "sm", "px-3")}>{action.label === "Book a strategy call" ? "Book a call" : action.label}</Link>
        </div>
      </div>
    </article>
  );
}
