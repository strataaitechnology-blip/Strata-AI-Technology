import type { Metadata } from "next";
import Link from "next/link";
import { MovingArticles } from "@/components/sections/moving-articles";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getBlogPosts } from "@/lib/blogs/store";
import { buildMetadata } from "@/lib/seo";
import { blogListJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Plain advice on websites, apps, business software, automation and AI, from STRATA AI Technologies.",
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
        title="Blog"
        description="Plain advice on websites, apps, business software, automation and AI."
        breadcrumbs={[{ label: "Blogs" }]}
      />

      {posts.length === 0 ? (
        <Section>
          <Container>
            <div className="rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
              <p className="type-item">No articles published yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                New articles will appear here as they are published.
              </p>
            </div>
          </Container>
        </Section>
      ) : (
        <>
          <Section labelledBy="blog-moving-heading">
            <MovingArticles
              posts={posts}
              heading={
                <h2 id="blog-moving-heading" className="type-section">
                  Latest articles
                </h2>
              }
            />
          </Section>
          <Section labelledBy="blog-listing-heading" className="border-t border-border">
            <Container>
              <h2 id="blog-listing-heading" className="type-section">
                All articles
              </h2>
              <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
                {posts.map((post) => (
                  <li key={post.slug} className="group relative border-t border-border-strong py-4">
                    <p className="text-sm text-muted">{post.category}</p>
                    <h3 className="type-item mt-0.5">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{post.description}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}
