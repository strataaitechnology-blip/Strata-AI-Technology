import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LoopVideo } from "@/components/ui/loop-video";

export function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="relative overflow-hidden bg-[#061022] text-white">
      <LoopVideo name="closing" className="absolute inset-0 h-full w-full opacity-70" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#061022] via-[#061022]/85 to-transparent" />
      <Container className="relative py-24 sm:py-32">
        <h2 id="closing-heading" className="max-w-xl text-4xl font-semibold leading-[1.08] text-white sm:text-6xl sm:leading-[1.05]">
          Have something in mind?
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-100 sm:text-xl">
          Tell us about it. You&rsquo;ll hear back within 24 hours, with honest advice and a next step.
        </p>
        <ButtonLink href="/#contact" size="lg" className="mt-9">
          Start your project
        </ButtonLink>
      </Container>
    </section>
  );
}
