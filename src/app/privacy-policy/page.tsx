import { LegalPage } from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
import { business } from "@/data/business";

export const metadata = pageMeta({ title: "Privacy Policy | CHAJEE", description: "How CHAJEE collects and uses the information you share through our website.", path: "/privacy-policy/" });

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy/"
      pending="final wording requires legal approval"
      sections={[
        { h: "What we collect", p: ["When you order a service, request a quote or book a meeting, we collect the details you enter: name, business or brand, email, phone or WhatsApp number, country, website or social link, project requirements, files you upload and payment receipts."] },
        { h: "How we use it", p: ["We use your details only to respond to you, deliver the service you ordered, verify payments and arrange meetings."] },
        { h: "Payment receipts and files", p: ["Payment receipts and uploaded files are stored privately and are only accessible to the CHAJEE team members who need them."] },
        { h: "Passwords", p: ["We never ask for your passwords. Access to advertising and social accounts is requested through official partner or manager access."] },
        { h: "Contact", p: [`Questions about your data: ${business.contact.email}`] },
      ]}
    />
  );
}
