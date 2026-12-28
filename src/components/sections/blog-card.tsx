import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
  /** The large card at the top of the blog page. */
  lead?: boolean;
}

export function BlogCard({ post, lead = false }: BlogCardProps) {
  return (
    <article className={cn("group relative", lead && "md:grid md:grid-cols-[2fr_3fr] md:items-center md:gap-8")}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-surface-strong">
        <Image
          src={post.coverUrl}
          alt=""
          fill
          sizes={
            lead
              ? "(min-width: 768px) 40vw, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          preload={lead}
          className="object-cover"
        />
      </div>
      <div className={cn("mt-3", lead && "md:mt-0")}>
        <p className="text-sm text-muted">{post.category}</p>
        <h3 className={cn("mt-0.5", lead ? "type-section" : "type-item")}>
          <Link
            href={`/blogs/${post.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </h3>
        {lead ? <p className="mt-2 max-w-xl type-lead text-muted">{post.description}</p> : null}
      </div>
    </article>
  );
}
