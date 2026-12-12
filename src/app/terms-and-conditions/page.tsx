import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { monthlyTerms } from "@/data/pricing";

export const metadata = pageMeta({ title: "Terms & Conditions | CHAJEE", description: "Terms for ordering CHAJEE fixed-price and monthly marketing services.", path: "/terms-and-conditions/" });

export default function Page() {
  return (
    <LegalPage
      title="Terms & conditions"
      path="/terms-and-conditions/"
      pending="final terms require legal approval"
      sections={[
        { h: "Advertising budget", p: ["Advertising budgets are separate from CHAJEE service charges and are not included in any service fee."] },
        { h: "Fixed-price services", p: ["Fixed-price services are ordered through the website and paid by bank transfer. Work begins after payment is verified by the CHAJEE team. Uploading a receipt does not confirm payment.", "Design fees exclude ad setup, management and advertising budget. Revision limits, delivery timelines and source-file terms will be confirmed before publication."] },
        { h: "Monthly services", p: [...monthlyTerms, "Monthly agreements have an initial three-month period. Monthly service fees are paid in advance. The applicable ad-budget billing arrangement is confirmed during onboarding."] },
        { h: "Your responsibilities", p: ["Customer inquiries, WhatsApp replies, inbox management, sales follow-ups and order processing remain the client’s responsibility."] },
        { h: "Results", p: ["Performance targets, including the 10X ROAS objective for eligible eCommerce businesses, depend on business conditions, advertising budget, product demand, website conversion rates and market competition. Results are not guaranteed."] },
        { h: "Pricing and currency", p: ["Prices are shown in LKR. USD prices are fixed market-specific rates, not automatic conversions."] },
      ]}
    />
  );
}
