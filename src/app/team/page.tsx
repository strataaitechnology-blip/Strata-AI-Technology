import type { Metadata } from "next";
import Image from "next/image";
import { User } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { team } from "@/data/team";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Team",
  description:
    "The STRATA AI Technologies team. Named profiles are published here as they are approved.",
  path: "/team",
});

export default function TeamPage() {
  const members = team.filter((member) => !member.isPlaceholder && member.name);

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
        description="Engineers, designers, and operators who build STRATA AI Technologies products. Individual names and photos are added here when they are ready to publish."
        breadcrumbs={[{ label: "Team" }]}
      />

      <Section labelledBy="team-list-heading">
        <Container>
          <h2 id="team-list-heading" className="sr-only">
            Team members
          </h2>
          {members.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
              <p className="text-lg font-semibold text-primary">Team profiles coming next</p>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
                We have not published individual names, photos, or biographies on this page yet. Roles described on the
                homepage are placeholders until real profiles are supplied.
              </p>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <li key={member.id} className="rounded-2xl border border-border bg-card p-7">
                  <div className="flex items-center gap-4">
                    {member.photo ? (
                      <Image
                        src={member.photo.src}
                        alt={member.photo.alt}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                        <User className="h-7 w-7" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-lg font-bold text-primary">{member.name}</h3>
                      <p className="text-xs font-semibold text-accent-text">{member.role}</p>
                    </div>
                  </div>
                  {member.bio ? <p className="mt-5 text-sm leading-relaxed text-muted">{member.bio}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
