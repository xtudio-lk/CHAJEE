"use client";

import Link from "@/lib/AppLink";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { monthlyOrder, monthlyPlans, type MonthlyKey, type TierName } from "@/data/pricing";
import { useCurrency } from "@/lib/currency";
import { formatPrice } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { PlanTable } from "./PlanTable";
import { cn } from "@/lib/cn";

export function PricingExplorer({ initial = "ecommerce", showTable = true, lockPlan = false }: { initial?: MonthlyKey; showTable?: boolean; lockPlan?: boolean }) {
  const [key, setKey] = useState<MonthlyKey>(initial);
  const [selected, setSelected] = useState<TierName>("Growth");
  const { currency } = useCurrency();
  const reduce = useReducedMotion();
  const plan = monthlyPlans[key];
  const maxAds = Math.max(...plan.tiers.map((t) => t.ads));
  const maxArt = Math.max(...plan.tiers.map((t) => t.artworks ?? 0));

  return (
    <div>
      <div className={cn("flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between", lockPlan && "hidden")}>
        <div role="tablist" aria-label="Advertising objective" className="no-scrollbar inline-flex max-w-full overflow-x-auto rounded-[14px] border border-line bg-ink-2 p-1">
          {monthlyOrder.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={key === k}
              onClick={() => setKey(k)}
              className={cn(
                "min-h-11 shrink-0 rounded-[10px] px-4 text-[15px] font-semibold transition-colors duration-200 sm:px-5",
                key === k ? "bg-brand text-ink" : "text-muted hover:text-paper",
              )}
            >
              {monthlyPlans[k].label}
            </button>
          ))}
        </div>
        <p className="text-[15px] text-muted">{plan.objective}</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={key}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5"
        >
          {plan.tiers.map((t) => {
            const light = t.name === "Growth";
            const isSel = selected === t.name;
            return (
              <article
                key={t.name}
                onClick={() => setSelected(t.name)}
                className={cn(
                  "relative flex cursor-pointer flex-col rounded-[26px] p-6 transition-[box-shadow,transform] duration-300 sm:p-7",
                  light ? "on-light bg-paper text-ink" : "border border-line bg-card text-paper",
                  isSel && "shadow-[0_0_0_2px_#FFD600] lg:-translate-y-1",
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className={cn("font-display text-[1.5rem] font-bold", light && "!text-ink")}>{t.name}</h3>
                  <button
                    type="button"
                    aria-pressed={isSel}
                    aria-label={`Select ${t.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(t.name);
                    }}
                    className={cn("grid size-11 place-items-center rounded-full")}
                  >
                    <span className={cn("grid size-6 place-items-center rounded-full border-2", isSel ? "border-brand bg-brand" : light ? "border-ink/25" : "border-white/25")}>
                      {isSel && <span className="size-2 rounded-full bg-ink" />}
                    </span>
                  </button>
                </div>
                <p className="mt-4 font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[2.5rem]">
                  {formatPrice(t.price, currency).replace(/^(LKR|USD) /, "")}
                </p>
                <p className={cn("mt-1.5 text-[14px]", light ? "text-ink-soft" : "text-muted")}>{currency} per month · ad budget separate</p>

                <div className="mt-6 space-y-3.5">
                  <Bar label="New ads" value={t.ads} max={maxAds} light={light} />
                  {t.artworks !== undefined && <Bar label="Artworks" value={t.artworks} max={maxArt} light={light} />}
                </div>

                <ul className={cn("mt-6 space-y-2.5 border-t pt-5 text-[15px]", light ? "border-ink/10" : "border-line")}>
                  <Li light={light} k="Reports" v={t.reports} />
                  <Li light={light} k="Optimization" v={t.optimization === "Daily*" ? "Daily (business days)" : t.optimization} />
                  <Li light={light} k="Strategy meetings" v={String(t.meetings)} />
                  <Li light={light} k="Creative A/B testing" v={t.abTesting} />
                </ul>

                <Link
                  href={`/book-a-meeting/?service=${plan.serviceSlug}&tier=${t.name.toLowerCase()}`}
                  onClick={(e) => e.stopPropagation()}
                  className={buttonClass(light ? "dark" : isSel ? "primary" : "secondary", "md", "mt-7 w-full")}
                >
                  Book a strategy call
                </Link>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {showTable && (
        <details className="group mt-6 rounded-2xl border border-line">
          <summary className="flex min-h-14 items-center justify-between gap-4 px-5 font-semibold text-paper">
            Compare everything included · {plan.label}
            <span aria-hidden className="text-brand transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="px-3 pb-4 sm:px-4">
            <PlanTable plan={key} />
          </div>
        </details>
      )}
    </div>
  );
}

function Bar({ label, value, max, light }: { label: string; value: number; max: number; light: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[14px]">
        <span className={light ? "text-ink-soft" : "text-muted"}>{label}</span>
        <span className="font-display text-[1.05rem] font-bold">{value}</span>
      </div>
      <div className={cn("mt-1.5 h-2.5 overflow-hidden rounded-full", light ? "bg-ink/[0.08]" : "bg-white/[0.07]")} aria-hidden>
        <div className={cn("h-full rounded-full transition-[width] duration-700 ease-out", light ? "bg-ink" : "bg-brand")} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}

function Li({ k, v, light }: { k: string; v: string; light: boolean }) {
  return (
    <li className="flex justify-between gap-4">
      <span className={light ? "text-ink-soft" : "text-muted"}>{k}</span>
      <span className="text-right font-semibold">{v}</span>
    </li>
  );
}
