import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  /** "row" puts the text beside the picture. "small" leaves the description out. */
  layout?: "stacked" | "row" | "small";
}

export function ProjectCard({ project, layout = "stacked" }: ProjectCardProps) {
  const row = layout === "row";

  return (
    <article className={cn("group relative", row && "sm:grid sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-5")}>
      <div className="overflow-hidden rounded-lg bg-surface-strong">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={
            layout === "stacked"
              ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          className="aspect-[7/5] w-full object-cover"
        />
      </div>
      <div className={cn("mt-3", row && "sm:mt-0")}>
        <p className="text-sm text-muted">{project.industry}</p>
        <h3 className={cn("mt-0.5", layout === "stacked" ? "type-sub" : "type-item")}>
          <Link
            href={`/portfolio/${project.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.name}
          </Link>
        </h3>
        {layout === "small" ? null : <p className="mt-1.5 type-body text-muted">{project.description}</p>}
      </div>
    </article>
  );
}
