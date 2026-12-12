import { ProductionHero } from "@/components/home/ProductionHero";
import { TrustedBrands } from "@/components/home/TrustedBrands";
import { Stats } from "@/components/home/Stats";
import { GoalSelector } from "@/components/home/GoalSelector";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Process } from "@/components/home/Process";
import { PricingSection } from "@/components/home/PricingSection";
import { Work } from "@/components/home/Work";
import { Founder } from "@/components/home/Founder";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMeta } from "@/lib/seo";
import { business, founder } from "@/data/business";
import { SITE_URL } from "@/config/site";

export const metadata = pageMeta({
  title: "Digital Marketing Agency Sri Lanka | CHAJEE",
  description:
    "Grow your business with CHAJEE's digital marketing, Facebook ads, Google Ads, social media management and creative design services in Sri Lanka.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <ProductionHero />
      <TrustedBrands />
      <Stats />
      <GoalSelector />
      <ServicesBento />
      <Process />
      <PricingSection />
      <Work />
      <Founder />
      <Faq />
      <FinalCta />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: business.name,
          url: SITE_URL,
          description: business.description,
          foundingDate: String(business.founded),
          email: business.contact.email,
          telephone: business.contact.phone.display.replace(/\s/g, ""),
          areaServed: ["LK", "Worldwide"],
          address: { "@type": "PostalAddress", addressCountry: "LK" },
          founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
        }}
      />
    </>
  );
}
