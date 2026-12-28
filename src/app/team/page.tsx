import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Profiles, VisionAndAim } from "@/components/sections/team-list";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, ceoJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Leadership and Vision",
  description:
    "Dr. Nabeela Kausar, CEO at Strata AI, holds a PhD in Artificial Intelligence and leads STRATA AI Technologies in Islamabad.",
  path: "/team",
});

/** Each of these is already promised elsewhere on the site: the contact page, the FAQ and the terms. */
const promises = [
  { title: "A reply within 24 hours", text: "Write to us about a project and you will hear back within a day." },
  { title: "Everything in writing", text: "The work, the price and the dates are agreed before anything starts." },
  { title: "You own the result", text: "Once it is paid for, what we build specially for you belongs to you." },
  { title: "Your information stays private", text: "What you tell us about your business is kept confidential." },
];

export default function TeamPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />
      <JsonLd id="ceo-jsonld" data={ceoJsonLd()} />
      <PageHero
        title="Leadership and vision"
        description="Who leads Strata AI Technologies, and what we are working towards."
        breadcrumbs={[{ label: "Team" }]}
      />

      <Section labelledBy="leadership-heading">
        <Container>
          <h2 id="leadership-heading" className="sr-only">
            Our leadership
          </h2>
          <Profiles />
        </Container>
      </Section>

      <Section labelledBy="vision-heading" className="border-t border-border">
        <Container>
          <h2 id="vision-heading" className="sr-only">
            Our vision and aim
          </h2>
          <VisionAndAim />
        </Container>
      </Section>

      <Section
        labelledBy="promises-heading"
        className="bg-[url(/images/art/daylight-lilac.webp)] bg-cover bg-[position:60%_20%]"
      >
        <Container>
          <h2 id="promises-heading" className="max-w-2xl type-section">
            What you can count on
          </h2>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ title, text }) => (
              <div key={title} className="border-t border-[#14171c]/25 pt-4">
                <dt className="type-item">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#3b4250]">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-[#3b4250]">
            Ownership and confidentiality are set out in our{" "}
            <Link href="/terms-and-conditions" className="font-medium text-foreground underline underline-offset-4">
              terms and conditions
            </Link>
            .
          </p>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
