import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TechPill } from "@/components/ui/tech-pill";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Selected STRATA AI Technologies research and software projects, including explainable AI for healthcare.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const published = projects.filter((project) => !project.isPlaceholder);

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
        description="A selection of completed research and software work. Additional projects will be listed here as they are approved for publication."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <Section labelledBy="portfolio-list-heading">
        <Container>
          <h2 id="portfolio-list-heading" className="sr-only">
            Projects
          </h2>
          {published.length === 0 ? (
            <p className="text-muted">Project case studies will appear here when they are ready to share.</p>
          ) : (
            <ul className="grid gap-8 sm:grid-cols-2">
              {published.map((project) => (
                <li key={project.slug}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
                    <Link href={`/portfolio/${project.slug}`} className="relative block aspect-[16/10] bg-surface">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 640px) 50vw, 100vw"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold text-accent-text">{project.category}</p>
                      <h3 className="mt-2 text-xl font-bold text-primary">
                        <Link href={`/portfolio/${project.slug}`}>{project.name}</Link>
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <TechPill key={tech}>{tech}</TechPill>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-4">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-text"
                        >
                          Project details
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        {project.projectUrl ? (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent-text"
                          >
                            View on GitHub
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
