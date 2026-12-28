import Link from "next/link";
import { ProjectCard } from "@/components/sections/project-card";
import { Container } from "@/components/ui/container";
import { builtProjects, conceptProjects } from "@/data/projects";

const featured = builtProjects.filter((project) => project.featured);

export function Work() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="portfolio-heading" className="text-3xl font-semibold sm:text-5xl">
            Apps we&rsquo;ve built
          </h2>
          <Link href="/portfolio" className="font-semibold text-accent-text underline-offset-4 hover:underline">
            See our portfolio
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        {featured.some((project) => project.imageIsIllustration) ? (
          <p className="mt-8 text-sm text-muted">Pictures are illustrations of how each app works.</p>
        ) : null}

        {conceptProjects.length > 0 ? (
          <div className="mt-16 border-t border-border-strong pt-12 sm:mt-20 sm:pt-16">
            <h2 className="text-2xl font-semibold sm:text-3xl">Concept designs</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
              Designs we made to show what we could build for a business like yours.
            </p>
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {conceptProjects.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} layout="small" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
