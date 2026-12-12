import { findFixedItem, minPrice, monthlyPlans, type Currency, type Price } from "@/data/pricing";
import type { Service } from "@/data/services";
import { formatPrice } from "./format";

export type PriceSummary =
  | { kind: "monthly"; price: Price }
  | { kind: "fixed"; price: Price; exact: boolean }
  | { kind: "custom" }
  | { kind: "pending" };

export function priceSummary(service: Service, itemId?: string): PriceSummary {
  if (service.pricing === "monthly" && service.plan) return { kind: "monthly", price: monthlyPlans[service.plan].tiers[0].price };
  if (service.pricing === "fixed" && service.items) {
    const item = itemId ? findFixedItem(itemId) : null;
    if (item?.price) return { kind: "fixed", price: item.price, exact: true };
    const min = minPrice(service.items);
    if (min) return { kind: "fixed", price: min, exact: service.items.length === 1 };
  }
  if (service.pricing === "pending") return { kind: "pending" };
  return { kind: "custom" };
}

export function priceText(s: PriceSummary, currency: Currency) {
  switch (s.kind) {
    case "monthly":
      return { lead: "From", value: formatPrice(s.price, currency), unit: "/ month" };
    case "fixed":
      return { lead: s.exact ? "" : "From", value: formatPrice(s.price, currency), unit: "" };
    case "pending":
      return { lead: "", value: "Custom quote", unit: "" };
    default:
      return { lead: "", value: "Custom quote", unit: "" };
  }
}

/** The correct next action for a service, per the brief. */
export function serviceAction(service: Service, itemId?: string) {
  if (service.pricing === "monthly")
    return { label: "Book a strategy call", href: `/book-a-meeting/?service=${service.slug}` };
  if (service.pricing === "fixed") {
    const id = itemId ?? (service.items?.length === 1 ? service.items[0].id : undefined);
    return id
      ? { label: "Order now", href: `/checkout/?item=${id}` }
      : { label: "View options", href: `/services/${service.slug}/#options` };
  }
  return { label: "Request a quote", href: `/request-a-quote/?service=${service.slug}` };
}
