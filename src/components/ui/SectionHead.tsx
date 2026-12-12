import { cn } from "@/lib/cn";

export function SectionHead({
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
  id,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center mx-auto max-w-3xl",
        className,
      )}
      data-reveal
    >
      <h2 id={id} className={cn("text-h2 max-w-[18ch]", tone === "light" && "!text-ink")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("text-lead max-w-[46ch]", tone === "light" ? "text-ink-soft" : "text-muted")}>{intro}</p>
      )}
      {children}
    </div>
  );
}
