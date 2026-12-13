import type { Metadata } from "next";
import { BlogAdmin } from "@/components/sections/blog-admin";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Publish blogs",
  robots: { index: false, follow: false },
};

export default function AdminBlogsPage() {
  return (
    <>
      <PageHero
        title="Blog publisher"
        description="Upload a PDF, add a title, description, category, date, and cover image. It appears on the Blogs page."
        breadcrumbs={[{ label: "Blog publisher" }]}
      />
      <Section labelledBy="admin-blogs-heading" disableAnimation>
        <Container>
          <h2 id="admin-blogs-heading" className="sr-only">
            Publish blogs
          </h2>
          <BlogAdmin />
        </Container>
      </Section>
    </>
  );
}
