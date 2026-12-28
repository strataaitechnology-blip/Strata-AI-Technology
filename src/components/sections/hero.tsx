import { HeroSlider } from "@/components/sections/home/hero-slider";
import { ButtonLink } from "@/components/ui/button";
import { homePhoto } from "@/data/home";

const titleClass =
  "text-[clamp(2.125rem,3.6vw,3.375rem)] font-semibold leading-[1.08] tracking-[-0.032em]";
const textClass =
  "type-lead mt-5 max-w-[29rem] text-foreground/80";

export function Hero() {
  return (
    <HeroSlider
      slides={[
        {
          name: "What we do",
          video: "light-build",
          wall: "daylight-lilac",
          photo: homePhoto,
          content: (
            <>
              <h1 id="hero-heading" className={titleClass}>
                <span className="block">You imagine it.</span>{" "}
                <span className="block">We build it.</span>
              </h1>
              <p className={textClass}>
                The world won&rsquo;t wait. New ideas are transforming businesses every day. At Strata AI
                Technologies, we turn innovation into opportunity, helping your business stay ahead, work
                smarter and grow faster.
              </p>
              <ButtonLink href="/#contact" size="lg" className="mt-7 sm:mt-9">
                Start your project
              </ButtonLink>
            </>
          ),
        },
        {
          name: "Our work",
          video: "light-recovero",
          wall: "daylight-apricot",
          content: (
            <>
              <h2 className={titleClass}>
                <span className="block">Broken down?</span>{" "}
                <span className="block">Let the trucks bid.</span>
              </h2>
              <p className={textClass}>
                We built Recovero. It broadcasts each job to recovery truck operators, and they bid for
                it online.
              </p>
              <ButtonLink href="/portfolio" size="lg" className="mt-7 sm:mt-9">
                See our work
              </ButtonLink>
            </>
          ),
        },
        {
          name: "Automation",
          video: "light-automation",
          wall: "daylight-mint",
          content: (
            <>
              <h2 className={titleClass}><span className="block">One order in.</span>{" "}
                <span className="block">The rest is done.</span></h2>
              <p className={textClass}>
                We connect the tools you already use, so stock, invoices and customer messages follow
                on their own. Your team approves the important steps.
              </p>
              <ButtonLink href="/services/business-automation" size="lg" className="mt-7 sm:mt-9">
                How automation works
              </ButtonLink>
            </>
          ),
        },
      ]}
    />
  );
}
