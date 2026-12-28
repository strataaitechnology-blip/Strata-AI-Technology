import type { Metadata } from "next";
import { PlaceLanding } from "@/components/sections/place-landing";
import { islamabadPage as page } from "@/data/places";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function Page() {
  return <PlaceLanding page={page} />;
}
