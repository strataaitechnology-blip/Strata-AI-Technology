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
    <article className={cn("group relative", lead && "md:grid md:grid-cols-2 md:items-center md:gap-12")}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-strong">
        <Image
          src={post.coverUrl}
          alt=""
          fill
          sizes={
            lead
              ? "(min-width: 768px) 50vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          preload={lead}
          className="object-cover"
        />
      </div>
      <div className={cn("mt-5", lead && "md:mt-0")}>
        <p className="text-sm text-muted">{post.category}</p>
        <h3 className={cn("mt-1.5 font-semibold leading-snug", lead ? "text-2xl sm:text-4xl" : "text-xl")}>
          <Link
            href={`/blogs/${post.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </h3>
        {lead ? <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p> : null}
      </div>
    </article>
  );
}
