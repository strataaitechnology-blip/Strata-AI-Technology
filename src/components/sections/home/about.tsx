import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeNumbers } from "@/data/home";

export function HomeAbout() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-14 sm:py-20">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <h2 id="about-heading" className="type-section">
            We learn how your business runs first
          </h2>
          <div>
            <p className="type-lead text-muted">
              Then we build something that fits it. We explain things in plain words, and we agree the
              work, the price and the dates in writing before we start.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-block font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              More about us
            </Link>
          </div>
        </div>
        <dl className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
          {homeNumbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-t border-border-strong pt-6">
              <dt className="mt-2 text-sm leading-snug text-muted sm:text-base">{label}</dt>
              <dd className="text-4xl font-medium leading-none tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
