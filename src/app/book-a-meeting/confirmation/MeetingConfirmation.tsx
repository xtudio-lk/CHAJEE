"use client";

import Link from "@/lib/AppLink";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { readSession } from "@/components/forms/Field";
import type { BookingSnapshot } from "@/components/forms/BookingFlow";
import { buttonClass } from "@/components/ui/Button";
import { isPreview } from "@/config/site";

export function MeetingConfirmation() {
  const ref = useSearchParams().get("ref") ?? "";
  const [b, setB] = useState<BookingSnapshot | null | undefined>(undefined);
  const [previewConfirmed, setPreviewConfirmed] = useState(false);
  useEffect(() => setB(readSession<BookingSnapshot>(`booking:${ref}`)), [ref]);

  if (b === undefined) return <p className="text-center text-muted">Loading…</p>;
  if (!b)
    return (
      <div className="text-center">
        <h1 className="text-h2">We couldn&apos;t find that booking.</h1>
        <Link href="/book-a-meeting/" className={buttonClass("primary", "md", "mt-6")}>Book a meeting</Link>
      </div>
    );

  const confirmed = b.status === "confirmed" || previewConfirmed;
  const start = new Date(b.startISO);
  const tz = "Asia/Colombo";
  const when = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(start);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true }).format(start);

  return (
    <div className="text-center">
      <span className={`anim-rise mx-auto grid size-16 place-items-center rounded-full ${confirmed ? "bg-brand text-ink" : "border-2 border-brand text-brand"}`}>
        {confirmed ? (
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="m5 12 5 5 9-10" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 2" /></svg>
        )}
      </span>
      <h1 className="anim-rise mt-6 text-[clamp(2.2rem,1.6rem+2.6vw,3.6rem)] tracking-[-0.045em]">{confirmed ? "Your meeting is booked." : "Request received."}</h1>
      <p className="mx-auto mt-4 max-w-[48ch] text-lead text-body">
        {confirmed
          ? "Thank you for scheduling a strategy call with CHAJEE. Your meeting details and joining link will be sent to your email. We look forward to discussing your business goals."
          : "Thank you. Your preferred time is held as pending. We'll confirm by email once it's reserved in our calendar."}
      </p>

      <div className="mt-10 rounded-[24px] border border-line bg-surface p-6 text-left">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div><dt className="text-[14px] text-muted">Date</dt><dd className="font-semibold text-paper">{when}</dd></div>
          <div><dt className="text-[14px] text-muted">Time</dt><dd className="font-semibold text-paper">{time} · Asia/Colombo</dd></div>
          <div><dt className="text-[14px] text-muted">Topic</dt><dd className="font-semibold capitalize text-paper">{b.interest}{b.tier ? ` · ${b.tier}` : ""}</dd></div>
          <div><dt className="text-[14px] text-muted">Reference</dt><dd className="font-semibold text-brand">{b.ref}</dd></div>
          <div className="sm:col-span-2">
            <dt className="text-[14px] text-muted">Joining link</dt>
            <dd className="font-semibold text-paper">{confirmed ? "Sent to your email with the calendar invite" : "Sent after confirmation"}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
          <button type="button" disabled className={buttonClass("secondary", "sm", "opacity-50")}>Reschedule</button>
          <button type="button" disabled className={buttonClass("secondary", "sm", "opacity-50")}>Cancel</button>
          <span className="self-center text-[13px] text-muted">Links arrive by email.</span>
        </div>
      </div>

      <p className="mt-4 text-[14px] text-brand">Demo only: no calendar event or email was created.</p>
      {isPreview && b.status !== "confirmed" && (
        <button type="button" onClick={() => setPreviewConfirmed((v) => !v)} className="mt-3 min-h-11 rounded-full border border-dashed border-brand/60 px-4 text-[13px] text-brand">
          Preview: show {previewConfirmed ? "pending" : "confirmed"} state
        </button>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClass("secondary", "md")}>Back to home</Link>
        <Link href="/services/" className={buttonClass("primary", "md")}>Explore services</Link>
      </div>
    </div>
  );
}
