import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeNumbers } from "@/data/home";

export function HomeAbout() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <h2 id="about-heading" className="text-3xl font-semibold leading-[1.1] sm:text-5xl sm:leading-[1.08]">
            We learn how your business runs first
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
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
        <dl className="mt-14 grid gap-10 sm:grid-cols-3">
          {homeNumbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-t-[3px] border-accent pt-6">
              <dt className="mt-2 text-lg text-foreground">{label}</dt>
              <dd className="text-7xl font-normal leading-none tracking-[-0.05em] text-accent sm:text-[5.5rem]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
