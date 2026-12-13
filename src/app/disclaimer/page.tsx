import type { Metadata } from "next";
import { PolicyPage } from "@/components/sections/policy-page";
import { disclaimerSections } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description:
    "Disclaimer for STRATA AI Technologies website content, AI outputs, and third-party services.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <PolicyPage
      title="Disclaimer"
      description="Important limits on website information, AI outputs, and professional advice."
      sections={disclaimerSections}
    />
  );
}
