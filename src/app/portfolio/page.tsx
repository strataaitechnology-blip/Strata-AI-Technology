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
    "Work by STRATA AI Technologies, including the Recovero recovery truck app and a driving instructor app for the United Kingdom, with concept designs for websites, software, automation and AI.",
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
          <h2 id="built-heading" className="text-3xl font-semibold sm:text-5xl">
            What we&rsquo;ve built
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {builtProjects.map((project, index) => {
              const alone = builtProjects.length % 2 === 1 && index === builtProjects.length - 1;
              return (
                <li key={project.slug} className={alone ? "md:col-span-2" : undefined}>
                  <ProjectCard project={project} layout={alone ? "wide" : "stacked"} />
                </li>
              );
            })}
          </ul>
          {builtProjects.some((project) => project.imageIsIllustration) ? (
            <p className="mt-10 text-sm text-muted">App pictures are illustrations of how each app works.</p>
          ) : null}
        </Container>
      </Section>

      {conceptProjects.length > 0 ? (
        <Section labelledBy="concepts-heading" className="border-t border-border">
          <Container>
            <h2 id="concepts-heading" className="text-3xl font-semibold sm:text-5xl">
              Concept designs
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              We designed these to show what we could build for a business like yours. They use sample
              content and weren&rsquo;t made for a client.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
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
