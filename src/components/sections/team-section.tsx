import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { team } from "@/data/team";

/**
 * Appears on the homepage once at least one real person is in src/data/team.ts
 * (set a real `name` and `isPlaceholder: false`; `photo` is optional).
 */
export function TeamSection() {
  const members = team.filter((member) => !member.isPlaceholder && member.name);
  if (members.length === 0) return null;

  return (
    <Section id="team" labelledBy="team-heading">
      <Container>
        <SectionHeader
          id="team-heading"
          title="The people behind STRATA"
          description="The engineers, designers, and problem solvers who will work on your project."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <li key={member.id} className="flex gap-5">
              {member.photo ? (
                <Image
                  src={member.photo.src}
                  alt={member.photo.alt}
                  width={88}
                  height={88}
                  className="h-22 w-22 shrink-0 rounded-xl object-cover"
                />
              ) : null}
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-sm font-medium text-accent-text">{member.role}</p>
                {member.bio ? <p className="mt-2 text-sm leading-relaxed text-muted">{member.bio}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
