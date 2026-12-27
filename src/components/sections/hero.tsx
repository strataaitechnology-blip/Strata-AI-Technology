import { HeroSlider } from "@/components/sections/home/hero-slider";
import { ButtonLink } from "@/components/ui/button";
import { homePhoto } from "@/data/home";

const titleClass =
  "text-[clamp(2.6rem,4.7vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em]";
const textClass =
  "mt-5 max-w-[30rem] text-lg leading-relaxed text-foreground/80 sm:mt-6 sm:text-xl sm:leading-relaxed";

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
                We&rsquo;re a software house in Islamabad. We build websites, mobile apps and business
                software for companies in Pakistan, the UK, the USA and Europe.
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
