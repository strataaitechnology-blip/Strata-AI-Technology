import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { solutionCategories } from "@/data/solution-categories";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Solutions",
  description:
    "How STRATA AI Technologies addresses real business problems with AI-powered solutions, automation, custom systems, and digital products.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />
      <PageHero
        title="Solutions"
        description="We start from the operational problem — slow hand-offs, scattered data, or a weak digital presence — then choose the smallest system that actually helps. Services describe what we build; this page describes the situations we design for."
        breadcrumbs={[{ label: "Solutions" }]}
      />

      <Section labelledBy="solutions-list-heading">
        <Container>
          <h2 id="solutions-list-heading" className="sr-only">
            Solution categories
          </h2>
          <ul className="grid gap-6 lg:grid-cols-2">
            {solutionCategories.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
                >
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.8} />
                  <h3 className="mt-4 text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                  <p className="mt-4 text-sm text-muted">
                    <span className="font-semibold text-primary">Problem: </span>
                    {item.problem}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-muted">
                    <span className="font-semibold text-primary">Outcome: </span>
                    {item.outcome}
                  </p>
                  <Link
                    href={item.relatedHref}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent-text"
                  >
                    Related service: {item.relatedLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
