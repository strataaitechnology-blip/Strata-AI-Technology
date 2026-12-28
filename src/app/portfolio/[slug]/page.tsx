import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.filter((project) => !project.isPlaceholder).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.isPlaceholder) return {};
  return buildMetadata({
    title: project.isConcept ? `${project.name} (concept design)` : project.name,
    description: project.description,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.isPlaceholder) notFound();

  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.name, path: `/portfolio/${project.slug}` },
        ])}
      />
      <PageHero
        title={project.name}
        description={project.description}
        breadcrumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.name },
        ]}
      />
      <Section labelledBy="project-detail-heading">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <h2 id="project-detail-heading" className="sr-only">
            Project details
          </h2>
          <figure>
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              className="aspect-[7/5] w-full rounded-lg object-cover"
              sizes="(min-width: 1024px) 40rem, 100vw"
              preload
            />
            {project.isConcept ? (
              <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                This is a concept design with sample content. We made it to show what we can build, and it
                wasn&rsquo;t made for a client.
              </figcaption>
            ) : project.imageIsIllustration ? (
              <figcaption className="mt-3 text-sm text-muted">
                An illustration of how the app works.
              </figcaption>
            ) : null}
          </figure>
          <div>
            <h3 className="type-section">{project.headline}</h3>
            <dl className="mt-5">
              {project.points.map(({ who, text }) => (
                <div key={who} className="border-t border-border-strong py-4">
                  <dt className="type-item">{who}</dt>
                  <dd className="mt-1 type-body text-muted">{text}</dd>
                </div>
              ))}
            </dl>
            {project.projectUrl ? (
              <ButtonLink href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="mt-5">
                Visit {project.name}
              </ButtonLink>
            ) : null}
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
