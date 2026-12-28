import { TeamList, teamMembers } from "@/components/sections/team-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

/** Appears on the homepage once at least one real person is in src/data/team.ts. */
export function TeamSection() {
  if (teamMembers.length === 0) return null;

  return (
    <Section id="team" labelledBy="team-heading">
      <Container>
        <h2 id="team-heading" className="text-3xl font-semibold sm:text-5xl">
          Our team
        </h2>
        <p className="mb-12 mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          The people who will plan and build your project.
        </p>
        <TeamList />
      </Container>
    </Section>
  );
}
