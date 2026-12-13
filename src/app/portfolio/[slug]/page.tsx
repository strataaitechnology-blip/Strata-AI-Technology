import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TechPill } from "@/components/ui/tech-pill";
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
    title: project.name,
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
        <Container className="max-w-3xl">
          <h2 id="project-detail-heading" className="sr-only">
            Project details
          </h2>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              className="object-cover"
              sizes="768px"
              priority
            />
          </div>
          <p className="mt-6 text-sm font-semibold text-accent-text">
            {project.category} · {project.industry}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>
          <h3 className="mt-8 text-lg font-bold text-primary">Technologies</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechPill key={tech}>{tech}</TechPill>
            ))}
          </div>
          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground"
            >
              View on GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
