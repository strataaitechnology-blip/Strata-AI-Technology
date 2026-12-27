import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

/** Closing call to action on the inner pages. */
export function CtaBand({
  exploreHref = "/services",
  contactHref = "/contact",
}: {
  exploreHref?: string;
  contactHref?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-surface-strong py-16 sm:py-24">
      <Container className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div className="max-w-2xl">
          <h2 id="cta-heading" className="text-3xl font-semibold leading-[1.1] sm:text-5xl sm:leading-[1.08]">
            Ready to make your business run smoother?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Tell us your idea or the problem that slows you down. We will help you choose the simplest
            way to build it.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={contactHref} size="lg">
            Start your project
          </ButtonLink>
          <ButtonLink href={exploreHref} variant="secondary" size="lg">
            Explore our services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
