import Link from "next/link";
import { MovingArticles } from "@/components/sections/moving-articles";
import { getBlogPosts } from "@/lib/blogs/store";

export async function LatestPosts() {
  const posts = (await getBlogPosts()).slice(0, 12);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="bg-surface-strong py-10 sm:py-12 xl:py-14">
      <MovingArticles
        posts={posts}
        heading={
          <h2 id="blog-heading" className="type-section">
            From our blog
          </h2>
        }
        link={
          <Link href="/blogs" className="type-body font-semibold text-accent-text underline-offset-4 hover:underline">
            All articles
          </Link>
        }
      />
    </section>
  );
}
