"use client";

import { dailyFootnote, monthlyPlans, type MonthlyKey, type Tier } from "@/data/pricing";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

type Row = { label: string; get: (t: Tier) => string | number | undefined };
const rows: Row[] = [
  { label: "New ad setups", get: (t) => t.ads },
  { label: "Artwork", get: (t) => t.artworks },
  { label: "Audience research", get: (t) => t.audienceResearch },
  { label: "Competitor research", get: (t) => t.competitorResearch },
  { label: "Creative A/B testing", get: (t) => t.abTesting },
  { label: "Optimization", get: (t) => t.optimization },
  { label: "Reports", get: (t) => t.reports },
  { label: "Strategy meetings", get: (t) => t.meetings },
];

/** Full Starter / Growth / Scale comparison for one objective (PDF pp.18–19). */
export function PlanTable({ plan, tone = "dark" }: { plan: MonthlyKey; tone?: "dark" | "light" }) {
  const { currency } = useCurrency();
  const p = monthlyPlans[plan];
  const visibleRows = rows.filter((r) => p.tiers.some((t) => r.get(t) !== undefined));
  const light = tone === "light";
  return (
    <div className={cn("overflow-x-auto rounded-2xl border", light ? "border-ink/10 bg-paper" : "border-line bg-ink-2")}>
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <caption className="sr-only">{p.label} monthly packages compared</caption>
        <thead>
          <tr className={cn("border-b", light ? "border-ink/10" : "border-line")}>
            <th scope="col" className={cn("px-4 py-4 font-medium sm:px-5", light ? "text-ink-soft" : "text-muted")}>{p.label}</th>
            {p.tiers.map((t) => (
              <th key={t.name} scope="col" className={cn("px-4 py-4 font-display text-[1.05rem] font-bold sm:px-5", light ? "text-ink" : "text-paper")}>{t.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className={cn("border-b", light ? "border-ink/10" : "border-line")}>
            <th scope="row" className={cn("px-4 py-3.5 font-medium sm:px-5", light ? "text-ink-soft" : "text-muted")}>Monthly fee</th>
            {p.tiers.map((t) => (
              <td key={t.name} className={cn("px-4 py-3.5 font-semibold sm:px-5", light ? "text-ink" : "text-brand")}>{formatPrice(t.price, currency)}</td>
            ))}
          </tr>
          {visibleRows.map((r) => (
            <tr key={r.label} className={cn("border-b last:border-0", light ? "border-ink/10" : "border-line")}>
              <th scope="row" className={cn("px-4 py-3.5 font-medium sm:px-5", light ? "text-ink-soft" : "text-muted")}>{r.label}</th>
              {p.tiers.map((t) => (
                <td key={t.name} className={cn("px-4 py-3.5 sm:px-5", light ? "text-ink" : "text-paper")}>{r.get(t) ?? "–"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={cn("border-t px-4 py-3 text-[14px] sm:px-5", light ? "border-ink/10 text-ink-soft" : "border-line text-muted")}>
        {p.campaignNote} {p.extraNote} {dailyFootnote}
      </p>
    </div>
  );
}
