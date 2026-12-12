"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import Link from "@/lib/AppLink";
import { services, getService } from "@/data/services";
import { findFixedItem } from "@/data/pricing";
import { buttonClass } from "@/components/ui/Button";
import { Field, fieldProps, DemoNotice, countries, validateEmail, validatePhone, makeRef } from "./Field";

export function QuoteForm() {
  const params = useSearchParams();
  const pre = getService(params.get("service") ?? "");
  const item = findFixedItem(params.get("item"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const sent = useRef(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sent.current) return;
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const errs: Record<string, string> = {};
    if (!v("service")) errs.service = "Choose a service.";
    if (v("details").length < 10) errs.details = "Describe what you need in a sentence or two.";
    if (!v("name")) errs.name = "Enter your name.";
    if (!validateEmail(v("email"))) errs.email = "Enter a valid email address.";
    if (!validatePhone(v("phone"))) errs.phone = "Include your country code, like +94 77 123 4567.";
    setErrors(errs);
    if (Object.keys(errs).length) return document.getElementById(Object.keys(errs)[0])?.focus();
    sent.current = true;
    setDone(makeRef("QTE"));
  }

  if (done)
    return (
      <div className="rounded-[26px] border border-line bg-surface p-8 text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand text-[1.5rem] text-ink">✓</span>
        <h2 className="mt-5 font-display text-[1.8rem] font-bold">Request received.</h2>
        <p className="mt-2 text-body">Reference <span className="font-semibold text-paper">{done}</span>. We&apos;ll reply with a proposal or a few questions.</p>
        <p className="mt-4 text-[14px] text-brand">Demo only: nothing was sent.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/book-a-meeting/" className={buttonClass("primary", "md")}>Book a call instead</Link>
          <Link href="/services/" className={buttonClass("secondary", "md")}>Back to services</Link>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <DemoNotice>Demonstration form. Quote requests are not sent in this preview.</DemoNotice>
      <div className="grid gap-5 rounded-[26px] border border-line p-6 sm:grid-cols-2">
        <Field id="service" label="Service" required error={errors.service} className="sm:col-span-2">
          <select {...fieldProps("service", errors.service)} defaultValue={pre?.slug ?? ""}>
            <option value="">Choose…</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        </Field>
        <Field id="details" label="What do you need?" required error={errors.details} className="sm:col-span-2">
          <textarea {...fieldProps("details", errors.details)} rows={5} defaultValue={item ? `${item.name}${item.detail ? ` (${item.detail})` : ""}: ` : ""} />
        </Field>
        <Field id="name" label="Name" required error={errors.name}><input {...fieldProps("name", errors.name)} autoComplete="name" /></Field>
        <Field id="brand" label="Business / brand"><input {...fieldProps("brand")} autoComplete="organization" /></Field>
        <Field id="email" label="Email" required error={errors.email}><input {...fieldProps("email", errors.email)} type="email" autoComplete="email" /></Field>
        <Field id="phone" label="WhatsApp / phone" required error={errors.phone}><input {...fieldProps("phone", errors.phone)} type="tel" placeholder="+94 77 123 4567" autoComplete="tel" /></Field>
        <Field id="country" label="Country" required>
          <select {...fieldProps("country")} defaultValue="Sri Lanka">{countries.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field id="timeline" label="When do you need it?"><input {...fieldProps("timeline")} placeholder="e.g. within 2 weeks" /></Field>
      </div>
      <button type="submit" className={buttonClass("primary", "lg", "w-full sm:w-auto sm:justify-self-start")}>Request a quote</button>
    </form>
  );
}
