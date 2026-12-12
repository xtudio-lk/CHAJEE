import { ButtonLink, Arrow } from "@/components/ui/Button";
import { HeroDashboard } from "./HeroDashboard";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[52%] h-[520px] w-[min(1100px,120vw)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,0,0.16),rgba(255,214,0,0.04)_55%,transparent)] blur-2xl" />
        <div className="grid-fade absolute inset-x-0 top-0 h-[560px] opacity-50" />
      </div>

      <div className="container-x relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="anim-rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[14px] text-body">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden />
            Performance marketing & creative agency · Sri Lanka
          </p>
          <h1 id="hero-title" className="anim-rise text-hero mt-7 max-w-[14ch]" style={{ ["--d" as string]: "80ms" }}>
            <span className="text-sheen">Turn clicks into</span> <span className="text-brand">customers.</span>
          </h1>
          <p className="anim-rise text-lead mt-6 max-w-[40ch] text-body" style={{ ["--d" as string]: "160ms" }}>
            We help businesses grow with better ads, creative content and smarter marketing.
          </p>
          <div className="anim-rise mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ ["--d" as string]: "240ms" }}>
            <ButtonLink href="/book-a-meeting/" size="lg">
              Book a strategy call <Arrow />
            </ButtonLink>
            <ButtonLink href="/services/" variant="secondary" size="lg">
              Explore services
            </ButtonLink>
          </div>
        </div>

        <div className="anim-rise mt-16 lg:mt-20" style={{ ["--d" as string]: "360ms" }}>
          <HeroDashboard />
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}
