import Link from "@/lib/AppLink";
import { Logo } from "./Logo";
import { business } from "@/data/business";
import { flags } from "@/config/site";
import { PreviewTag } from "@/components/ui/PreviewTag";
import { Year } from "./Year";

const quick = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Pricing", href: "/pricing/" },
  ...(flags.insightsPublished ? [{ label: "Insights", href: "/insights/" }] : []),
  { label: "Book a meeting", href: "/book-a-meeting/" },
];
const expertise = [
  { label: "Meta advertising", href: "/services/?category=monthly" },
  { label: "Google advertising", href: "/services/google-ads-management/" },
  { label: "Social media management", href: "/services/social-media-management/" },
  { label: "Creative & design", href: "/services/?category=graphic-design" },
  { label: "Marketing consultation", href: "/services/marketing-consultation-training/" },
];
const legal = [
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "Terms & conditions", href: "/terms-and-conditions/" },
  { label: "Refund policy", href: "/refund-policy/" },
];

export function Footer() {
  const c = business.contact;
  return (
    <footer className="border-t border-line bg-ink" data-no-pill>
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="col-span-2 md:col-span-5 lg:col-span-4">
          <Logo tagline />
          <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted">{business.description}</p>
          {business.social.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {business.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="text-muted hover:text-brand" rel="noopener" target="_blank">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <FooterCol title="Navigate" links={quick} className="md:col-span-3 lg:col-span-2 lg:col-start-6" />
        <FooterCol title="Services" links={expertise} className="md:col-span-4 lg:col-span-2" />
        <div className="col-span-2 md:col-span-12 lg:col-span-3">
          <h2 className="font-sans text-[15px] font-semibold text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li><a className="text-paper hover:text-brand" href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><a className="text-paper hover:text-brand" href={c.phone.href}>{c.phone.display}</a> <span className="text-muted">· Call</span></li>
            <li><a className="text-paper hover:text-brand" href={c.whatsapp.href} rel="noopener" target="_blank">{c.whatsapp.display}</a> <span className="text-muted">· WhatsApp</span></li>
          </ul>
          {!c.verified && <PreviewTag className="mt-4">Contact details pending verification</PreviewTag>}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> CHAJEE. All rights reserved.
            <span className="mx-2 text-line" aria-hidden>|</span>
            Powered by <a className="text-paper hover:text-brand" href="https://xtudio.lk" rel="noopener">xtudio</a>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}><Link className="hover:text-paper" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-sans text-[15px] font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-paper hover:text-brand">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
