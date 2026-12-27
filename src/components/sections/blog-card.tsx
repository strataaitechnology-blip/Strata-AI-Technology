import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-strong">
        <Image
          src={post.coverUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-5 text-sm text-muted">{post.category}</p>
      <h3 className="mt-1.5 text-xl font-semibold leading-snug">
        <Link
          href={`/blogs/${post.slug}`}
          className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
    </article>
  );
}
