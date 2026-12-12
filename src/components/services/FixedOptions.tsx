"use client";

import Link from "@/lib/AppLink";
import type { FixedItem } from "@/data/pricing";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";

export function FixedOptions({ items, serviceSlug }: { items: FixedItem[]; serviceSlug: string }) {
  const { currency } = useCurrency();
  const hasAds = items.some((i) => i.ads);
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[22px] border border-line bg-ink-2">
      {items.map((i) => (
        <li key={i.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
          <div className="min-w-0 flex-1 basis-48">
            <p className="font-semibold text-paper">{i.name}</p>
            {(i.detail || hasAds) && (
              <p className="text-[14px] text-muted">
                {i.detail}
                {i.ads ? `${i.ads} ads · 14 days` : ""}
              </p>
            )}
          </div>
          <p className="min-w-[7.5rem] font-display text-[1.15rem] font-bold text-paper">
            {i.price ? formatPrice(i.price, currency) : "Custom quote"}
          </p>
          {i.price ? (
            <Link href={`/checkout/?item=${i.id}`} className={buttonClass("primary", "sm")} aria-label={`Order ${i.name}`}>
              Order now
            </Link>
          ) : (
            <Link href={`/request-a-quote/?service=${serviceSlug}&item=${i.id}`} className={buttonClass("secondary", "sm")} aria-label={`Request a quote for ${i.name}`}>
              Request a quote
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
