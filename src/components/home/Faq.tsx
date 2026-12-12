import Link from "@/lib/AppLink";
import { faqs } from "@/data/content";
import { AccordionItem } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";

export function Faq() {
  const all = [...faqs.primary, ...faqs.more];
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-h2" data-reveal>Questions? We&apos;ve got answers.</h2>
          <p className="mt-5 text-muted" data-reveal>
            Still unsure? <Link href="/book-a-meeting/" className="font-semibold text-paper underline decoration-brand underline-offset-4 hover:text-brand">Book a meeting</Link>
          </p>
        </div>
        <div className="lg:col-span-8" data-reveal>
          {faqs.primary.map((f) => (
            <AccordionItem key={f.q} q={f.q} name="faq">{f.a}</AccordionItem>
          ))}
          <details className="group/more">
            <summary className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
              <span className="group-open/more:hidden">More questions</span>
              <span className="hidden group-open/more:inline">Fewer questions</span>
            </summary>
            {faqs.more.map((f) => (
              <AccordionItem key={f.q} q={f.q} name="faq">{f.a}</AccordionItem>
            ))}
          </details>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}
