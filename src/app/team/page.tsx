import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { TeamList } from "@/components/sections/team-list";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Team",
  description:
    "Meet the STRATA AI Technologies team: Fazal, Director, Dr Nabeela Kausar, CEO, and our developers Adnan, Munib and Azher.",
  path: "/team",
});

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
      <PageHero
        title="Team"
        description="The people who will plan and build your project."
        breadcrumbs={[{ label: "Team" }]}
      />

      <Section labelledBy="team-list-heading">
        <Container>
          <h2 id="team-list-heading" className="sr-only">
            Team members
          </h2>
          <TeamList />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
