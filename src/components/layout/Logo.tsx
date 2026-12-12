import Link from "@/lib/AppLink";
import { cn } from "@/lib/cn";

/**
 * Typographic wordmark used until the official CHAJEE logo file is supplied.
 * Replace the inner markup with the approved SVG logo.
 */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="CHAJEE home" className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className="grid size-8 place-items-center rounded-[9px] bg-brand">
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="#0b0b0b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 14.5 8 9.5l3 3 5.5-7" />
        </svg>
      </span>
      <span className={cn("font-display text-[1.3rem] font-extrabold tracking-[-0.04em]", tone === "light" ? "text-paper" : "text-ink")}>
        CHAJEE
      </span>
    </Link>
  );
}
