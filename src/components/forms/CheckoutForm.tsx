"use client";

import Link from "@/lib/AppLink";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { allFixedItems, findFixedItem, type FixedItem } from "@/data/pricing";
import { services } from "@/data/services";
import { flags } from "@/config/site";
import { useCurrency } from "@/lib/currency";
import { formatMoney } from "@/lib/format";
import { go } from "@/lib/nav";
import { CurrencyToggle } from "@/components/layout/CurrencyToggle";
import { buttonClass } from "@/components/ui/Button";
import { Field, fieldProps, DemoNotice, countries, validateEmail, validatePhone, makeRef, saveSession } from "./Field";
import { FileInput } from "./FileInput";

type Errors = Partial<Record<string, string>>;

function serviceForItem(item: FixedItem) {
  return services.find((s) => s.items?.some((i) => i.id === item.id));
}

export type OrderSnapshot = {
  ref: string;
  createdAt: string;
  item: { id: string; name: string; service: string };
  quantity: number;
  currency: "LKR" | "USD";
  unitPrice: number;
  total: number;
  receiptAttached: boolean;
  customer: { name: string; email: string };
};

export function CheckoutForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { currency } = useCurrency();
  const [itemId, setItemId] = useState(params.get("item") ?? "");
  const item = findFixedItem(itemId);
  const [qty, setQty] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [receipt, setReceipt] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const submittedRef = useRef(false); // duplicate submission guard

  const purchasable = useMemo(() => allFixedItems.filter((i) => i.price), []);
  const svc = item ? serviceForItem(item) : undefined;
  const unit = item?.price ? item.price[currency] : 0;
  const total = unit * qty;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittedRef.current) return;
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const errs: Errors = {};
    if (!item?.price) errs.item = "Choose a service to order.";
    if (!v("name")) errs.name = "Enter your full name.";
    if (!v("brand")) errs.brand = "Enter your business or brand name.";
    if (!validateEmail(v("email"))) errs.email = "Enter a valid email address, like name@business.lk.";
    if (!validatePhone(v("phone"))) errs.phone = "Include your country code, like +94 77 123 4567.";
    if (!v("country")) errs.country = "Select your country.";
    if (!v("requirements")) errs.requirements = "Tell us what you need so we can get started.";
    if (!fd.get("terms")) errs.terms = "Please accept the terms to place your order.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(first === "item" ? "item" : first)?.focus();
      return;
    }
    submittedRef.current = true;
    setSubmitting(true);
    const ref = makeRef("CHJ");
    const snap: OrderSnapshot = {
      ref,
      createdAt: new Date().toISOString(),
      item: { id: item!.id, name: item!.name, service: svc?.name ?? "" },
      quantity: qty,
      currency,
      unitPrice: unit,
      total,
      receiptAttached: receipt.length > 0,
      customer: { name: v("name"), email: v("email") },
    };
    saveSession(`order:${ref}`, snap);
    // Phase 04: POST to the orders API (idempotency key = ref), store receipt privately, email customer + admin.
    setTimeout(() => go(router, `/checkout/confirmation/?ref=${ref}`), 600);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      {/* Summary (first on mobile) */}
      <div className="lg:order-2 lg:col-span-5">
        <div className="space-y-4 lg:sticky lg:top-28">
          <section aria-labelledby="sum-title" className="rounded-[24px] border border-line bg-surface p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="sum-title" className="font-display text-[1.2rem] font-bold">Your order</h2>
              <CurrencyToggle />
            </div>
            <div className="mt-5">
              <label htmlFor="item" className="text-[15px] font-medium text-paper">Service</label>
              <select
                id="item"
                className="field mt-2"
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                aria-invalid={errors.item ? true : undefined}
                aria-describedby={errors.item ? "item-error" : undefined}
              >
                <option value="">Choose a service…</option>
                {services.filter((s) => s.items?.some((i) => i.price)).map((s) => (
                  <optgroup key={s.slug} label={s.name}>
                    {purchasable.filter((i) => s.items!.some((x) => x.id === i.id)).map((i) => (
                      <option key={i.id} value={i.id}>{i.name}{i.detail ? ` (${i.detail})` : ""}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.item && <p id="item-error" role="alert" className="mt-2 text-[14px] font-medium text-[#ff8a7a]">{errors.item}</p>}
            </div>

            {item?.price && (
              <>
                <p className="mt-3 text-[14px] text-muted">{svc?.name}{item.ads ? ` · ${item.ads} ads · 14 days` : ""}</p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-[15px] text-paper">Quantity</span>
                  <div className="flex items-center rounded-xl border border-line">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center text-[1.2rem] text-paper disabled:opacity-30" disabled={qty <= 1}>−</button>
                    <output aria-live="polite" className="w-10 text-center font-semibold text-paper">{qty}</output>
                    <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(50, q + 1))} className="grid size-11 place-items-center text-[1.2rem] text-paper">+</button>
                  </div>
                </div>
                <dl className="mt-5 space-y-2 border-t border-line pt-5 text-[15px]">
                  <div className="flex justify-between"><dt className="text-muted">Unit price</dt><dd className="text-paper">{formatMoney(unit, currency)}</dd></div>
                  <div className="flex justify-between"><dt className="text-muted">Quantity</dt><dd className="text-paper">× {qty}</dd></div>
                  <div className="flex items-baseline justify-between pt-2"><dt className="font-semibold text-paper">Total</dt><dd className="font-display text-[1.8rem] font-extrabold text-brand">{formatMoney(total, currency)}</dd></div>
                </dl>
                {svc?.category.includes("ads") && <p className="mt-3 text-[13px] text-muted">Advertising budget is separate and not included.</p>}
              </>
            )}
          </section>

          <section aria-labelledby="pay-title" className="rounded-[24px] border border-line bg-surface p-6">
            <h2 id="pay-title" className="font-display text-[1.2rem] font-bold">Payment method: bank transfer</h2>
            <p className="mt-2 text-[15px] text-body">Transfer the total amount using the bank details provided and upload your payment receipt. Your order will be reviewed once payment is verified.</p>
            {flags.bankDetailsApproved ? null : (
              <div className="mt-4 rounded-xl border border-dashed border-white/20 p-4 text-[14px] text-muted">
                {currency === "LKR" ? "Sri Lankan" : "International"} bank account details will appear here once approved by CHAJEE.
              </div>
            )}
            <div className="mt-5">
              <p className="mb-2 text-[15px] font-medium text-paper">Payment receipt <span className="text-[13px] font-normal text-muted">(you can also send it later)</span></p>
              <FileInput id="receipt" accept="image/*,application/pdf" label="Upload receipt" hint="JPG, PNG or PDF · kept private" onChange={setReceipt} />
              <p className="mt-2 text-[13px] text-muted">Uploading a receipt does not confirm payment. Our team verifies every transfer manually.</p>
            </div>
          </section>
        </div>
      </div>

      {/* Details form */}
      <div className="space-y-6 lg:order-1 lg:col-span-7">
        {!flags.liveOrders && <DemoNotice>Demonstration checkout. No order is sent, no file is uploaded and no payment is processed in this preview.</DemoNotice>}

        <fieldset className="rounded-[24px] border border-line p-6">
          <legend className="px-2 font-display text-[1.15rem] font-bold text-paper">Your details</legend>
          <div className="mt-2 grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" required error={errors.name}><input {...fieldProps("name", errors.name)} autoComplete="name" /></Field>
            <Field id="brand" label="Business / brand" required error={errors.brand}><input {...fieldProps("brand", errors.brand)} autoComplete="organization" /></Field>
            <Field id="email" label="Email" required error={errors.email}><input {...fieldProps("email", errors.email)} type="email" autoComplete="email" inputMode="email" /></Field>
            <Field id="phone" label="Phone / WhatsApp" required error={errors.phone} hint="With country code"><input {...fieldProps("phone", errors.phone, "With country code")} type="tel" autoComplete="tel" placeholder="+94 77 123 4567" /></Field>
            <Field id="country" label="Country" required error={errors.country}>
              <select {...fieldProps("country", errors.country)} defaultValue="Sri Lanka">
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field id="website" label="Website or social link"><input {...fieldProps("website")} type="url" inputMode="url" placeholder="https://" /></Field>
          </div>
        </fieldset>

        <fieldset className="rounded-[24px] border border-line p-6">
          <legend className="px-2 font-display text-[1.15rem] font-bold text-paper">Project brief</legend>
          <div className="mt-2 grid gap-5">
            <Field id="requirements" label="What do you need?" required error={errors.requirements} hint="Product, offer, audience, sizes, deadlines — anything that helps.">
              <textarea {...fieldProps("requirements", errors.requirements, "Product, offer, audience, sizes, deadlines — anything that helps.")} rows={5} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[15px] font-medium text-paper">Assets <span className="text-[13px] font-normal text-muted">(optional)</span></p>
                <FileInput id="assets" multiple label="Upload logo, photos, files" hint="Up to 10 files" onChange={() => {}} />
              </div>
              <Field id="assetLink" label="Or share a link"><input {...fieldProps("assetLink")} type="url" placeholder="Google Drive, Dropbox…" /></Field>
            </div>
            <p className="text-[14px] text-muted">We will never ask for your passwords. Account access is given through partner requests.</p>
          </div>
        </fieldset>

        <div className="rounded-[24px] border border-line p-6">
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] text-body">
            <input type="checkbox" name="terms" id="terms" className="mt-1 size-5 accent-[#FFD600]" aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? "terms-error" : undefined} />
            <span>
              I agree to the <Link href="/terms-and-conditions/" className="text-paper underline decoration-brand underline-offset-4">Terms & conditions</Link> and <Link href="/refund-policy/" className="text-paper underline decoration-brand underline-offset-4">Refund policy</Link>, and understand my order starts after payment is verified.
            </span>
          </label>
          {errors.terms && <p id="terms-error" role="alert" className="mt-2 text-[14px] font-medium text-[#ff8a7a]">{errors.terms}</p>}
          <button type="submit" disabled={submitting} className={buttonClass("primary", "lg", "mt-6 w-full disabled:opacity-60")}>
            {submitting ? "Submitting…" : `Submit order${item?.price ? ` · ${formatMoney(total, currency)}` : ""}`}
          </button>
        </div>
      </div>
    </form>
  );
}
