import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { processSteps } from "@/data/process";
import { relatedServicePages, servicePagePath } from "@/data/service-pages";
import {
  breadcrumbJsonLd,
  serviceJsonLd,
} from "@/lib/structured-data";
import type { ServicePage } from "@/types";

export function ServiceLanding({ page }: { page: ServicePage }) {
  const path = servicePagePath(page.slug);
  const related = relatedServicePages(page);

  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.title, path },
        ])}
      />
      <JsonLd
        id="service-jsonld"
        data={serviceJsonLd({
          name: page.title,
          description: page.metaDescription,
          path,
        })}
      />

      <PageHero
        title={page.title}
        description={page.heroDescription}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: page.title },
        ]}
      />

      <Section labelledBy="service-overview-heading" tone="default">
        <Container className="max-w-3xl">
          <h2 id="service-overview-heading" className="sr-only">
            About {page.title}
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {page.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/contact" size="lg">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section labelledBy="benefits-heading" tone="muted">
        <Container>
          <h2
            id="benefits-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            {page.benefitsHeading}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {page.benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <h3 className="text-lg font-bold text-primary">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="use-cases-heading">
        <Container>
          <h2
            id="use-cases-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            {page.useCasesHeading}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {page.useCases.map((useCase) => (
              <li
                key={useCase.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <h3 className="text-lg font-bold text-primary">{useCase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {useCase.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="deliverables-heading" tone="muted">
        <Container>
          <h2
            id="deliverables-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            {page.deliverablesHeading}
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.deliverables.map((item) => (
              <li
                key={item.name}
                className="flex gap-3 rounded-xl border border-border bg-card p-5"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-primary">{item.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="approach-heading">
        <Container>
          <h2
            id="approach-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            Our development approach
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <li key={step.id} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-xs font-bold text-accent-text">{step.step}</p>
                <h3 className="mt-2 text-base font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section labelledBy="related-services-heading">
          <Container>
            <h2
              id="related-services-heading"
              className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
            >
              Related services
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={servicePagePath(item.slug)}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:border-accent/40 hover:shadow-panel"
                  >
                    <h3 className="text-lg font-bold text-primary group-hover:text-accent-text">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {item.heroDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-text">
                      View service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CtaBand exploreHref="/services" />
    </>
  );
}
