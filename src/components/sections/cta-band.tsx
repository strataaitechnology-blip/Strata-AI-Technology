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
    <section aria-labelledby="cta-heading" className="bg-surface-strong py-10 sm:py-12 xl:py-14">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-2xl">
          <h2 id="cta-heading" className="type-section">
            Ready to make your business run smoother?
          </h2>
          <p className="mt-2 type-lead text-muted">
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
