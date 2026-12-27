import Link from "next/link";
import { BlogCard } from "@/components/sections/blog-card";
import { Container } from "@/components/ui/container";
import { getBlogPosts } from "@/lib/blogs/store";

export async function LatestPosts() {
  const posts = (await getBlogPosts()).slice(0, 4);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="bg-surface-strong py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="blog-heading" className="text-3xl font-semibold sm:text-5xl">
            From our blog
          </h2>
          <Link href="/blogs" className="font-semibold text-accent-text underline-offset-4 hover:underline">
            All articles
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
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
