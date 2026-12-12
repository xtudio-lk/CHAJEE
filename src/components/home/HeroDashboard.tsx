"use client";

import { useState } from "react";
import { heroScenarios, type HeroKey } from "@/data/content";
import { LineChart } from "@/components/visuals/LineChart";
import { useInView } from "@/components/ui/useInView";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const keys = Object.keys(heroScenarios) as HeroKey[];
const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

export function HeroDashboard() {
  const [k, setK] = useState<HeroKey>("sales");
  const [ref, inView] = useInView<HTMLDivElement>("0px");
  const s = heroScenarios[k];
  const series = s.weeks.map((w) => w * s.unitValue);
  const total = series.reduce((a, b) => a + b, 0);
  const totalLabel = k === "sales" ? `LKR ${formatNumber(total)}` : formatNumber(total);
  const lastLabel = k === "sales" ? `LKR ${formatNumber(series[series.length - 1])}` : `${series[series.length - 1]} this week`;
  const summary = `${s.series} by week, illustrative example: ${series.map((v, i) => `week ${i + 1}: ${formatNumber(v)}`).join(", ")}. Total ${totalLabel}.`;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[1120px]">
      {/* Selector */}
      <div className="mb-5 flex flex-col items-center gap-3">
        <div role="tablist" aria-label="Campaign goal" className="inline-flex rounded-[14px] border border-line bg-ink-2/80 p-1 backdrop-blur">
          {keys.map((key) => (
            <button
              key={key}
              role="tab"
              id={`tab-${key}`}
              aria-selected={k === key}
              aria-controls="hero-panel"
              onClick={() => setK(key)}
              onKeyDown={(e) => {
                const i = keys.indexOf(k);
                if (e.key === "ArrowRight") setK(keys[(i + 1) % keys.length]);
                if (e.key === "ArrowLeft") setK(keys[(i - 1 + keys.length) % keys.length]);
              }}
              tabIndex={k === key ? 0 : -1}
              className={cn(
                "min-h-11 rounded-[10px] px-4 text-[14px] font-semibold transition-colors duration-200 sm:px-6 sm:text-[15px]",
                k === key ? "bg-brand text-ink" : "text-muted hover:text-paper",
              )}
            >
              {heroScenarios[key].tab}
            </button>
          ))}
        </div>
      </div>

      <div
        id="hero-panel"
        role="tabpanel"
        aria-labelledby={`tab-${k}`}
        className="relative [perspective:1800px]"
      >
        <div className="relative rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-[#161616] to-[#0f0f0f] p-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-4 md:[transform:rotateX(6deg)] md:origin-top">
          {/* window chrome */}
          <div className="flex items-center justify-between px-2 pb-3 pt-1 sm:px-3">
            <div className="flex items-center gap-2" aria-hidden>
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
            </div>
            <p className="rounded-full border border-dashed border-white/20 px-3 py-1 text-[12px] font-medium text-body">
              Illustrative campaign example
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-12">
            {/* Chart panel */}
            <div className="rounded-[20px] border border-white/[0.06] bg-ink/70 p-5 md:col-span-8 md:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[14px] text-muted">{s.series} · 8 weeks</p>
                  <p key={k} className="anim-rise mt-1 font-display text-[2rem] font-bold tracking-[-0.03em] text-paper sm:text-[2.6rem]">
                    {totalLabel}
                  </p>
                </div>
                <Explainer label={s.headline.label} value={s.headline.value} tip={s.headline.tip} />
              </div>
              <div className="relative mt-6 mb-7">
                <div className="grid-fade pointer-events-none absolute inset-0 opacity-60" aria-hidden />
                <LineChart
                  values={series}
                  labels={weeks}
                  height={210}
                  animateKey={k}
                  play={inView}
                  highlightLabel={lastLabel}
                  summary={summary}
                  className="hidden sm:block"
                />
                <LineChart
                  values={series}
                  labels={weeks}
                  height={150}
                  animateKey={k}
                  play={inView}
                  summary={summary}
                  className="sm:hidden"
                />
              </div>
            </div>

            {/* Flow panel */}
            <div className="grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-1">
              {s.metrics.map((m, i) => (
                <div
                  key={`${k}-${m.key}`}
                  className={cn(
                    "anim-rise relative rounded-[18px] border p-4 md:px-5",
                    i === 3 ? "border-brand/30 bg-brand/[0.06]" : "border-white/[0.06] bg-ink/70",
                  )}
                  style={{ ["--d" as string]: `${i * 70}ms` }}
                >
                  <p className="text-[13px] text-muted">{m.label}</p>
                  <p className={cn("mt-1 font-display text-[1.25rem] font-bold tracking-[-0.02em] sm:text-[1.45rem]", i === 3 ? "text-brand" : "text-paper")}>
                    {m.value}
                  </p>
                  {i < 3 && (
                    <span aria-hidden className="absolute -bottom-[11px] left-7 z-10 hidden h-[10px] w-px bg-brand/50 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <p className="px-2 pb-1 pt-4 text-[13px] leading-snug text-muted sm:px-3">
            <span className="text-body">{s.caption}</span> {s.footnote} Example only — not a client result, typical outcome or guarantee.
          </p>
        </div>

        {/* floating notification */}
        <div
          key={`toast-${k}`}
          className="anim-rise absolute -left-10 bottom-24 hidden w-64 items-center gap-3 rounded-2xl border border-white/10 bg-[#1f1f1f]/95 p-3 shadow-2xl backdrop-blur xl:flex"
          style={{ ["--d" as string]: "700ms" }}
          aria-hidden
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-ink">
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {k === "sales" ? <path d="M3 4h2l2 9h9l2-6H6.5M8 17h.01M15 17h.01" /> : k === "leads" ? <path d="M4 4h12v12H4zM7 8h6M7 11h4" /> : <path d="M4 15.5 5 12a6 6 0 1 1 3 3l-4 .5Z" />}
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block text-[14px] font-semibold text-paper">{s.toast.title}</span>
            <span className="block truncate text-[13px] text-muted">{s.toast.text}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function Explainer({ label, value, tip }: { label: string; value: string; tip: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-describedby="hero-tip"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="flex min-h-11 items-center gap-3 rounded-[14px] bg-brand px-4 py-2 text-left text-ink"
      >
        <span>
          <span className="block text-[12px] font-semibold uppercase tracking-[0.06em] opacity-70">{label}</span>
          <span className="block font-display text-[1.5rem] font-extrabold leading-none tracking-[-0.03em]">{value}</span>
        </span>
        <span className="grid size-6 place-items-center rounded-full border border-ink/30 text-[13px] font-bold" aria-hidden>?</span>
        <span className="sr-only">What does this mean?</span>
      </button>
      <div
        id="hero-tip"
        role="tooltip"
        className={cn(
          "absolute right-0 top-full z-20 mt-2 w-[min(18rem,80vw)] rounded-xl border border-white/10 bg-paper p-3.5 text-[14px] leading-snug text-ink shadow-2xl transition-[opacity,transform] duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {tip}
      </div>
    </div>
  );
}
