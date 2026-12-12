import { Suspense } from "react";
import { BookingFlow } from "@/components/forms/BookingFlow";
import { business } from "@/data/business";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a Strategy Call | CHAJEE Digital Marketing Sri Lanka",
  description: "Book a strategy call with CHAJEE to discuss your business goals, advertising requirements and the right marketing solution for your growth.",
  path: "/book-a-meeting/",
});

const topics = ["Your business and customers", "What you're doing today", "Goals, budget and timing", "The right package or plan"];

export default function BookPage() {
  return (
    <section className="relative overflow-x-clip pb-24 pt-10 sm:pt-14">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,0,0.10),transparent)]" />
      <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h1 className="anim-rise text-[clamp(2.4rem,1.6rem+3vw,4.2rem)] leading-[1] tracking-[-0.045em]">Let&apos;s talk about your <span className="text-brand">business.</span></h1>
          <p className="text-lead mt-5 text-muted">A strategy call about your goals. No jargon, no pressure.</p>
          <ul className="mt-8 space-y-3">
            {topics.map((t, i) => (
              <li key={t} className="flex items-center gap-3 text-paper">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-brand/40 font-display text-[14px] font-bold text-brand">{i + 1}</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-line p-5 text-[15px]">
            <p className="text-muted">Prefer to message?</p>
            <a href={business.contact.whatsapp.href} className="mt-1 inline-flex min-h-11 items-center font-semibold text-paper hover:text-brand" rel="noopener" target="_blank">WhatsApp {business.contact.whatsapp.display}</a>
            <br />
            <a href={`mailto:${business.contact.email}`} className="inline-flex min-h-11 items-center font-semibold text-paper hover:text-brand">{business.contact.email}</a>
          </div>
        </div>
        <div className="lg:col-span-8" data-no-pill>
          <Suspense fallback={<p className="text-muted">Loading booking…</p>}>
            <BookingFlow />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
