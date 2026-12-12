"use client";

import Link from "@/lib/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Mobile-only floating booking pill. Appears after the hero, hides whenever an
 * element marked [data-no-pill] (forms, pricing, final CTA, footer) is visible.
 */
export function BookingPill() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(0);

  const hiddenRoute = pathname.startsWith("/book-a-meeting") || pathname.startsWith("/checkout") || pathname.startsWith("/request-a-quote");

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const targets = document.querySelectorAll("[data-no-pill]");
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size);
    });
    targets.forEach((t) => io.observe(t));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  if (hiddenRoute) return null;
  const show = pastHero && blocked === 0;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-[opacity,transform] duration-300 md:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
      aria-hidden={!show}
    >
      <Link
        href="/book-a-meeting/"
        tabIndex={show ? 0 : -1}
        className={cn(
          "flex min-h-13 items-center gap-3 rounded-full bg-brand py-2 pl-5 pr-2 font-semibold text-ink shadow-[0_10px_40px_-8px_rgba(0,0,0,0.7)]",
          show && "pointer-events-auto",
        )}
      >
        Book a strategy call
        <span className="grid size-9 place-items-center rounded-full bg-ink text-brand" aria-hidden>→</span>
      </Link>
    </div>
  );
}
