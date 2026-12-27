import Link from "next/link";
import { HeroSlider } from "@/components/sections/home/hero-slider";
import { ButtonLink } from "@/components/ui/button";
import { homePhoto } from "@/data/home";
import { projects } from "@/data/projects";

const titleClass =
  "text-[clamp(2.6rem,4.7vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white";
const textClass =
  "mt-5 max-w-[30rem] text-lg leading-relaxed text-slate-100 sm:mt-6 sm:text-xl sm:leading-relaxed";
const lightButton =
  "mt-7 inline-flex h-12 items-center rounded-lg bg-white px-6 font-semibold text-[#0a192f] transition-colors hover:bg-slate-200 sm:mt-9";

export function Hero() {
  return (
    <HeroSlider
      slides={[
        {
          name: "What we do",
          video: "hero-build",
          photo: homePhoto,
          color: "#0a1a3a",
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
          name: "Automation",
          video: "hero-automation",
          color: "#1249da",
          content: (
            <>
              <h2 className={titleClass}><span className="block">One order in.</span>{" "}
                <span className="block">The rest is done.</span></h2>
              <p className={textClass}>
                We connect the tools you already use, so stock, invoices and customer messages follow
                on their own. Your team approves the important steps.
              </p>
              <Link href="/services/business-automation" className={lightButton}>
                How automation works
              </Link>
            </>
          ),
        },
        {
          name: "Research",
          video: "hero-research",
          color: "#061022",
          content: (
            <>
              <h2 className={titleClass}>AI a doctor can question</h2>
              <p className={textClass}>
                Our cancer research model predicts survival, then shows which facts it relied on, such
                as age, tumour stage or lymph node spread.
              </p>
              <Link href={`/portfolio/${projects[0].slug}`} className={lightButton}>
                See the project
              </Link>
            </>
          ),
        },
      ]}
    />
  );
}
