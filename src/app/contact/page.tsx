import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact STRATA AI Technologies in Islamabad to discuss custom software, web and mobile apps, AI solutions, or business automation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <PageHero
        title="Contact Us"
        description="Tell us about your project, website, or operations challenge. We reply within 24 hours with next steps."
        breadcrumbs={[{ label: "Contact Us" }]}
      />
      <ContactSection />
    </>
  );
}
