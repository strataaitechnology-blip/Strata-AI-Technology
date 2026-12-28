import Link from "next/link";
import { ProjectCard } from "@/components/sections/project-card";
import { Container } from "@/components/ui/container";
import { builtProjects, conceptProjects } from "@/data/projects";

const featured = builtProjects.filter((project) => project.featured);

export function Work() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-10 sm:py-12 xl:py-14">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="portfolio-heading" className="type-section">
            What we&rsquo;ve built
          </h2>
          <Link href="/portfolio" className="type-body font-semibold text-accent-text underline-offset-4 hover:underline">
            See our portfolio
          </Link>
        </div>
        <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        {featured.some((project) => project.imageIsIllustration) ? (
          <p className="mt-5 text-sm text-muted">App pictures are illustrations of how each app works.</p>
        ) : null}

        {conceptProjects.length > 0 ? (
          <div className="mt-10 border-t border-border-strong pt-8">
            <h2 className="type-sub">Concept designs</h2>
            <p className="mt-1.5 max-w-2xl type-body text-muted">
              Designs we made to show what we could build for a business like yours.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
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
