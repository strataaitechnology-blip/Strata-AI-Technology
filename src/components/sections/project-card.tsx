import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  /** "wide" puts the text beside the picture on larger screens. */
  layout?: "stacked" | "wide" | "small";
}

export function ProjectCard({ project, layout = "stacked" }: ProjectCardProps) {
  const small = layout === "small";
  const wide = layout === "wide";

  return (
    <article className={cn("group relative", wide && "md:grid md:grid-cols-2 md:items-center md:gap-8")}>
      <div className="overflow-hidden rounded-xl bg-surface-strong">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={
            small
              ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 768px) 50vw, 100vw"
          }
          className="aspect-[7/5] w-full object-cover"
        />
      </div>
      <div className={cn(small ? "mt-5" : "mt-6", wide && "md:mt-0 md:pl-4")}>
        <p className={cn("text-muted", small && "text-sm")}>{project.industry}</p>
        <h3
          className={cn(
            "mt-1 font-semibold leading-snug",
            small ? "text-xl" : "text-2xl sm:text-3xl",
          )}
        >
          <Link
            href={`/portfolio/${project.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.name}
          </Link>
        </h3>
        {small ? null : (
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{project.description}</p>
        )}
      </div>
    </article>
  );
}
