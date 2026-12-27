import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Apps built by STRATA AI Technologies, including Recovero for recovery trucks and a driving instructor app for the United Kingdom.",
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
        description="Apps we have designed and built."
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
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {published.map((project) => (
                <li key={project.slug} className="group relative">
                  <div className="overflow-hidden rounded-xl bg-surface-strong">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="aspect-[7/5] w-full object-cover"
                    />
                  </div>
                  <p className="mt-6 text-muted">{project.industry}</p>
                  <h3 className="mt-1 text-2xl font-semibold leading-snug sm:text-3xl">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{project.description}</p>
                </li>
              ))}
            </ul>
          )}
          {published.some((project) => project.imageIsIllustration) ? (
            <p className="mt-10 text-sm text-muted">Pictures are illustrations of how each app works.</p>
          ) : null}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
