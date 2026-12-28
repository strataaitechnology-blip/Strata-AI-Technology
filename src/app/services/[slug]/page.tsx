import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/sections/service-landing";
import { getServicePage, servicePagePath, servicePages } from "@/data/service-pages";
import { buildMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) {
    return {};
  }

  return buildMetadata({
    title: page.metaTitle ?? page.title,
    description: page.metaDescription,
    path: servicePagePath(page.slug),
  });
}

export default async function ServicePageRoute({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) {
    notFound();
  }

  return <ServiceLanding page={page} />;
}
