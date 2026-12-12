"use client";

import { useCurrency } from "@/lib/currency";
import { cn } from "@/lib/cn";
import type { Currency } from "@/data/pricing";

export function CurrencyToggle({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const { currency, setCurrency, usdEnabled } = useCurrency();
  const opts: Currency[] = ["LKR", "USD"];
  return (
    <div
      role="radiogroup"
      aria-label="Currency"
      className={cn(
        "inline-flex rounded-[12px] border p-1",
        tone === "dark" ? "border-line bg-ink-2" : "border-ink/15 bg-paper",
        className,
      )}
    >
      {opts.map((c) => {
        const active = currency === c;
        const disabled = c === "USD" && !usdEnabled;
        return (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            title={disabled ? "International pricing coming soon" : undefined}
            onClick={() => setCurrency(c)}
            className={cn(
              "min-h-9 min-w-12 rounded-[9px] px-2.5 text-[13px] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40",
              active
                ? "bg-brand text-ink"
                : tone === "dark"
                  ? "text-muted hover:text-paper"
                  : "text-ink-soft hover:text-ink",
            )}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
