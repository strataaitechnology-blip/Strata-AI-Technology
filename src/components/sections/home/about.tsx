import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeNumbers } from "@/data/home";

export function HomeAbout() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-10 sm:py-12 xl:py-14">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <h2 id="about-heading" className="type-section">
            We learn how your business runs first
          </h2>
          <div>
            <p className="type-lead text-muted">
              Then we build something that fits it. We explain things in plain words, and we agree the
              work, the price and the dates in writing before we start.
            </p>
            <p className="mt-3 type-body text-muted">
              We are a{" "}
              <Link href="/software-house-islamabad" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-accent">
                software house in Islamabad
              </Link>
              , and we also build{" "}
              <Link href="/app-development-uk" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-accent">
                apps and software for UK businesses
              </Link>
              .
            </p>
            <Link
              href="/about"
              className="mt-3 inline-block type-body font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              More about us
            </Link>
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-8">
          {homeNumbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-t border-border-strong pt-4">
              <dt className="mt-1.5 text-sm leading-snug text-muted">{label}</dt>
              <dd className="text-3xl font-medium leading-none tracking-[-0.03em] text-foreground sm:text-4xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
