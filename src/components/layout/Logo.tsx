import Link from "@/lib/AppLink";
import { cn } from "@/lib/cn";
import wordmark from "@/assets/brand/chajee-wordmark.webp";
import withTagline from "@/assets/brand/chajee-logo-tagline.webp";

/** Official CHAJEE wordmark (white letters, yellow bars), supplied by the client. For dark backgrounds. */
export function Logo({ className, tagline = false }: { className?: string; tagline?: boolean }) {
  const img = tagline ? withTagline : wordmark;
  return (
    <Link href="/" aria-label="CHAJEE home" className={cn("inline-flex items-center", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.src}
        width={img.width}
        height={img.height}
        alt="CHAJEE"
        decoding="async"
        loading={tagline ? "lazy" : "eager"}
        className={cn("w-auto", tagline ? "h-[46px] sm:h-[52px]" : "h-[22px] sm:h-[26px]")}
      />
    </Link>
  );
}
