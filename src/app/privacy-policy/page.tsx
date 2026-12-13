import type { Metadata } from "next";
import { PolicyPage } from "@/components/sections/policy-page";
import { privacySections } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How STRATA AI Technologies collects, uses, shares, and protects personal data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="How we collect, use, and protect personal data when you use our website and Services."
      sections={privacySections}
    />
  );
}
