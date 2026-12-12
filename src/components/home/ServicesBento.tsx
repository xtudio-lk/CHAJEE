import Link from "@/lib/AppLink";
import { ButtonLink, Arrow } from "@/components/ui/Button";
import {
  CompareSlider,
  DesignVisual,
  EcommerceVisual,
  LeadVisual,
  PerformanceVisual,
  SocialVisual,
  TrackingVisual,
  VideoVisual,
} from "./BentoVisuals";
import { cn } from "@/lib/cn";

type Tone = "brand" | "dark" | "light";
const tones: Record<Tone, string> = {
  brand: "on-brand bg-brand text-ink",
  dark: "border border-line bg-card text-paper",
  light: "on-light bg-paper text-ink",
};

function Card({
  tone,
  title,
  label,
  href,
  className,
  stretch = true,
  intro,
  children,
}: {
  intro?: React.ReactNode;
  tone: Tone;
  title: string;
  label: string;
  href: string;
  className?: string;
  /** whole card clickable (only when it has no inner controls) */
  stretch?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article data-reveal className={cn("group relative flex flex-col overflow-hidden rounded-[26px] p-6 sm:p-7", tones[tone], className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn("text-[14px] font-semibold", tone === "dark" ? "text-brand" : "text-ink/65")}>{label}</p>
          <h3 className={cn("text-h3 mt-1.5", tone !== "dark" && "!text-ink")}>
            <Link href={href} className={cn(stretch && "after:absolute after:inset-0 after:z-[1] after:content-['']")}>
              {title}
            </Link>
          </h3>
        </div>
        <span
          aria-hidden
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border transition-[background,transform] duration-300 group-hover:-rotate-45",
            tone === "dark" ? "border-white/15 text-paper group-hover:bg-brand group-hover:text-ink" : "border-ink/20 text-ink group-hover:bg-ink group-hover:text-paper",
          )}
        >
          →
        </span>
      </div>
      {intro}
      <div className={cn("mt-auto", !stretch && "relative z-[2]")}>{children}</div>
    </article>
  );
}

export function ServicesBento() {
  return (
    <section aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="services-title" className="text-h2 lg:col-span-8" data-reveal>
            Everything your brand needs to <span className="text-brand">grow.</span>
          </h2>
          <p className="text-lead text-muted lg:col-span-4" data-reveal>
            Ads, content and design under one roof. 16 services, clear prices.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          <Card
            tone="brand"
            label="Performance marketing"
            title="Ads that bring customers."
            href="/services/?category=monthly"
            className="md:col-span-6 lg:col-span-7 lg:row-span-2"
            intro={
              <>
                <p className="mt-3 max-w-[34ch] text-[1.05rem] text-ink/75">Facebook, Instagram, WhatsApp and Google ads built around sales and enquiries, not likes.</p>
                <ul className="relative z-[2] mt-5 flex flex-wrap gap-2" aria-label="Platforms">
                  {["Facebook", "Instagram", "WhatsApp", "Google"].map((p) => (
                    <li key={p} className="rounded-full border border-ink/20 px-3 py-1 text-[13px] font-semibold">{p}</li>
                  ))}
                </ul>
              </>
            }
          >
            <PerformanceVisual />
          </Card>
          <Card tone="dark" label="Social media" title="Stay visible." href="/services/social-media-management/" className="md:col-span-3 lg:col-span-5">
            <SocialVisual />
          </Card>
          <Card tone="light" label="eCommerce" title="Sell more online." href="/services/ecommerce-sales-ads/" className="md:col-span-3 lg:col-span-5">
            <EcommerceVisual />
          </Card>

          <Card tone="dark" label="Lead generation" title="Reach potential customers." href="/services/lead-generation-ads/" stretch={false} className="md:col-span-3 lg:col-span-4">
            <LeadVisual />
          </Card>
          <Card tone="dark" label="Graphic design" title="Make your brand stand out." href="/services/graphic-design/" className="md:col-span-3 lg:col-span-8">
            <DesignVisual />
          </Card>

          <Card tone="light" label="AI product visuals" title="Bring products to life." href="/services/ai-product-visuals/" stretch={false} className="md:col-span-6 lg:col-span-5">
            <CompareSlider />
          </Card>
          <Card tone="dark" label="Tracking & optimization" title="Know what works." href="/services/meta-pixel-conversion-tracking/" stretch={false} className="md:col-span-3 lg:col-span-4">
            <TrackingVisual />
          </Card>
          <Card tone="dark" label="Video & reels" title="Stop the scroll." href="/services/video-editing-reels/" stretch={false} className="md:col-span-3 lg:col-span-3">
            <VideoVisual />
          </Card>
        </div>

        <div className="mt-10 flex justify-center" data-reveal>
          <ButtonLink href="/services/" variant="secondary" size="lg">
            Explore all services <Arrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
