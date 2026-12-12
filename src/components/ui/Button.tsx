import Link from "@/lib/AppLink";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "dark" | "outline-dark" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-[14px] font-semibold tracking-[-0.01em] transition-[background,color,border-color,transform] duration-200 ease-out active:scale-[0.98] select-none whitespace-nowrap";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-[#ffe03d]",
  secondary: "border border-white/15 text-paper hover:border-white/40 hover:bg-white/[0.04]",
  dark: "bg-ink text-paper hover:bg-[#262626]",
  "outline-dark": "border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.04]",
  ghost: "text-paper hover:text-brand",
};
const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-[15px]",
  md: "min-h-12 px-5 text-[15px]",
  lg: "min-h-14 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: { href: string; variant?: Variant; size?: Size; className?: string; children: React.ReactNode } & Omit<
  React.ComponentProps<typeof Link>,
  "href" | "className"
>) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={cn("size-4 transition-transform duration-200 group-hover:translate-x-0.5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
