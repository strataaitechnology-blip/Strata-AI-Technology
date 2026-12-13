import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { about } from "@/data/about";
import { principles } from "@/data/principles";
import { processSteps } from "@/data/process";
import { technologyGroups } from "@/data/technologies";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "STRATA AI Technologies is an Islamabad-based software and AI company building websites, mobile apps, custom software, and practical automation for businesses in Pakistan and internationally.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero
        title="About Us"
        description={about.intro}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Section labelledBy="about-intro-heading">
        <Container className="max-w-3xl">
          <h2
            id="about-intro-heading"
            className="text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            An AI-focused research and development company
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            We treat software as a way to solve everyday operational problems: how customers find you, how orders are
            tracked, and how repetitive work is handled. Research and development here means studying the real workflow
            first, then building tools that fit it — including AI where it reduces routine work without removing human
            control.
          </p>
        </Container>
      </Section>

      <Section labelledBy="mission-vision-heading" tone="muted">
        <Container>
          <h2 id="mission-vision-heading" className="sr-only">
            Mission and vision
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {[
              { ...about.mission, icon: Target },
              { ...about.vision, icon: Eye },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-xs">
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.8} />
                  <h3 className="mt-4 text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="approach-heading">
        <Container>
          <h2
            id="approach-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            How we approach real-world problems
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <li key={step.id} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-xs font-bold text-accent-text">{step.step}</p>
                <h3 className="mt-2 text-base font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section labelledBy="expertise-heading" tone="muted">
        <Container>
          <h2
            id="expertise-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            Technical expertise
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {technologyGroups.map((group) => (
              <li key={group.id} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">{group.title}</h3>
                <p className="mt-2 text-sm text-muted">{group.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="principles-heading">
        <Container>
          <h2
            id="principles-heading"
            className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-primary"
          >
            Research and development principles
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {principles.map((principle) => (
              <li key={principle.id} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
