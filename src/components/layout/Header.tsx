"use client";

import Link from "@/lib/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { mainNav } from "./nav";
import { CurrencyToggle } from "./CurrencyToggle";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname().replace(/index\.html$/, "");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-x flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] p-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors duration-200",
                    isActive(item.href) ? "bg-white/[0.08] text-paper" : "text-muted hover:text-paper",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <CurrencyToggle className="max-md:hidden" />
          <Link href="/book-a-meeting/" className={buttonClass("primary", "sm", "max-sm:hidden")}>
            Book a meeting
          </Link>
          <Link href="/book-a-meeting/" className={buttonClass("primary", "sm", "px-3.5 sm:hidden")}>
            Book
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-line text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5" aria-hidden>
              <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity duration-200", open && "opacity-0")} />
              <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>
    </header>

      {/* Mobile drawer (outside <header>: its backdrop-filter would trap a fixed child) */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
          <ul className="flex flex-col">
            {[...mainNav, { label: "Book a meeting", href: "/book-a-meeting/" }].map((item, i) => (
              <li key={item.href} className="anim-rise border-b border-line" style={{ ["--d" as string]: `${i * 50}ms` }}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-center justify-between font-display text-[1.9rem] font-bold tracking-[-0.03em] text-paper"
                >
                  {item.label}
                  <span aria-hidden className="text-brand">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-[15px] text-muted">Currency</span>
            <CurrencyToggle />
          </div>
          <Link href="/book-a-meeting/" onClick={() => setOpen(false)} className={buttonClass("primary", "lg", "mt-auto w-full")}>
            Book a strategy call
          </Link>
        </nav>
      </div>
    </>
  );
}
