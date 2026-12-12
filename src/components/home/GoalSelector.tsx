"use client";

import Link from "@/lib/AppLink";
import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { goals, getService, type GoalId } from "@/data/services";
import { goalRecommendations } from "@/data/content";
import { useCurrency } from "@/lib/currency";
import { priceSummary, priceText, serviceAction } from "@/lib/servicePricing";
import { Glyph } from "@/components/visuals/Glyph";
import { buttonClass, Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function GoalSelector() {
  const [goal, setGoal] = useState<GoalId>("sales");
  const { currency } = useCurrency();
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="goal-title" className="section-y bg-ink-2">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="goal-title" className="text-h2 lg:col-span-7" data-reveal>
            What do you want to achieve?
          </h2>
          <p className="text-lead text-muted lg:col-span-5" data-reveal>
            Choose your goal. We&apos;ll help you find the right service.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Goals */}
          <div role="radiogroup" aria-label="Your goal" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
            {goals.map((g) => {
              const active = g.id === goal;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setGoal(g.id)}
                  className={cn(
                    "group flex min-h-[120px] flex-col justify-between gap-4 rounded-[20px] border p-4 text-left transition-[background-color,border-color,color] duration-250 ease-out sm:p-5",
                    active ? "border-brand bg-brand text-ink" : "border-line bg-surface text-paper hover:border-white/25",
                  )}
                >
                  <span className={cn("grid size-10 place-items-center rounded-xl transition-colors", active ? "bg-ink text-brand" : "bg-white/[0.06] text-brand")}>
                    <Glyph name={g.id} className="size-5" />
                  </span>
                  <span className="font-display text-[1rem] font-bold leading-tight tracking-[-0.01em] sm:text-[1.08rem]">{g.label}</span>
                </button>
              );
            })}
          </div>

          {/* Recommendation */}
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-card p-6 sm:p-8 lg:col-span-7" >
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,0,0.14),transparent)]" />
            {/* Every panel is rendered in the same grid cell, so the card always has the height of the tallest one
                and switching goals only cross-fades: nothing on the page moves. */}
            <p className="sr-only" aria-live="polite">{goalRecommendations[goal].headline}</p>
            <div className="relative grid h-full">
              {goals.map(({ id: gid }) => {
                const r0 = goalRecommendations[gid];
                const on = gid === goal;
                return (
                  <div
                    key={gid}
                    aria-hidden={!on}
                    inert={!on}
                    className={cn(
                      "relative col-start-1 row-start-1 flex flex-col ease-[cubic-bezier(0.22,1,0.36,1)]",
                      !reduce && "transition-[opacity,transform,visibility] duration-300",
                      on ? "visible translate-y-0 opacity-100" : cn("invisible opacity-0", !reduce && "translate-y-2"),
                    )}
                  >
                    <p className="text-[14px] font-medium text-brand">Recommended for you</p>
                    <h3 className="text-h3 mt-2 max-w-[22ch]">{r0.headline}</h3>

                    {r0.recs.length > 0 ? (
                      <ul className="mt-7 divide-y divide-line border-y border-line">
                        {r0.recs.map((r) => {
                          const svc = getService(r.slug)!;
                          const pt = priceText(priceSummary(svc, r.itemId), currency);
                          return (
                            <li key={r.label}>
                              <Link href={`/services/${svc.slug}/`} className="group flex min-h-[76px] items-center gap-4 py-3">
                                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-paper group-hover:text-brand">
                                  <Glyph name={svc.visual} className="size-5" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-semibold text-paper">{r.label}</span>
                                  <span className="block text-[14px] text-muted">{svc.pricing === "fixed" ? "Order online" : svc.pricing === "monthly" ? "Monthly management" : "Quoted after a chat"}</span>
                                </span>
                                <span className="text-right">
                                  {pt.lead && <span className="block text-[12px] text-muted">{pt.lead}</span>}
                                  <span className="block whitespace-nowrap font-display font-bold text-paper">
                                    {pt.value}
                                    {pt.unit && <span className="text-[13px] font-medium text-muted"> {pt.unit}</span>}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="mt-7 grid gap-4 sm:grid-cols-3">
                        {["Tell us about your business", "We review what you do today", "You get a clear recommendation"].map((t, i) => (
                          <div key={t} className="rounded-2xl border border-line bg-ink/50 p-4">
                            <span className="font-display text-[1.6rem] font-extrabold text-brand">{i + 1}</span>
                            <p className="mt-2 text-[15px] font-medium text-paper">{t}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:items-center">
                      {gid === "unsure" ? (
                        <Link href="/book-a-meeting/?interest=unsure" className={buttonClass("primary", "md")}>
                          Book a strategy call <Arrow />
                        </Link>
                      ) : (
                        <>
                          <Link href={serviceAction(getService(r0.recs[0].slug)!, r0.recs[0].itemId).href} className={buttonClass("primary", "md")}>
                            {serviceAction(getService(r0.recs[0].slug)!, r0.recs[0].itemId).label} <Arrow />
                          </Link>
                          <Link href={`/services/?goal=${gid}`} className={buttonClass("secondary", "md")}>
                            See all matching services
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
