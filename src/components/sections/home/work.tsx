import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { projects } from "@/data/projects";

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
          {projects.map((project) => (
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
              <p className="mt-6 text-muted">{project.name}</p>
              <h3 className="mt-1 text-2xl font-semibold leading-snug sm:text-3xl">
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {project.headline}
                </Link>
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
        {projects.some((project) => project.imageIsIllustration) ? (
          <p className="mt-8 text-sm text-muted">Pictures are illustrations of how each app works.</p>
        ) : null}
      </Container>
    </section>
  );
}
