import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectCard } from "@/components/sections/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { builtProjects, conceptProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Our work: the Recovero truck app, a UK driving instructor app, a booking app for small businesses, an education website, and AI agents for calls and customer care.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <PageHero
        title="Portfolio"
        description="Work we have designed and built, and concept designs that show what we could make for you."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <Section labelledBy="built-heading">
        <Container>
          <h2 id="built-heading" className="type-section">
            What we&rsquo;ve built
          </h2>
          <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {builtProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
          {builtProjects.some((project) => project.imageIsIllustration) ? (
            <p className="mt-6 text-sm text-muted">The pictures are illustrations of how each one works.</p>
          ) : null}
        </Container>
      </Section>

      {conceptProjects.length > 0 ? (
        <Section labelledBy="concepts-heading" className="border-t border-border">
          <Container>
            <h2 id="concepts-heading" className="type-section">
              Concept designs
            </h2>
            <p className="mt-2 max-w-2xl type-body text-muted">
              We designed these to show what we could build for a business like yours. They use sample
              content and weren&rsquo;t made for a client.
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {conceptProjects.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
      <CtaBand />
    </>
  );
}
