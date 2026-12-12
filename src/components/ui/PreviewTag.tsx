import { isPreview } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Visible ONLY in preview builds. Marks placeholders, unverified figures and
 * copy awaiting approval. Renders nothing in public mode.
 */
export function PreviewTag({
  children = "Placeholder",
  className,
  tone = "dark",
}: {
  children?: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  if (!isPreview) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 font-sans text-[12px] font-medium leading-none tracking-normal",
        tone === "dark" ? "border-brand/60 bg-brand/10 text-brand" : "border-ink/40 bg-ink/5 text-ink",
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 12 12" className="size-3" fill="currentColor">
        <circle cx="6" cy="6" r="3" />
      </svg>
      {children}
    </span>
  );
}

/** Wraps a block that only exists in preview mode. */
export function PreviewOnly({ children }: { children: React.ReactNode }) {
  if (!isPreview) return null;
  return <>{children}</>;
}
