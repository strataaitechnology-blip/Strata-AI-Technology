import type { Metadata } from "next";
import { BlogCard } from "@/components/sections/blog-card";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getBlogPosts } from "@/lib/blogs/store";
import { buildMetadata } from "@/lib/seo";
import { blogListJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Insights & Blogs",
  description:
    "Explore our latest insights, research, ideas, and developments in Artificial Intelligence and Technology.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ])}
      />
      <JsonLd
        id="blog-list-jsonld"
        data={blogListJsonLd(posts.map((post) => ({ title: post.title, slug: post.slug })))}
      />

      <PageHero
        title="Insights & Blogs"
        description="Explore our latest insights, research, ideas, and developments in Artificial Intelligence and Technology."
        breadcrumbs={[{ label: "Blogs" }]}
      />

      <Section labelledBy="blog-listing-heading">
        <Container>
          <h2 id="blog-listing-heading" className="sr-only">
            Published blogs
          </h2>
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
              <p className="text-lg font-semibold text-primary">No articles published yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                New insights on artificial intelligence and technology will appear here as they are published.
              </p>
            </div>
          ) : (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
