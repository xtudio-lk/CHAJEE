import type { Currency, Price } from "@/data/pricing";

export function formatMoney(amount: number, currency: Currency) {
  return currency === "LKR"
    ? `LKR ${amount.toLocaleString("en-US")}`
    : `USD ${amount.toLocaleString("en-US")}`;
}

export function formatPrice(price: Price, currency: Currency) {
  return formatMoney(price[currency], currency);
}

/** Compact form for charts and tight spaces: LKR 60K / $250 */
export function formatShort(price: Price, currency: Currency) {
  if (currency === "USD") return `$${price.USD.toLocaleString("en-US")}`;
  const v = price.LKR;
  return v >= 1000 ? `LKR ${(v / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}K` : `LKR ${v}`;
}

export function formatNumber(n: number) {
  return n.toLocaleString("en-US");
}
