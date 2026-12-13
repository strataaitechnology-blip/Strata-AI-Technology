import type { Metadata } from "next";
import { PolicyPage } from "@/components/sections/policy-page";
import { refundSections } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation terms for STRATA AI Technologies project work, subscriptions, and digital products.",
  path: "/refund-and-cancellation",
});

export default function RefundAndCancellationPage() {
  return (
    <PolicyPage
      title="Refund & Cancellation Policy"
      description="How deposits, cancellations, subscriptions, and refunds are handled."
      sections={refundSections}
    />
  );
}
