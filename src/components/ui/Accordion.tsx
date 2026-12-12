import { cn } from "@/lib/cn";

/** Native <details> accordion: accessible, works without JS. */
export function AccordionItem({
  q,
  children,
  tone = "dark",
  defaultOpen,
  name,
}: {
  q: React.ReactNode;
  children: React.ReactNode;
  tone?: "dark" | "light";
  defaultOpen?: boolean;
  name?: string;
}) {
  return (
    <details
      name={name}
      open={defaultOpen}
      className={cn("group border-b", tone === "dark" ? "border-line" : "border-ink/10")}
    >
      <summary
        className={cn(
          "flex min-h-16 items-center justify-between gap-6 py-5 font-display text-[1.125rem] font-semibold tracking-[-0.01em] sm:text-[1.3rem]",
          tone === "dark" ? "text-paper" : "text-ink",
        )}
      >
        <span>{q}</span>
        <span
          aria-hidden
          className={cn(
            "relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-200",
            tone === "dark" ? "border-line group-open:border-brand group-open:bg-brand" : "border-ink/15 group-open:bg-ink",
          )}
        >
          <span className={cn("absolute h-0.5 w-3.5 rounded", tone === "dark" ? "bg-paper group-open:bg-ink" : "bg-ink group-open:bg-paper")} />
          <span
            className={cn(
              "absolute h-3.5 w-0.5 rounded transition-transform duration-300 group-open:scale-y-0",
              tone === "dark" ? "bg-paper" : "bg-ink",
            )}
          />
        </span>
      </summary>
      <div className={cn("pb-6 pr-12 text-[1.0625rem] leading-relaxed", tone === "dark" ? "text-body" : "text-ink-soft")}>{children}</div>
    </details>
  );
}
