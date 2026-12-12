"use client";

import Link from "@/lib/AppLink";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, goals, pricingTypeLabels, services, type CategoryId, type GoalId, type PricingType } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { CurrencyToggle } from "@/components/layout/CurrencyToggle";
import { cn } from "@/lib/cn";
import { plainLinks } from "@/lib/nav";

type TypeFilter = "all" | "fixed" | "monthly" | "custom";
const typeOptions: { id: TypeFilter; label: string }[] = [
  { id: "all", label: "All types" },
  { id: "fixed", label: "Fixed price" },
  { id: "monthly", label: "Monthly" },
  { id: "custom", label: "Custom quote" },
];
const matchesType = (t: TypeFilter, p: PricingType) => t === "all" || (t === "custom" ? p === "custom" || p === "pending" : p === t);

export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<CategoryId | "all">((params.get("category") as CategoryId) ?? "all");
  const [goal, setGoal] = useState<GoalId | "all">((params.get("goal") as GoalId) ?? "all");
  const [type, setType] = useState<TypeFilter>((params.get("type") as TypeFilter) ?? "all");

  // keep URL shareable (no reload, no scroll)
  useEffect(() => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (cat !== "all") sp.set("category", cat);
    if (goal !== "all") sp.set("goal", goal);
    if (type !== "all") sp.set("type", type);
    const qs = sp.toString();
    if (plainLinks) window.history.replaceState(window.history.state, "", qs ? `?${qs}` : window.location.pathname);
    else router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [q, cat, goal, type, pathname, router]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return services.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (goal !== "all" && !s.goals.includes(goal)) return false;
      if (!matchesType(type, s.pricing)) return false;
      if (!needle) return true;
      const goalText = s.goals.map((g) => goals.find((x) => x.id === g)?.label ?? "").join(" ");
      const hay = [s.name, s.summary, s.intro, s.suitableFor, goalText, ...s.keywords, ...(s.items?.map((i) => i.name) ?? [])].join(" ").toLowerCase();
      return needle.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [q, cat, goal, type]);

  const reset = () => {
    setQ("");
    setCat("all");
    setGoal("all");
    setType("all");
  };
  const active = q || cat !== "all" || goal !== "all" || type !== "all";

  return (
    <div>
      {/* Controls */}
      <div className="rounded-[26px] border border-line bg-ink-2 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search services</span>
            <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search: logo, WhatsApp, online store…"
              className="field !min-h-13 !pl-12"
            />
          </label>
          <div className="flex items-center gap-3">
            <label className="flex-1 md:w-48">
              <span className="sr-only">Service type</span>
              <select className="field" value={type} onChange={(e) => setType(e.target.value as TypeFilter)}>
                {typeOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </select>
            </label>
            <CurrencyToggle />
          </div>
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 text-[13px] font-semibold text-muted">I want to</legend>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <Chip active={goal === "all"} onClick={() => setGoal("all")}>Any goal</Chip>
            {goals.filter((g) => g.id !== "unsure").map((g) => (
              <Chip key={g.id} active={goal === g.id} onClick={() => setGoal(g.id)}>{g.label.replace(/^Get more /, "Get ").replace(/^Improve my /, "Improve ")}</Chip>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-3">
          <legend className="mb-2 text-[13px] font-semibold text-muted">Category</legend>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <Chip active={cat === "all"} onClick={() => setCat("all")}>All</Chip>
            {categories.map((c) => (
              <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4" aria-live="polite">
        <p className="text-[15px] text-muted">
          <span className="font-semibold text-paper">{results.length}</span> of {services.length} services
        </p>
        {active && (
          <button type="button" onClick={reset} className="min-h-11 text-[15px] font-semibold text-brand hover:underline">Clear filters</button>
        )}
      </div>

      {results.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      ) : (
        <div className="mt-4 grid place-items-center rounded-[26px] border border-dashed border-line px-6 py-20 text-center">
          <p className="font-display text-[1.4rem] font-bold text-paper">No services match your search.</p>
          <p className="mt-2 text-muted">Try another word, or let us recommend something.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={reset} className="min-h-11 rounded-[14px] border border-line px-5 font-semibold text-paper hover:border-white/40">Clear filters</button>
            <Link href="/book-a-meeting/" className="inline-flex min-h-11 items-center rounded-[14px] bg-brand px-5 font-semibold text-ink">Book a meeting</Link>
          </div>
        </div>
      )}
      <p className="sr-only">Pricing types: {Object.values(pricingTypeLabels).join(", ")}</p>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-10 shrink-0 rounded-full border px-4 text-[14px] font-medium transition-colors duration-200",
        active ? "border-brand bg-brand text-ink" : "border-line text-body hover:border-white/30 hover:text-paper",
      )}
    >
      {children}
    </button>
  );
}
