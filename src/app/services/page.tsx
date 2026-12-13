import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { serviceOverview, servicePagePath, servicePages } from "@/data/service-pages";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, serviceListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: serviceOverview.title,
  description: serviceOverview.metaDescription,
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        id="service-list-jsonld"
        data={serviceListJsonLd(
          servicePages.map((page) => ({
            name: page.title,
            path: servicePagePath(page.slug),
          }))
        )}
      />

      <PageHero
        title={serviceOverview.h1}
        description={serviceOverview.intro}
        breadcrumbs={[{ label: "Services" }]}
      />

      <Section labelledBy="service-list-heading">
        <Container>
          <h2 id="service-list-heading" className="sr-only">
            Service list
          </h2>
          <ul className="grid gap-6 lg:grid-cols-2">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
                  <h3 className="text-xl font-bold text-primary">{page.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {page.heroDescription}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={servicePagePath(page.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-text transition-colors hover:text-accent-hover"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/#contact" size="lg">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <CtaBand exploreHref="/services/custom-software-development" />
    </>
  );
}
