"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { getService } from "@/data/services";
import { flags } from "@/config/site";
import { business } from "@/data/business";
import { buttonClass, Arrow } from "@/components/ui/Button";
import { Field, fieldProps, DemoNotice, countries, validateEmail, validatePhone, makeRef, saveSession } from "./Field";
import { Glyph } from "@/components/visuals/Glyph";
import type { Visual } from "@/data/services";
import { cn } from "@/lib/cn";
import { go as navigate } from "@/lib/nav";
import Link from "@/lib/AppLink";

/** Service options exactly as listed in the PDF (p.26). */
const interests: { id: string; label: string; visual: Visual; slug?: string; tiers?: boolean }[] = [
  { id: "ecommerce", label: "eCommerce", visual: "cart", slug: "ecommerce-sales-ads", tiers: true },
  { id: "leads", label: "Lead generation", visual: "funnel", slug: "lead-generation-ads", tiers: true },
  { id: "whatsapp", label: "WhatsApp", visual: "chat", slug: "whatsapp-message-ads", tiers: true },
  { id: "instagram", label: "Instagram DM", visual: "dm", slug: "instagram-dm-ads", tiers: true },
  { id: "google", label: "Google Ads", visual: "search", slug: "google-ads-management" },
  { id: "smm", label: "Social media management", visual: "posts", slug: "social-media-management" },
  { id: "other", label: "Custom / other", visual: "mentor" },
];

const budgets = ["Not sure yet", "Under LKR 50,000", "LKR 50,000 – 150,000", "LKR 150,000 – 500,000", "Over LKR 500,000"];

// Proposed availability (Asia/Colombo). Real availability comes from the calendar in Phase 05.
const SLOTS = ["10:00", "11:30", "14:00", "15:30", "17:00"];
const TZ = business.timezone;
const COLOMBO_OFFSET_MIN = 330; // UTC+05:30, no daylight saving

type Day = { key: string; y: number; m: number; d: number; dow: number };

