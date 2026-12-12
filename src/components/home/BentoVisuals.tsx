"use client";

import { useEffect, useState } from "react";
import { LineChart } from "@/components/visuals/LineChart";
import { ProductBottle } from "@/components/visuals/Product";
import { useInView } from "@/components/ui/useInView";
import { cn } from "@/lib/cn";

/* 01. Performance: ad activity (bars) vs customer actions (line) */
export function PerformanceVisual() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const ads = [30, 45, 40, 60, 55, 70, 65, 80, 75, 85];
  const actions = [8, 14, 12, 22, 24, 31, 33, 41, 44, 52];
  return (
    <div ref={ref} className="relative mt-6 rounded-2xl bg-ink/[0.06] p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-semibold text-ink/80">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-[3px] bg-ink/20" />Ads running</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded bg-ink" />Customer actions</span>
      </div>
      <div className="relative mt-4 h-[180px] sm:h-[220px]">
        <div className="absolute inset-0 flex items-end gap-[3%] px-[1%]" aria-hidden>
          {ads.map((h, i) => (
            <span
              key={i}
              className="flex-1 origin-bottom rounded-t-md bg-ink/[0.13] transition-transform duration-700 ease-out"
              style={{ height: `${h}%`, transform: inView ? "scaleY(1)" : "scaleY(0.2)", transitionDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
        <LineChart values={actions} height={220} tone="brand" play={inView} highlightLabel="More customers" className="!absolute inset-0 !h-full" />
      </div>
      <p className="sr-only">Illustration: as ads keep running and improving, customer actions such as purchases and enquiries increase.</p>
    </div>
  );
}

/* 02. Social: layered post previews */
export function SocialVisual() {
  return (
    <div className="relative mx-auto mt-6 h-[230px] w-full max-w-[300px]" aria-hidden>
      {[2, 1, 0].map((i) => (
        <div
          key={i}
          className={cn(
            "absolute left-1/2 top-2 w-[180px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#202020] p-2.5 shadow-xl transition-transform duration-500 ease-out",
            i === 0 && "z-30 group-hover:-translate-y-1.5",
            i === 1 && "z-20 -rotate-[8deg] -translate-x-[78%] translate-y-3 group-hover:-rotate-[11deg]",
            i === 2 && "z-10 rotate-[8deg] -translate-x-[22%] translate-y-3 group-hover:rotate-[11deg]",
          )}
        >
          <div className="flex items-center gap-2">
            <span className="size-5 rounded-full bg-brand" />
            <span className="h-2 w-16 rounded bg-white/25" />
          </div>
          <div
            className={cn(
              "mt-2.5 grid aspect-square place-items-center rounded-xl",
              i === 0 ? "bg-gradient-to-br from-brand to-[#f2a900]" : i === 1 ? "bg-gradient-to-br from-[#3a3a3a] to-[#1c1c1c]" : "bg-paper",
            )}
          >
            {i === 0 && <span className="font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.04em] text-ink">NEW<br />DROP</span>}
            {i === 2 && <ProductBottle className="h-[70%]" />}
          </div>
          <div className="mt-2.5 flex gap-2 text-white/60">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></svg>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.7l-3.9.8Z" /></svg>
          </div>
        </div>
      ))}
      <div className="absolute -right-1 bottom-4 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-paper py-1.5 pl-1.5 pr-3 text-[12px] font-semibold text-ink shadow-xl">
        <span className="grid size-6 place-items-center rounded-full bg-brand text-[11px]">♥</span>
        New comment
      </div>
    </div>
  );
}

/* 03. eCommerce: product + shop UI + order notification */
export function EcommerceVisual() {
  return (
    <div className="relative mt-6 grid grid-cols-[1fr_auto] items-end gap-4" aria-hidden>
      <div className="relative grid h-[200px] place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_70%,#fff6c2,#f5f5f5_65%)]">
        <ProductBottle className="h-[80%] drop-shadow-[0_16px_18px_rgba(0,0,0,0.18)]" enhanced />
      </div>
      <div className="flex w-[132px] flex-col gap-2">
        <span className="font-display text-[15px] font-bold text-ink">Glow Serum</span>
        <span className="text-[13px] text-ink-soft">30 ml</span>
        <span className="rounded-lg bg-ink px-3 py-2 text-center text-[13px] font-semibold text-paper">Add to cart</span>
      </div>
      <div className="absolute -top-3 right-0 flex items-center gap-2.5 rounded-2xl border border-ink/10 bg-paper p-2.5 pr-4 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:-translate-y-1">
        <span className="grid size-8 place-items-center rounded-lg bg-brand text-ink">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m5 12 5 5 9-10" /></svg>
        </span>
        <span>
          <span className="block text-[13px] font-bold text-ink">New order</span>
          <span className="block text-[12px] text-ink-soft">Example notification</span>
        </span>
      </div>
    </div>
  );
}

/* 04. Lead generation: a working mini enquiry form (demo) */
export function LeadVisual() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  return (
    <div className="relative mt-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="space-y-2.5 rounded-2xl border border-white/10 bg-ink/60 p-4"
        aria-label="Example lead form (demo, nothing is sent)"
      >
        <p className="text-[13px] font-semibold text-paper">Get a free quote</p>
        <label className="sr-only" htmlFor="bento-name">Your name</label>
        <input
          id="bento-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="h-11 w-full rounded-lg border border-white/10 bg-[#202020] px-3 text-[16px] text-paper placeholder:text-white/40 focus-visible:border-brand focus-visible:outline-none"
        />
        <div className="h-11 rounded-lg border border-white/10 bg-[#202020] px-3 text-[15px] leading-[44px] text-white/40">Phone number</div>
        <button className="h-11 w-full rounded-lg bg-brand text-[15px] font-semibold text-ink transition-transform active:scale-[0.98]">
          {sent ? "Sent ✓" : "Send enquiry"}
        </button>
      </form>
      <div
        className={cn(
          "absolute -right-2 -top-4 flex items-center gap-2 rounded-full bg-paper py-1.5 pl-1.5 pr-3 text-[12px] font-semibold text-ink shadow-xl transition-[opacity,transform] duration-300",
          sent ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
        role="status"
      >
        <span className="grid size-6 place-items-center rounded-full bg-brand">+1</span>
        {sent ? `New lead${name ? `: ${name.slice(0, 14)}` : ""}` : ""}
      </div>
    </div>
  );
}

/* 05. Graphic design: art-directed collection (original illustrations) */
export function DesignVisual() {
  return (
    <div className="relative mt-6 grid h-[240px] grid-cols-6 grid-rows-2 gap-3 sm:h-[280px]" aria-hidden>
      {/* poster */}
      <div className="col-span-2 row-span-2 flex flex-col justify-between rounded-2xl bg-brand p-4 text-ink transition-transform duration-500 group-hover:-rotate-1">
        <span className="text-[11px] font-bold tracking-[0.1em]">Season sale</span>
        <span className="font-display text-[2.4rem] font-extrabold leading-[0.85] tracking-[-0.05em] sm:text-[3rem]">30%<br />OFF</span>
        <span className="rounded-md bg-ink px-2 py-1 text-center text-[11px] font-bold text-brand">SHOP NOW</span>
      </div>
      {/* packaging */}
      <div className="col-span-2 row-span-1 grid place-items-center rounded-2xl bg-[#232323]">
        <svg viewBox="0 0 120 80" className="h-[80%]">
          <path d="M30 22 60 10l30 12v36L60 70 30 58Z" fill="#FFD600" />
          <path d="M60 34v36L30 58V22Z" fill="#e6c000" />
          <path d="M30 22 60 34l30-12" fill="none" stroke="#0b0b0b" strokeOpacity="0.25" />
          <text x="74" y="50" style={{ fontFamily: "var(--font-manrope)" }} fontWeight="800" fontSize="9" fill="#0b0b0b" textAnchor="middle">KOPI</text>
        </svg>
      </div>
      {/* business card */}
      <div className="col-span-2 row-span-1 flex flex-col justify-between rounded-2xl bg-paper p-3.5 text-ink">
        <span className="size-5 rounded-md bg-ink" />
        <span>
          <span className="block font-display text-[13px] font-bold">Kopi House</span>
          <span className="block text-[11px] text-ink-soft">Coffee roasters</span>
        </span>
      </div>
      {/* social ad */}
      <div className="col-span-4 row-span-1 flex items-center gap-3 rounded-2xl bg-[#1a1a1a] p-3.5 sm:col-span-3">
        <span className="grid aspect-square h-full place-items-center rounded-xl bg-paper"><ProductBottle className="h-[85%]" /></span>
        <span className="font-display text-[15px] font-bold leading-tight text-paper sm:text-[18px]">Glow that<br /><span className="text-brand">lasts all day.</span></span>
      </div>
      {/* palette */}
      <div className="col-span-1 row-span-1 hidden flex-col overflow-hidden rounded-2xl sm:flex">
        <span className="flex-1 bg-brand" />
        <span className="flex-1 bg-paper" />
        <span className="flex-1 bg-[#3a3a3a]" />
      </div>
    </div>
  );
}

/* 06. AI product visuals: before/after comparison slider */
export function CompareSlider() {
  const [v, setV] = useState(50);
  return (
    <div className="relative mt-6 aspect-[4/3] w-full select-none overflow-hidden rounded-2xl sm:aspect-[16/10]">
      {/* after */}
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_85%,#ffe466,#ffd600_40%,#c9a500)]" aria-hidden>
        <div className="absolute bottom-[14%] h-[10%] w-[46%] rounded-[50%] bg-black/25 blur-md" />
        <div className="absolute bottom-[12%] left-[16%] size-[22%] rounded-full bg-[#fff3a6]/70 blur-[2px]" />
        <div className="absolute right-[14%] top-[16%] size-[12%] rounded-full bg-paper/60" />
        <ProductBottle className="relative h-[72%] drop-shadow-[0_20px_22px_rgba(0,0,0,0.35)]" enhanced />
        <span className="absolute bottom-3 right-3 rounded-full bg-ink px-2.5 py-1 text-[12px] font-semibold text-brand">Enhanced</span>
      </div>
      {/* before */}
      <div className="absolute inset-0 grid place-items-center bg-[#d9d9d9]" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} aria-hidden>
        <ProductBottle className="h-[62%]" />
        <span className="absolute bottom-3 left-3 rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold text-ink">Original</span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-paper" style={{ left: `${v}%` }} aria-hidden>
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-lg">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </div>
      <label className="sr-only" htmlFor="ai-compare">Compare original and enhanced product image</label>
      <input
        id="ai-compare"
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

/* 07. Tracking: bars with a highlighted best performer, interactive */
export function TrackingVisual() {
  const data = [
    { ad: "Ad A", v: 38 },
    { ad: "Ad B", v: 54 },
    { ad: "Ad C", v: 92 },
    { ad: "Ad D", v: 47 },
    { ad: "Ad E", v: 30 },
  ];
  const [sel, setSel] = useState(2);
  return (
    <div className="mt-12">
      <div className="flex h-[150px] items-end gap-2" role="group" aria-label="Example results by ad. Select a bar to compare.">
        {data.map((d, i) => (
          <button
            key={d.ad}
            type="button"
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
            onFocus={() => setSel(i)}
            aria-pressed={sel === i}
            aria-label={`${d.ad}: ${d.v} example results${i === 2 ? ", best performer" : ""}`}
            className="relative flex h-full flex-1 items-end"
          >
            <span
              className={cn("block w-full rounded-t-lg transition-[background,height] duration-300", sel === i ? "bg-brand" : "bg-white/12 hover:bg-white/20")}
              style={{ height: `${d.v}%` }}
            />
            {sel === i && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-paper px-2 py-0.5 text-[12px] font-bold text-ink">
                {d.v} {i === 2 ? "· best" : ""}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 text-center text-[12px] text-muted" aria-hidden>
        {data.map((d) => (
          <span key={d.ad} className="flex-1">{d.ad}</span>
        ))}
      </div>
    </div>
  );
}

/* 08. Video: vertical preview with play control and timeline */
export function VideoVisual() {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x >= 100 ? 0 : x + 1)), 80);
    return () => clearInterval(id);
  }, [playing]);
  const scene = t < 33 ? 0 : t < 66 ? 1 : 2;
  return (
    <div className="mt-6 flex gap-4">
      <div className="relative aspect-[9/16] w-[46%] max-w-[170px] shrink-0 overflow-hidden rounded-2xl bg-[#1a1a1a]">
        <div className={cn("absolute inset-0 grid place-items-center transition-colors duration-500", scene === 0 ? "bg-[#262626]" : scene === 1 ? "bg-brand" : "bg-paper")} aria-hidden>
          {scene === 0 && <span className="font-display text-[1.3rem] font-extrabold leading-none text-paper">Wait<br />for it…</span>}
          {scene === 1 && <ProductBottle className="h-[55%]" enhanced />}
          {scene === 2 && <span className="font-display text-[1.2rem] font-extrabold leading-tight text-ink">Shop<br />the drop</span>}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause preview" : "Play preview"}
          className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-ink/70 text-paper backdrop-blur"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M7 5v14l12-7Z" /></svg>
          )}
        </button>
        <div className="absolute inset-x-3 top-3 h-1 overflow-hidden rounded bg-white/20" aria-hidden>
          <span className="block h-full bg-paper" style={{ width: `${t}%` }} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-end gap-2" aria-hidden>
        {["Hook", "Product", "Call to action"].map((c, i) => (
          <div key={c} className={cn("rounded-lg border px-3 py-2 text-[12px] font-semibold transition-colors", scene === i ? "border-brand bg-brand/10 text-brand" : "border-white/10 text-muted")}>
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}
