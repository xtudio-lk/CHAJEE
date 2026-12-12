import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { business } from "@/data/business";

export const metadata = pageMeta({ title: "Refund Policy | CHAJEE", description: "CHAJEE refund policy for fixed-price and monthly services.", path: "/refund-policy/" });

export default function Page() {
  return (
    <LegalPage
      title="Refund policy"
      path="/refund-policy/"
      pending="refund terms have not been supplied yet"
      sections={[
        { h: "Refund terms", p: ["CHAJEE’s refund terms will be published here once approved."] },
        { h: "Payments", p: ["All payments are made by bank transfer and verified manually by the CHAJEE team."] },
        { h: "Questions", p: [`Contact us at ${business.contact.email} or ${business.contact.phone.display}.`] },
      ]}
    />
  );
}
