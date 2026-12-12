import Link from "@/lib/AppLink";

/** Closing yellow band, copied from the production build (section.yellow in CHAJEE-source.zip). */
export function FinalCta({ title = "Ready to grow your business?", text }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-title" className="bg-brand text-center text-[#101010]" data-no-pill>
      <div className="mx-auto w-[min(89%,1200px)] py-[60px] max-[620px]:w-[calc(100%-36px)] sm:py-24">
        <h2
          id="cta-title"
          className="mb-[34px] font-display text-[clamp(35px,4vw,56px)] font-bold leading-[1.1] tracking-[-0.05em] text-balance !text-[#101010]"
        >
          {title}
        </h2>
        {text && <p className="mx-auto -mt-4 mb-[30px] max-w-[46ch] text-[17px] leading-[1.65] text-[#454545]">{text}</p>}
        <div className="flex flex-wrap items-center justify-center gap-[9px] sm:gap-[14px]">
          <Link
            href="/book-a-meeting/"
            className="inline-flex min-h-[47px] items-center justify-center rounded-xl bg-black px-[15px] text-[14px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:min-h-[52px] sm:px-[25px] sm:text-[16px]"
          >
            Book a strategy call
          </Link>
          <Link
            href="/services/"
            className="inline-flex min-h-[47px] items-center justify-center rounded-xl border border-[#444] px-[15px] text-[14px] font-semibold text-[#101010] transition duration-200 hover:-translate-y-0.5 hover:border-[#888] sm:min-h-[52px] sm:px-[25px] sm:text-[16px]"
          >
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
