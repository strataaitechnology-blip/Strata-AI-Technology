import Link from "next/link";
import { BlogCard } from "@/components/sections/blog-card";
import { Container } from "@/components/ui/container";
import { getBlogPosts } from "@/lib/blogs/store";

export async function LatestPosts() {
  const posts = (await getBlogPosts()).slice(0, 4);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="bg-surface-strong py-10 sm:py-12 xl:py-14">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="blog-heading" className="type-section">
            From our blog
          </h2>
          <Link href="/blogs" className="type-body font-semibold text-accent-text underline-offset-4 hover:underline">
            All articles
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
