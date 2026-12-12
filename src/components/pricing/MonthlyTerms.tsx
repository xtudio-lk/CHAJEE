import { monthlyAgreementNote, monthlyTerms } from "@/data/pricing";
import { cn } from "@/lib/cn";

export function MonthlyTerms({ tone = "dark", full = false }: { tone?: "dark" | "light"; full?: boolean }) {
  return (
    <div className={cn("text-[15px]", tone === "dark" ? "text-body" : "text-ink-soft")}>
      <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {monthlyTerms.map((t) => (
          <li key={t} className="flex gap-2.5">
            <svg aria-hidden viewBox="0 0 20 20" className="mt-[3px] size-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7.5" /><path d="M10 6.5v4M10 13.5h.01" /></svg>
            {t}
          </li>
        ))}
      </ul>
      {full && <p className="mt-4 text-[14px] opacity-80">{monthlyAgreementNote}</p>}
    </div>
  );
}