function colomboToday(): Day {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const y = get("year"), m = get("month"), d = get("day");
  return { key: `${y}-${m}-${d}`, y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
function addDays(day: Day, n: number): Day {
  const dt = new Date(Date.UTC(day.y, day.m - 1, day.d + n));
  const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, d = dt.getUTCDate();
  return { key: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, y, m, d, dow: dt.getUTCDay() };
}
function slotInstant(day: Day, hhmm: string) {
  const [h, mi] = hhmm.split(":").map(Number);
  return new Date(Date.UTC(day.y, day.m - 1, day.d, h, mi) - COLOMBO_OFFSET_MIN * 60000);
}
/** Deterministic demo "already booked" slots, to show double-booking prevention. */
function demoBooked(day: Day, slot: string) {
  let h = 0;
  for (const c of day.key + slot) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 4 === 0;
}

const steps = ["Service", "Goal", "Date & time", "Your details", "Confirm"];

export type BookingSnapshot = {
  ref: string;
  interest: string;
  tier?: string;
  startISO: string;
  durationMin: number;
  name: string;
  email: string;
  status: "pending" | "confirmed";
};

export function BookingFlow() {
  const params = useSearchParams();
  const router = useRouter();
  const top = useRef<HTMLDivElement>(null);

  const preSlug = params.get("service");
  const preInterest = interests.find((i) => i.slug && i.slug === preSlug)?.id ?? (preSlug ? "other" : params.get("interest") === "unsure" ? "other" : "");
  const preTier = params.get("tier");

  const [step, setStep] = useState(0);
  const [interest, setInterest] = useState(preInterest);
  const [tier, setTier] = useState(preTier && ["starter", "growth", "scale"].includes(preTier) ? preTier : "unsure");
  const [goal, setGoal] = useState(preSlug && !interests.some((i) => i.slug === preSlug) ? `I'm interested in ${getService(preSlug)?.name ?? "a custom service"}.` : "");
  const [budget, setBudget] = useState(budgets[0]);
  const [dayKey, setDayKey] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [contact, setContact] = useState({ name: "", brand: "", email: "", phone: "", country: "Sri Lanka", website: "", notes: "", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [localTz, setLocalTz] = useState<string>(TZ);
  const [showLocal, setShowLocal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      setLocalTz(Intl.DateTimeFormat().resolvedOptions().timeZone || TZ);
    } catch {}
  }, []);

  const days = useMemo(() => {
    const today = colomboToday();
    return Array.from({ length: 21 }, (_, i) => addDays(today, i + 1));
  }, []);
  const day = days.find((d) => d.key === dayKey) ?? null;
  const viewTz = showLocal ? localTz : TZ;
  const fmtTime = (dt: Date) => new Intl.DateTimeFormat("en-GB", { timeZone: viewTz, hour: "2-digit", minute: "2-digit", hour12: true }).format(dt);
  const fmtDay = (dt: Date) => new Intl.DateTimeFormat("en-GB", { timeZone: viewTz, weekday: "long", day: "numeric", month: "long" }).format(dt);
  const chosen = interests.find((i) => i.id === interest);

  const go = (n: number) => {
    setStep(n);
    setErrors({});
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  function next() {
    const e: Record<string, string> = {};
    if (step === 0 && !interest) e.interest = "Choose what you'd like to discuss.";
    if (step === 1 && goal.trim().length < 10) e.goal = "Tell us a little about your goal (at least a sentence).";
    if (step === 2 && (!day || !slot)) e.slot = "Choose a date and an available time.";
    if (step === 3) {
      if (!contact.name.trim()) e.name = "Enter your name.";
      if (!contact.brand.trim()) e.brand = "Enter your business or brand name.";
      if (!validateEmail(contact.email)) e.email = "Enter a valid email address.";
      if (!validatePhone(contact.phone)) e.phone = "Include your country code, like +94 77 123 4567.";
      if (!contact.consent) e.consent = "Please agree so we can contact you about this meeting.";
    }
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    go(step + 1);
  }

  function confirm() {
    if (submitting || !day || !slot) return;
    setSubmitting(true);
    const ref = makeRef("MTG");
    const snap: BookingSnapshot = {
      ref,
      interest: chosen?.label ?? "Other",
      tier: chosen?.tiers && tier !== "unsure" ? tier : undefined,
      startISO: slotInstant(day, slot).toISOString(),
      durationMin: 30,
      name: contact.name,
      email: contact.email,
      // Phase 05: only "confirmed" after the calendar reservation succeeds.
      status: flags.liveCalendar ? "confirmed" : "pending",
    };
    saveSession(`booking:${ref}`, snap);
    setTimeout(() => navigate(router, `/book-a-meeting/confirmation/?ref=${ref}`), 500);
  }

  const setC = (k: keyof typeof contact) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setContact((c) => ({ ...c, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  return (
    <div ref={top} className="scroll-mt-28">
      {/* Progress */}
      <ol className="flex gap-2" aria-label="Booking steps">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <button
              type="button"
              disabled={i > step}
              onClick={() => i < step && go(i)}
              aria-current={i === step ? "step" : undefined}
              className="group w-full text-left disabled:cursor-default"
            >
              <span className={cn("block h-1.5 rounded-full transition-colors duration-300", i <= step ? "bg-brand" : "bg-white/10")} />
              <span className={cn("mt-2 hidden text-[13px] font-medium sm:block", i === step ? "text-paper" : "text-muted")}>{i + 1}. {s}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[14px] text-muted sm:hidden">Step {step + 1} of 5 · {steps[step]}</p>

      <div className="mt-8 rounded-[26px] border border-line bg-surface p-5 sm:p-8">
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-[1.5rem] font-bold text-paper">What would you like to discuss?</legend>
            <div id="interest" tabIndex={-1} role="radiogroup" aria-label="Service interest" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {interests.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  role="radio"
                  aria-checked={interest === i.id}
                  onClick={() => setInterest(i.id)}
                  className={cn(
                    "flex min-h-[104px] flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-colors duration-200",
                    interest === i.id ? "border-brand bg-brand text-ink" : "border-line text-paper hover:border-white/30",
                  )}
                >
                  <Glyph name={i.visual} className="size-6" />
                  <span className="font-semibold leading-tight">{i.label}</span>
                </button>
              ))}
            </div>
            {errors.interest && <p role="alert" className="mt-3 text-[14px] font-medium text-[#ff8a7a]">{errors.interest}</p>}
            {chosen?.tiers && (
              <div className="mt-6">
                <p className="text-[15px] font-medium text-paper">Package you&apos;re considering</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["unsure", "starter", "growth", "scale"].map((t) => (
                    <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(t)} className={cn("min-h-11 rounded-full border px-4 text-[15px] font-medium capitalize", tier === t ? "border-brand bg-brand text-ink" : "border-line text-body hover:text-paper")}>
                      {t === "unsure" ? "Not sure yet" : t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid gap-6">
            <h2 className="font-display text-[1.5rem] font-bold">Tell us about your goal.</h2>
            <Field id="goal" label="What do you want to achieve?" required error={errors.goal} hint="For example: “More online orders for our clothing store.”">
              <textarea {...fieldProps("goal", errors.goal, "x")} rows={4} value={goal} onChange={(e) => setGoal(e.target.value)} />
            </Field>
            <Field id="budget" label="Estimated monthly advertising budget">
              <select {...fieldProps("budget")} value={budget} onChange={(e) => setBudget(e.target.value)}>
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[1.5rem] font-bold">Pick a time.</h2>
              <div className="flex items-center gap-2 text-[14px]">
                <span className="text-muted">Times in</span>
                <button type="button" onClick={() => setShowLocal(false)} aria-pressed={!showLocal} className={cn("min-h-10 rounded-full border px-3", !showLocal ? "border-brand text-brand" : "border-line text-muted")}>Sri Lanka</button>
                {localTz !== TZ && (
                  <button type="button" onClick={() => setShowLocal(true)} aria-pressed={showLocal} className={cn("min-h-10 rounded-full border px-3", showLocal ? "border-brand text-brand" : "border-line text-muted")}>
                    {localTz.split("/").pop()?.replace(/_/g, " ")}
                  </button>
                )}
              </div>
            </div>
            <p className="mt-1 text-[14px] text-muted">Video call · {viewTz}</p>

            <div className="no-scrollbar -mx-1 mt-6 flex snap-x gap-2 overflow-x-auto px-1 pb-2" role="listbox" aria-label="Available dates">
              {days.map((d) => {
                const closed = d.dow === 0;
                const dt = new Date(Date.UTC(d.y, d.m - 1, d.d));
                return (
                  <button
                    key={d.key}
                    type="button"
                    role="option"
                    aria-selected={dayKey === d.key}
                    disabled={closed}
                    onClick={() => {
                      setDayKey(d.key);
                      setSlot(null);
                    }}
                    className={cn(
                      "flex min-h-[76px] w-[68px] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-30",
                      dayKey === d.key ? "border-brand bg-brand text-ink" : "border-line text-paper hover:border-white/30",
                    )}
                  >
                    <span className="text-[12px] font-medium opacity-70">{dt.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}</span>
                    <span className="font-display text-[1.35rem] font-bold">{d.d}</span>
                    <span className="text-[11px] opacity-70">{dt.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" })}</span>
                  </button>
                );
              })}
            </div>

            {day ? (
              <div className="mt-6">
                <p className="text-[15px] text-paper">{fmtDay(slotInstant(day, SLOTS[0]))}</p>
                <div id="slot" tabIndex={-1} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {SLOTS.map((s) => {
                    const booked = demoBooked(day, s);
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={booked}
                        aria-pressed={slot === s}
                        onClick={() => setSlot(s)}
                        className={cn(
                          "min-h-12 rounded-xl border text-[15px] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:line-through disabled:opacity-35",
                          slot === s ? "border-brand bg-brand text-ink" : "border-line text-paper hover:border-white/30",
                        )}
                      >
                        {fmtTime(slotInstant(day, s))}
                        <span className="sr-only">{booked ? " (unavailable)" : ""}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p id="slot" tabIndex={-1} className="mt-6 rounded-xl border border-dashed border-line p-4 text-[15px] text-muted">Choose a date to see available times. Sundays are closed.</p>
            )}
            {errors.slot && <p role="alert" className="mt-3 text-[14px] font-medium text-[#ff8a7a]">{errors.slot}</p>}
            {!flags.liveCalendar && <p className="mt-4 text-[13px] text-muted">Demo availability. Live calendar times connect in a later phase.</p>}
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <h2 className="font-display text-[1.5rem] font-bold sm:col-span-2">Your details.</h2>
            <Field id="name" label="Name" required error={errors.name}><input {...fieldProps("name", errors.name)} value={contact.name} onChange={setC("name")} autoComplete="name" /></Field>
            <Field id="brand" label="Business / brand" required error={errors.brand}><input {...fieldProps("brand", errors.brand)} value={contact.brand} onChange={setC("brand")} autoComplete="organization" /></Field>
            <Field id="email" label="Email" required error={errors.email}><input {...fieldProps("email", errors.email)} type="email" value={contact.email} onChange={setC("email")} autoComplete="email" /></Field>
            <Field id="phone" label="WhatsApp / phone" required error={errors.phone}><input {...fieldProps("phone", errors.phone)} type="tel" placeholder="+94 77 123 4567" value={contact.phone} onChange={setC("phone")} autoComplete="tel" /></Field>
            <Field id="country" label="Country" required>
              <select {...fieldProps("country")} value={contact.country} onChange={setC("country")}>{countries.map((c) => <option key={c}>{c}</option>)}</select>
            </Field>
            <Field id="website" label="Website or social link"><input {...fieldProps("website")} type="url" placeholder="https://" value={contact.website} onChange={setC("website")} /></Field>
            <Field id="notes" label="Anything else?" className="sm:col-span-2"><textarea {...fieldProps("notes")} rows={3} value={contact.notes} onChange={setC("notes")} /></Field>
            <div className="sm:col-span-2">
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] text-body">
                <input id="consent" type="checkbox" className="mt-1 size-5 accent-[#FFD600]" checked={contact.consent} onChange={setC("consent")} aria-invalid={errors.consent ? true : undefined} />
                <span>I agree that CHAJEE may use these details to arrange this meeting, as described in the <Link href="/privacy-policy/" className="text-paper underline decoration-brand underline-offset-4">Privacy policy</Link>.</span>
              </label>
              {errors.consent && <p role="alert" className="mt-2 text-[14px] font-medium text-[#ff8a7a]">{errors.consent}</p>}
            </div>
          </div>
        )}

        {step === 4 && day && slot && (
          <div>
            <h2 className="font-display text-[1.5rem] font-bold">Check and confirm.</h2>
            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line">
              {[
                ["Topic", `${chosen?.label}${chosen?.tiers && tier !== "unsure" ? ` · ${tier[0].toUpperCase()}${tier.slice(1)}` : ""}`, 0],
                ["Goal", goal, 1],
                ["Ad budget", budget, 1],
                ["When", `${fmtDay(slotInstant(day, slot))}, ${fmtTime(slotInstant(day, slot))} (${viewTz})`, 2],
                ["Contact", `${contact.name} · ${contact.brand} · ${contact.email} · ${contact.phone}`, 3],
              ].map(([k, v, s]) => (
                <div key={k as string} className="flex flex-wrap items-start gap-x-6 gap-y-1 p-4">
                  <dt className="w-24 shrink-0 text-[14px] text-muted">{k}</dt>
                  <dd className="min-w-0 flex-1 break-words text-paper">{v}</dd>
                  <button type="button" onClick={() => go(s as number)} className="min-h-9 text-[14px] font-semibold text-brand hover:underline">Edit</button>
                </div>
              ))}
            </dl>
            {!flags.liveCalendar && <div className="mt-5"><DemoNotice>Demonstration booking. No calendar event, email or meeting link is created in this preview.</DemoNotice></div>}
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className={buttonClass("secondary", "md")}>Back</button>
          ) : <span />}
          {step < 4 ? (
            <button type="button" onClick={next} className={buttonClass("primary", "md")}>Continue <Arrow /></button>
          ) : (
            <button type="button" onClick={confirm} disabled={submitting} className={buttonClass("primary", "lg", "disabled:opacity-60")}>
              {submitting ? "Booking…" : "Confirm booking"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
