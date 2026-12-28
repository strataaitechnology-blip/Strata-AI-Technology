import { Profiles, teamMembers, VisionAndAim } from "@/components/sections/team-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

/** Appears on the homepage once at least one real person is in src/data/team.ts. */
export function TeamSection() {
  if (teamMembers.length === 0) return null;

  return (
    <Section id="team" labelledBy="team-heading" className="border-t border-border">
      <Container>
        <h2 id="team-heading" className="type-section mb-6">
          Leadership
        </h2>
        <Profiles />
        <div className="mt-9">
          <VisionAndAim />
        </div>
      </Container>
    </Section>
  );
}
