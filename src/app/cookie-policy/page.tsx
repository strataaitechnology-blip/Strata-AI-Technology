import type { Metadata } from "next";
import { PolicyPage } from "@/components/sections/policy-page";
import { cookieSections } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "How STRATA AI Technologies uses cookies and similar technologies on this website.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <PolicyPage
      title="Cookie Policy"
      description="How we use cookies and similar technologies when you visit our website."
      sections={cookieSections}
    />
  );
}
