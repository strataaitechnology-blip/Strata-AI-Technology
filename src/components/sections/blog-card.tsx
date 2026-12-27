import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types";

export function BlogCard({ post, as: Heading = "h3" }: { post: BlogPost; as?: "h2" | "h3" }) {
  return (
    <article className="force-dark group relative flex h-full flex-col overflow-hidden rounded-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={post.coverUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex-1 p-6">
        <p className="text-sm text-muted">{post.category}</p>
        <Heading className="mt-2 text-xl font-semibold leading-snug">
          <Link
            href={`/blogs/${post.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </Heading>
      </div>
    </article>
  );
}
