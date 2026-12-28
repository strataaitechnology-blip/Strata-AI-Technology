import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Areas, developers, leaders, Portrait } from "@/components/sections/team-list";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Our Team",
  description:
    "Meet the STRATA AI Technologies team: Fazal, Director, Dr Nabeela Kausar, CEO with a PhD in Artificial Intelligence, and our developers Adnan, Munib and Azher.",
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
      <PageHero
        title="The people behind STRATA"
        description="We are a small team, so you will know who is working on your project and what each person is responsible for."
        breadcrumbs={[{ label: "Team" }]}
      />

      <Section labelledBy="leadership-heading">
        <Container>
          <h2 id="leadership-heading" className="text-3xl font-semibold sm:text-5xl">
            Leadership
          </h2>
          <ul className="mt-10 space-y-14 sm:mt-12 lg:space-y-16">
            {leaders.map((member) => (
              <li
                key={member.id}
                className="grid gap-7 sm:grid-cols-[12rem_1fr] sm:gap-10 lg:grid-cols-[17rem_1fr_17rem] lg:gap-14"
              >
                <Portrait
                  member={member}
                  className="w-40 self-start sm:w-full"
                  sizes="(min-width: 1024px) 17rem, 12rem"
                />
                <div>
                  <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">{member.name}</h3>
                  <p className="mt-2 text-xl font-medium text-accent-text">{member.role}</p>
                  {member.credential ? <p className="mt-1 text-lg font-medium">{member.credential}</p> : null}
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{member.bio}</p>
                </div>
                <div className="sm:col-start-2 lg:col-start-3">
                  <p className="pb-3 font-semibold">Responsible for</p>
                  <Areas member={member} />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="development-heading" className="border-t border-border">
        <Container>
          <h2 id="development-heading" className="text-3xl font-semibold sm:text-5xl">
            Development
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-14 sm:mt-12 lg:grid-cols-3">
            {developers.map((member) => (
              <li key={member.id} className="flex flex-col">
                <div className="flex items-end gap-5">
                  <Portrait member={member} className="w-28" sizes="7rem" />
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight">{member.name}</h3>
                    <p className="mt-1.5 font-medium text-accent-text">{member.role}</p>
                  </div>
                </div>
                <p className="mb-7 mt-6 text-lg leading-relaxed text-muted">{member.bio}</p>
                <Areas member={member} className="mt-auto" />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        labelledBy="promises-heading"
        className="bg-[url(/images/art/daylight-lilac.webp)] bg-cover bg-[position:60%_20%]"
      >
        <Container>
          <h2 id="promises-heading" className="max-w-2xl text-3xl font-semibold sm:text-5xl">
            What you can count on
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ title, text }) => (
              <div key={title} className="border-t border-[#14171c]/25 pt-5">
                <dt className="text-xl font-semibold leading-snug">{title}</dt>
                <dd className="mt-2 leading-relaxed text-[#3b4250]">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[#3b4250]">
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
