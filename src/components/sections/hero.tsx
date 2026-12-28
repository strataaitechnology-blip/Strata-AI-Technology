import type { ReactNode } from "react";
import { ArrowUpRight, Clock, FileCheck, MapPin, TrendingUp } from "lucide-react";
import { HeroSlider } from "@/components/sections/home/hero-slider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homePhoto } from "@/data/home";

const titleClass =
  "text-[clamp(2.125rem,3.6vw,3.375rem)] font-semibold leading-[1.08] tracking-[-0.032em]";
const textClass =
  "type-lead mt-5 max-w-[29rem] text-foreground/80";

/** The slide's own link, and a way to get in touch, side by side. */
function HeroButtons({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
      <ButtonLink href={href} size="lg" className="max-sm:px-4">
        {children}
        <ArrowUpRight className="h-4 w-4 max-sm:hidden" aria-hidden="true" />
      </ButtonLink>
      <ButtonLink href="/#contact" size="lg" variant="secondary" className="max-sm:px-4">
        Get in touch
        <ArrowUpRight className="h-4 w-4 max-sm:hidden" aria-hidden="true" />
      </ButtonLink>
    </div>
  );
}

const points = [
  { text: "Offices in Islamabad and Manchester", Icon: MapPin },
  { text: "Grow your business, win more customers", Icon: TrendingUp },
  { text: "Everything agreed in writing", Icon: FileCheck },
  { text: "A reply within 24 hours", Icon: Clock },
];

/** A thin strip under the slider: four short reasons to trust us. All are explained elsewhere on the site. */
function HeroPoints() {
  return (
    <div className="border-b border-border bg-white">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 py-4 lg:flex lg:h-[4.25rem] lg:items-center lg:justify-between lg:gap-0 lg:py-0 lg:max-2xl:pr-10">
          {points.map(({ text, Icon }) => (
            <li
              key={text}
              className="flex items-center gap-3 text-sm font-medium leading-snug lg:gap-2 lg:border-l lg:border-border-strong lg:pl-3 lg:text-[0.8125rem] xl:gap-3 lg:first:border-l-0 lg:first:pl-0 xl:pl-6 xl:text-[0.9375rem] 2xl:pl-8"
            >
              <Icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <HeroSlider
        slides={[
          {
            name: "What we do",
            film: { name: "draw-code-app", ratio: 1400 / 860, seconds: 10, height: "min(38rem, 77svh)", width: "57vw" },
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
                <HeroButtons href="/services">Explore our services</HeroButtons>
              </>
            ),
          },
          {
            name: "Our work",
            film: { name: "recovery-job", ratio: 1080 / 860, seconds: 18, height: "min(34rem, 77svh)", width: "50vw", inset: true },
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
                <HeroButtons href="/portfolio">See our work</HeroButtons>
              </>
            ),
          },
          {
            name: "Automation",
            film: { name: "order-flow", ratio: 1260 / 860, seconds: 12, height: "min(36rem, 71svh)", width: "52vw" },
            wall: "daylight-mint",
            content: (
              <>
                <h2 className={titleClass}><span className="block">One order in.</span>{" "}
                  <span className="block">The rest is done.</span></h2>
                <p className={textClass}>
                  We connect the tools you already use, so stock, invoices and customer messages follow
                  on their own. Your team approves the important steps.
                </p>
                <HeroButtons href="/services/business-automation">How automation works</HeroButtons>
              </>
            ),
          },
        ]}
      />
      <HeroPoints />
    </>
  );
}
