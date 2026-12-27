import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LoopVideo } from "@/components/ui/loop-video";

export function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="relative isolate overflow-hidden bg-background">
      <LoopVideo name="colour-closing" className="film-on-page absolute inset-0 -z-10 h-full w-full max-md:opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-transparent"
      />
      <Container className="py-24 sm:py-32">
        <h2 id="closing-heading" className="max-w-xl text-4xl font-semibold leading-[1.08] sm:text-6xl sm:leading-[1.05]">
          Have something in mind?
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted sm:text-xl">
          Tell us about it. You&rsquo;ll hear back within 24 hours, with honest advice and a next step.
        </p>
        <ButtonLink href="/#contact" size="lg" className="mt-9">
          Start your project
        </ButtonLink>
      </Container>
    </section>
  );
}
