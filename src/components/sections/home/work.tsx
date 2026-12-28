import Link from "next/link";
import { PictureCard } from "@/components/sections/picture-card";
import { Container } from "@/components/ui/container";
import { MovingRow } from "@/components/ui/moving-row";
import { builtProjects, conceptProjects } from "@/data/projects";

export function Work() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-10 sm:py-12 xl:py-14">
      <MovingRow
        name="projects"
        heading={
          <h2 id="portfolio-heading" className="type-section">
            Our work
          </h2>
        }
        link={
          <Link href="/portfolio" className="type-body font-semibold text-accent-text underline-offset-4 hover:underline">
            See our portfolio
          </Link>
        }
      >
        {[...builtProjects, ...conceptProjects].map((project) => (
          <PictureCard
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            src={project.image.src}
            label={project.isConcept ? "Concept design" : project.industry}
            title={project.name}
            square={project.squareImage}
          />
        ))}
      </MovingRow>
      <Container>
        <p className="mt-5 text-sm text-muted">
          Concept designs show what we could build for a business like yours. App pictures are illustrations.
        </p>
      </Container>
    </section>
  );
}
