import Link from "next/link";
import { developers, leaders, Portrait, teamMembers } from "@/components/sections/team-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

/** Appears on the homepage once at least one real person is in src/data/team.ts. Full profiles are on /team. */
export function TeamSection() {
  if (teamMembers.length === 0) return null;

  return (
    <Section id="team" labelledBy="team-heading">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="team-heading" className="text-3xl font-semibold sm:text-5xl">
            Our team
          </h2>
          <Link href="/team" className="font-semibold text-accent-text underline-offset-4 hover:underline">
            Meet the team
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {leaders.map((member) => (
            <li key={member.id} className="flex flex-col gap-6 sm:flex-row sm:gap-8">
              <Portrait member={member} className="w-32 self-start sm:w-44" sizes="11rem" />
              <div>
                <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{member.name}</h3>
                <p className="mt-1.5 text-lg font-medium text-accent-text">{member.role}</p>
                {member.credential ? <p className="mt-0.5 font-medium">{member.credential}</p> : null}
                <p className="mt-4 leading-relaxed text-muted">{member.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-x-8 gap-y-6 border-t border-border-strong pt-12 sm:mt-14 sm:pt-14 md:grid-cols-3">
          {developers.map((member) => (
            <li key={member.id} className="flex items-center gap-5">
              <Portrait member={member} className="w-20" sizes="5rem" />
              <div>
                <h3 className="text-xl font-semibold leading-tight">{member.name}</h3>
                <p className="mt-1 font-medium text-accent-text">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
