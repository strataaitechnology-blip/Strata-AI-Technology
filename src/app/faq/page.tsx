import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { faqCategories, faqs, faqsByCategory } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "FAQ",
  description:
    "Answers about STRATA AI Technologies services, AI and automation, development process, pricing, and support.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd id="faq-jsonld" data={faqJsonLd(faqs)} />
      <PageHero
        title="Frequently Asked Questions"
        description="Straightforward answers about our services, process, and how we work with businesses."
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <Section labelledBy="faq-categories-heading">
        <Container className="max-w-3xl">
          <h2 id="faq-categories-heading" className="sr-only">
            FAQ categories
          </h2>
          <div className="space-y-12">
            {faqCategories.map((category) => {
              const items = faqsByCategory(category);
              if (items.length === 0) return null;
              return (
                <section key={category} aria-labelledby={`${category}-heading`}>
                  <h2
                    id={`${category}-heading`}
                    className="mb-5 type-sub text-primary"
                  >
                    {category}
                  </h2>
                  <FaqAccordion items={items} />
                </section>
              );
            })}
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
