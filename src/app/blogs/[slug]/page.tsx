import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Download, FileText } from "lucide-react";
import { BlogCard } from "@/components/sections/blog-card";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleBody } from "@/components/sections/article-body";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getBlogPost, getBlogPosts } from "@/lib/blogs/store";
import { buildMetadata } from "@/lib/seo";
import { blogPostJsonLd, breadcrumbJsonLd, mediaUrl } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";

export const revalidate = 60;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blogs/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();
  const more = (await getBlogPosts()).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: post.title, path: `/blogs/${post.slug}` },
        ])}
      />
      <JsonLd id="blog-post-jsonld" data={blogPostJsonLd(post)} />

      <PageHero
        title={post.title}
        description={post.description}
        breadcrumbs={[{ label: "Blogs", href: "/blogs" }, { label: post.title }]}
      />

      <Section labelledBy="blog-article-heading">
        <Container>
          <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-accent-text">{post.category}</span>
            <time dateTime={post.publishedAt} className="text-sm font-medium text-muted">
              {formatDate(post.publishedAt)}
            </time>
          </div>
          <h2 id="blog-article-heading" className="sr-only">
            {post.title}
          </h2>
          <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-xl bg-surface">
            <Image
              src={post.coverUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              preload
            />
          </div>
          {post.body ? <ArticleBody blocks={post.body} /> : null}
          {post.pdfUrl ? (
            <>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={mediaUrl(post.pdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:bg-accent-hover"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Open PDF
            </a>
            <a
              href={mediaUrl(post.pdfUrl)}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-primary hover:border-accent hover:text-accent-text"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
            <iframe
              title={`${post.title} PDF`}
              src={mediaUrl(post.pdfUrl)}
              className="h-[min(80vh,56rem)] w-full"
            />
          </div>
            </>
          ) : null}
          </div>
        </Container>
      </Section>

      {more.length > 0 ? (
        <Section labelledBy="more-articles-heading" className="bg-surface-strong">
          <Container>
            <h2 id="more-articles-heading" className="text-3xl font-semibold sm:text-4xl">
              More articles
            </h2>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((item) => (
                <li key={item.slug}>
                  <BlogCard post={item} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
