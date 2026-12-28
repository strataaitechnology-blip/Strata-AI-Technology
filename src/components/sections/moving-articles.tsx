import type { ReactNode } from "react";
import { PictureCard } from "@/components/sections/picture-card";
import { MovingRow } from "@/components/ui/moving-row";
import type { BlogPost } from "@/types";

export function MovingArticles({ posts, heading, link }: { posts: BlogPost[]; heading: ReactNode; link?: ReactNode }) {
  return (
    <MovingRow name="articles" heading={heading} link={link}>
      {posts.map((post) => (
        <PictureCard
          key={post.slug}
          href={`/blogs/${post.slug}`}
          src={post.coverUrl}
          label={post.category}
          title={post.title}
          square={post.squareCover}
        />
      ))}
    </MovingRow>
  );
}
