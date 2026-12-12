import { clientBrands } from "@/data/business";
import { isPreview } from "@/config/site";
import { PreviewTag } from "@/components/ui/PreviewTag";

/** Hidden in public mode until official, approved logo files exist. */
export function TrustedBrands() {
  const approved = clientBrands.filter((b) => b.approved && b.logo);
  const list = approved.length ? approved : isPreview ? clientBrands : [];
  if (!list.length) return null;
  const placeholder = !approved.length;

  return (
    <section aria-labelledby="brands-title" className="border-y border-white/[0.06] py-12 lg:py-16">
      <div className="container-x">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="brands-title" className="font-sans text-[15px] font-medium tracking-normal text-muted">
            Trusted by growing brands.
          </h2>
          {placeholder && <PreviewTag>Logo files and permission pending — names shown as placeholders</PreviewTag>}
        </div>
        {/* desktop/tablet: grid · mobile: slow marquee */}
        <ul className="mt-8 hidden grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] md:grid lg:grid-cols-6">
          {list.map((b) => (
            <li key={b.name} className="grid h-24 place-items-center bg-ink px-4 text-center">
              <LogoMark name={b.name} placeholder={placeholder} />
            </li>
          ))}
        </ul>
        <div className="relative mt-8 overflow-hidden md:hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max gap-3 motion-safe:animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
            {[...list, ...list].map((b, i) => (
              <li key={i} aria-hidden={i >= list.length} className="grid h-16 w-40 shrink-0 place-items-center rounded-xl border border-white/[0.06] px-3 text-center">
                <LogoMark name={b.name} placeholder={placeholder} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LogoMark({ name, placeholder }: { name: string; placeholder: boolean }) {
  return (
    <span className={placeholder ? "font-display text-[15px] font-bold tracking-[-0.02em] text-white/45" : ""}>
      {name.replace(" – Qatar", "")}
    </span>
  );
}
