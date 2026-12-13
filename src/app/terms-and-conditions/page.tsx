import type { Metadata } from "next";
import { PolicyPage } from "@/components/sections/policy-page";
import { termsSections } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms governing use of the STRATA AI Technologies website, services, and digital products.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      description="These Terms govern your use of our website, services, and digital products."
      sections={termsSections}
    />
  );
}
