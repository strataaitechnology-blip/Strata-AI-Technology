import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { PlacePage } from "@/data/places";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";

/** A page for the businesses we serve in one country. Each has its own wording: never copy one to make another. */
export function PlaceLanding({ page }: { page: PlacePage }) {
  return (
    <>
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.linkLabel, path: page.path },
        ])}
      />
      <JsonLd
        id="service-jsonld"
        data={serviceJsonLd({
          name: page.metaTitle,
          description: page.metaDescription,
          path: page.path,
          areaServed: [page.country],
        })}
      />
      <JsonLd id="faq-jsonld" data={faqJsonLd(page.questions)} />

      <PageHero
        title={page.title}
        description={page.description}
        breadcrumbs={[{ label: page.linkLabel }]}
        aside={
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <Image
              src={page.image.src}
              alt={page.image.alt}
              fill
              sizes="(min-width: 768px) 19rem, 100vw"
              className="object-cover"
              preload
            />
          </div>
        }
      />

      <Section labelledBy="place-intro-heading">
        <Container className="grid gap-4 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <h2 id="place-intro-heading" className="type-section">
            {page.introHeading}
          </h2>
          <div className="max-w-2xl space-y-4 type-lead text-muted">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {page.introLink ? (
              <Link
                href={page.introLink.href}
                className="inline-block type-body font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                {page.introLink.label}
              </Link>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section labelledBy="place-build-heading" className="bg-surface-strong">
        <Container>
          <h2 id="place-build-heading" className="type-section">
            {page.buildHeading}
          </h2>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
            {page.build.map(({ title, text, href }) => (
              <li key={title} className="group relative border-t border-border-strong pt-4">
                <h3 className="type-item">
                  <Link
                    href={href}
                    className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                  >
                    {title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="place-work-heading">
        <Container>
          <h2 id="place-work-heading" className="type-section">
            {page.workHeading}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {page.work.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-accent pt-4">
                <dt className="type-item">{title}</dt>
                <dd className="mt-1.5 type-body text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section labelledBy="place-questions-heading" className="border-t border-border">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <h2 id="place-questions-heading" className="type-section">
            Common questions
          </h2>
          <dl className="border-b border-border-strong">
            {page.questions.map(({ question, answer }) => (
              <div key={question} className="border-t border-border-strong py-4">
                <dt className="type-item">{question}</dt>
                <dd className="mt-1.5 max-w-2xl type-body text-muted">{answer}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
