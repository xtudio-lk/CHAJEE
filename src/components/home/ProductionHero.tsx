"use client";

/**
 * Homepage hero, ported from the production build (CHAJEE-source.zip, dist/index.html + app.js + style.css).
 * Same copy, figures, wave background and illustrative dashboard. The ROAS "?" opens an inline note
 * instead of window.alert (alerts are blocked in the preview viewer).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/lib/AppLink";
import "./production-hero.css";

const paths = {
  calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M3 10h18M8 3v4m8-4v4",
  chart: "M3 3v18h18M7 15l5-6 4 3 5-7",
  bag: "M4 7h16l1 14H3L4 7M8 9V6a4 4 0 0 1 8 0v3",
  people: "M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4q6 4 0 7m1 4q4 1 4 6",
  message: "M21 11a9 9 0 0 1-13 8l-5 2 1-6a9 9 0 1 1 17-4M8 10h8m-8 4h5",
  target: "M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5L22 2m-5 1v4h4",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16V9H5q-2 0-2-2m18 6h-6v3h6",
} as const;

function Icon({ k }: { k: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[k]} />
    </svg>
  );
}

const money = (n: number) => "LKR " + n.toLocaleString("en-US");

/** Illustrative figures per period: [ad spend, sales, orders, leads, messages] */
const DATA: Record<number, [number, number, number, number, number]> = {
  30: [50000, 300000, 120, 250, 400],
  14: [24000, 120000, 48, 120, 192],
  7: [10000, 45000, 18, 50, 80],
};
const SHAPE = [0.06, 0.095, 0.08, 0.16, 0.21, 0.19, 0.15, 0.21, 0.22, 0.31, 0.34, 0.43, 0.39, 0.35, 0.36, 0.31, 0.39, 0.45, 0.51, 0.48, 0.56, 0.67, 0.71, 0.65, 0.62, 0.67, 0.73, 0.82, 0.86, 1];
const METRICS = ["Online sales", "Leads", "Messages"];

function drawWave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  for (const side of [0, 1]) {
    ctx.save();
    if (side) { ctx.translate(w, 0); ctx.scale(-1, 1); }
    const end = w * 0.51;
    for (let row = 0; row < 55; row++) {
      const t = row / 54;
      for (let x = 0; x < end; x += 4.6) {
        const p = x / end;
        const y = h * (0.18 + 0.57 * p + 0.14 * Math.sin(p * 7 + side * 0.85 + t * 2.1) + 0.39 * t + 0.04 * Math.sin(10 * p + t * 3));
        const alpha = (1 - p) ** 1.7 * (0.12 + 0.73 * Math.sin(t * 3.14) ** 2);
        ctx.fillStyle = "rgba(255,210,0," + alpha + ")";
        ctx.fillRect(x, y, 1.35, 1.35);
      }
    }
    ctx.restore();
  }
}

