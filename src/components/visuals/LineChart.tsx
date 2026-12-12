"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Lightweight responsive SVG line/area chart. Draws once (CSS) whenever `animateKey` changes.
 * The SVG is decorative; pass a text alternative via `summary` (rendered for screen readers).
 */
export function LineChart({
  values,
  labels,
  height = 220,
  animateKey,
  play = true,
  highlight = values.length - 1,
  highlightLabel,
  className,
  tone = "dark",
  summary,
}: {
  values: number[];
  labels?: string[];
  height?: number;
  animateKey?: string;
  play?: boolean;
  highlight?: number;
  highlightLabel?: string;
  className?: string;
  tone?: "dark" | "brand";
  summary?: string;
}) {
  const id = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 600, h: height });
  const W = size.w;
  const H = size.h;
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.clientWidth && setSize({ w: el.clientWidth, h: el.clientHeight || height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);
  const pad = { t: 24, b: 12, l: 0, r: 0 };
  const max = Math.max(...values) * 1.15;
  const min = 0;
  const x = (i: number) => pad.l + (i / (values.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);

  // smooth path (monotone-ish cubic)
  const pts = values.map((v, i) => [x(i), y(v)] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  const area = `${d} L ${pts[pts.length - 1][0]} ${H} L ${pts[0][0]} ${H} Z`;
  const stroke = tone === "brand" ? "#0b0b0b" : "#FFD600";
  const hp = pts[highlight];

  return (
    <div ref={box} className={cn("relative w-full", className)} style={{ height }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id={`fill-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={tone === "brand" ? 0.14 : 0.28} />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1="0"
            x2={W}
            y1={pad.t + g * (H - pad.t - pad.b)}
            y2={pad.t + g * (H - pad.t - pad.b)}
            stroke={tone === "brand" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.07)"}
            strokeDasharray="3 5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <g key={animateKey}>
          <path
            d={area}
            fill={`url(#fill-${id})`}
            style={play ? { animation: "fade 900ms 300ms both" } : { opacity: 0 }}
          />
          <path
            d={d}
            fill="none"
            stroke={stroke}
            strokeWidth="2.25"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={play ? undefined : 1}
            style={play ? { strokeDashoffset: 1, animation: "draw 1100ms cubic-bezier(.22,1,.36,1) forwards" } : undefined}
          />
        </g>
      </svg>
      {/* highlight point in HTML so it stays round when the SVG stretches */}
      {hp && (
        <div
          key={`pt-${animateKey}`}
          className="absolute"
          style={{
            left: `${(hp[0] / W) * 100}%`,
            top: `${(hp[1] / H) * 100}%`,
            animation: play ? "fade 400ms 1000ms both" : undefined,
            opacity: play ? undefined : 0,
          }}
          aria-hidden
        >
          <span className={cn("absolute -left-[7px] -top-[7px] size-3.5 rounded-full border-2", tone === "brand" ? "border-brand bg-ink" : "border-ink bg-brand")} />
          <span className={cn("absolute -left-[7px] -top-[7px] size-3.5 rounded-full", tone === "brand" ? "bg-ink" : "bg-brand")} style={{ animation: "pulse-dot 2.2s ease-out 1.4s 3" }} />
          {highlightLabel && (
            <span
              className={cn(
                "absolute bottom-3 right-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[12px] font-semibold",
                tone === "brand" ? "bg-ink text-brand" : "bg-paper text-ink",
              )}
            >
              {highlightLabel}
            </span>
          )}
        </div>
      )}
      {labels && (
        <div className="absolute inset-x-0 -bottom-6 flex justify-between text-[11px] text-white/40" aria-hidden>
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
      {summary && <p className="sr-only">{summary}</p>}
    </div>
  );
}
