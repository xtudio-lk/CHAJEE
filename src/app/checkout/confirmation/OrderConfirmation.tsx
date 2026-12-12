"use client";

import Link from "@/lib/AppLink";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { readSession } from "@/components/forms/Field";
import type { OrderSnapshot } from "@/components/forms/CheckoutForm";
import { formatMoney } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { flags } from "@/config/site";

const statuses = ["Awaiting payment", "Receipt submitted", "Payment verified", "In progress", "Completed"];

export function OrderConfirmation() {
  const ref = useSearchParams().get("ref") ?? "";
  const [order, setOrder] = useState<OrderSnapshot | null | undefined>(undefined);
  useEffect(() => setOrder(readSession<OrderSnapshot>(`order:${ref}`)), [ref]);

  if (order === undefined) return <p className="text-center text-muted">Loading…</p>;
  if (!order)
    return (
      <div className="text-center">
        <h1 className="text-h2">We couldn&apos;t find that order.</h1>
        <p className="mt-3 text-muted">If you just placed an order, check your email for the confirmation.</p>
        <Link href="/services/" className={buttonClass("primary", "md", "mt-6")}>Browse services</Link>
      </div>
    );

  const current = order.receiptAttached ? 1 : 0;
  return (
    <div className="text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand text-ink anim-rise">
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="m5 12 5 5 9-10" /></svg>
      </span>
      <h1 className="anim-rise mt-6 text-[clamp(2.2rem,1.6rem+2.6vw,3.6rem)] tracking-[-0.045em]">Order received.</h1>
      <p className="mt-4 text-lead text-body">Thank you for choosing CHAJEE. Your order reference is</p>
      <p className="mt-2 inline-block rounded-xl border border-line bg-surface px-4 py-2 font-display text-[1.4rem] font-bold tracking-wide text-brand">{order.ref}</p>
      <p className="mx-auto mt-4 max-w-[46ch] text-body">We have received your submission and will contact you once payment is verified.</p>

      <div className="mt-10 rounded-[24px] border border-line bg-surface p-6 text-left">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-paper">{order.item.name} <span className="text-muted">· {order.item.service}</span></p>
          <p className="font-display text-[1.3rem] font-bold text-paper">{formatMoney(order.total, order.currency)}</p>
        </div>
        <p className="mt-1 text-[14px] text-muted">Qty {order.quantity} × {formatMoney(order.unitPrice, order.currency)} · price saved at time of order</p>
        <ol className="mt-6 grid grid-cols-5 gap-1.5" aria-label="Order status">
          {statuses.map((s, i) => (
            <li key={s} aria-current={i === current ? "step" : undefined}>
              <span className={`block h-1.5 rounded-full ${i <= current ? "bg-brand" : "bg-white/10"}`} />
              <span className={`mt-2 block text-[11px] leading-tight sm:text-[12px] ${i === current ? "font-semibold text-paper" : "text-muted"}`}>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-xl bg-white/[0.04] p-3 text-[14px] text-body">
          Status: <strong className="text-paper">{order.receiptAttached ? "Receipt submitted · pending payment verification" : "Awaiting payment"}</strong>. A receipt never marks an order as paid; our team verifies every transfer.
        </p>
      </div>
      {!flags.liveOrders && <p className="mt-4 text-[14px] text-brand">Demo only: no order was created and no email was sent.</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClass("secondary", "md")}>Back to home</Link>
        <Link href="/services/" className={buttonClass("primary", "md")}>Explore more services</Link>
      </div>
    </div>
  );
}