export function ProductionHero() {
  const wave = useRef<HTMLCanvasElement>(null);
  const graph = useRef<HTMLDivElement>(null);
  const [metric, setMetric] = useState(0);
  const [days, setDays] = useState(30);
  const [gw, setGw] = useState(0);
  const [tip, setTip] = useState<{ left: number; text: string } | null>(null);
  const [info, setInfo] = useState(false);

  const redraw = useCallback(() => {
    if (wave.current) drawWave(wave.current);
    if (graph.current) setGw(graph.current.clientWidth);
  }, []);
  useEffect(() => {
    redraw();
    window.addEventListener("resize", redraw);
    return () => window.removeEventListener("resize", redraw);
  }, [redraw]);

  const [cost, sales, orders, leads, messages] = DATA[days];
  const count = [orders, leads, messages][metric];
  const total = metric ? count : sales;
  const name = ["Sales revenue", "Leads", "Messages"][metric];
  const entries: [keyof typeof paths, string, string | number][] = [
    ["wallet", "Ad spend", money(cost)],
    [metric === 0 ? "chart" : metric === 1 ? "people" : "message", name, metric ? count : money(total)],
    metric ? ["target", "Cost per " + (metric === 1 ? "lead" : "message"), money(cost / count)] : ["bag", "Orders", count],
    metric ? ["chart", "Daily average", (count / days).toFixed(1)] : ["target", "ROAS", sales / cost + "x"],
  ];

  // Chart: same maths as production app.js
  const width = Math.max(gw - 46, 120), height = 170;
  const weights = Array.from({ length: days }, (_, i) => {
    let ratio = SHAPE[Math.round((i * 29) / (days - 1))];
    if (i < days - 1) ratio *= 1 + metric * 0.075 * Math.sin(i * 2);
    return ratio;
  });
  const sum = weights.reduce((a, b) => a + b);
  let cumulative = 0;
  const amounts = weights.map((weight) => {
    const before = Math.round(cumulative);
    cumulative += (weight * total) / sum;
    return Math.round(cumulative) - before;
  });
  const value = Math.max(...amounts);
  const coords = amounts.map((n, i) => [(i * (width - 10)) / (days - 1) + 3, height - (n / value) * 150, n]);
  let d = "M" + coords[0][0] + " " + coords[0][1];
  coords.slice(1).forEach(([x, y], i) => {
    const [px, py] = coords[i], mid = (x + px) / 2;
    d += " C" + mid + " " + py + " " + mid + " " + y + " " + x + " " + y;
  });
  const axis = (n: number) => (n >= 1000 ? +(n / 1000).toFixed(1) + "k" : n);
  const last = coords[coords.length - 1][0];
  const step = width < 480 ? Math.ceil(days / 3) : Math.ceil(days / 6);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left - 45;
    const i = Math.max(0, Math.min(days - 1, Math.round((x / (width - 10)) * (days - 1))));
    setTip({
      left: Math.max(0, Math.min(width - 100, coords[i][0] - 30)),
      text: "Day " + (i + 1) + " · " + (metric ? coords[i][2] : money(coords[i][2])),
    });
  };

  return (
    <section className="ph" aria-labelledby="hero-title">
      <canvas aria-hidden="true" className="ph-wave" ref={wave} />
      <div className="ph-wrap ph-intro">
        <h1 id="hero-title">
          Turn clicks into <span>customers.</span>
        </h1>
        <p className="ph-lead">
          We help businesses grow with better ads, creative content<br className="ph-br" /> and smarter marketing.
        </p>
        <div className="ph-actions">
          <Link className="ph-btn ph-primary" href="/book-a-meeting/">Book a strategy call</Link>
          <Link className="ph-btn ph-secondary" href="/services/">Explore services</Link>
        </div>

        <article className="ph-dash" id="hero-panel">
          <div className="ph-row">
            <div className="ph-perf">
              <span className="ph-symbol"><Icon k="chart" /></span> Campaign performance
            </div>
            <div className="ph-tabs">
              {METRICS.map((m, i) => (
                <button key={m} type="button" aria-pressed={metric === i} onClick={() => { setMetric(i); setInfo(false); }}>
                  {m}
                </button>
              ))}
            </div>
            <label className="ph-period">
              <Icon k="calendar" />
              <select aria-label="Campaign period" value={days} onChange={(e) => setDays(+e.target.value)}>
                <option value="30">Last 30 days</option>
                <option value="14">Last 14 days</option>
                <option value="7">Last 7 days</option>
              </select>
            </label>
          </div>
          <div className="ph-note">Illustrative campaign example · Daily results</div>
          <div className="ph-stats" aria-live="polite">
            {entries.map(([k, title, n], i) => (
              <div key={title}>
                <span>
                  <Icon k={k} /> {title}
                  {i === 3 && !metric && (
                    <button type="button" className="ph-info" aria-label="About return on ad spend" aria-expanded={info} onClick={() => setInfo((v) => !v)}>
                      ?
                    </button>
                  )}
                </span>
                <strong>{n}</strong>
                {i === 3 && !metric && info && (
                  <p className="ph-pop" role="note">
                    Each LKR 1 spent on advertising generated LKR {sales / cost} in sales revenue in this example. Revenue is before costs, so it differs from profit.
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="ph-graph" ref={graph} onPointerMove={onMove} onPointerLeave={() => setTip(null)}>
            {gw > 0 && (
              <svg key={metric + "-" + days} width="100%" height="205" role="img" aria-label={`Illustrative daily ${name}, ending at ${value}`}>
                <defs>
                  <linearGradient id="ph-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="#ffd600" stopOpacity=".32" />
                    <stop offset="1" stopColor="#ffd600" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    <text x="1" y={174 - i * 50}>{axis(Math.round((i * value) / 3))}</text>
                    <path d={`M44 ${170 - i * 50}H${width + 43}`} stroke="#303030" strokeDasharray="4 5" />
                  </g>
                ))}
                <g transform="translate(42 0)">
                  <path fill="url(#ph-fill)" d={`${d} L${last} 170H3Z`} />
                  <path d={d} fill="none" stroke="#ffd600" strokeWidth="3" />
                  <circle cx={last} cy="20" r="10" fill="#ffd60044" />
                  <circle cx={last} cy="20" r="5" fill="#ffd600" />
                  {coords.map(([x], i) =>
                    i === days - 1 || (i % step === 0 && i < days - 2) ? (
                      <text key={i} x={x} y="198" textAnchor={!i ? "start" : i === days - 1 ? "end" : "middle"}>
                        Day {i + 1}
                      </text>
                    ) : null,
                  )}
                </g>
              </svg>
            )}
            {tip && <output style={{ left: tip.left }}>{tip.text}</output>}
          </div>
        </article>
      </div>
    </section>
  );
}
