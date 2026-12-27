import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SurvivalChart } from "@/components/ui/survival-chart";
import { projects } from "@/data/projects";

export function Work() {
  const [survival, skin] = projects;
  const linkClass =
    "font-medium text-accent-text underline decoration-1 underline-offset-[5px] hover:decoration-2";

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="bg-surface-strong py-16 sm:py-24">
      <Container>
        <h2 id="portfolio-heading" className="text-3xl font-semibold sm:text-5xl">
          Work you can check
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Two of our research projects are public, code included. Open them and see how we work.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <SurvivalChart />
          <div className="lg:pt-2">
            <h3 className="text-2xl font-semibold leading-snug sm:text-3xl">
              Which patients survive head and neck cancer, and why?
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We trained models on the records of more than 500 patients. For each prediction, the
              model shows which facts it relied on, such as age, tumour stage or lymph node spread,
              so a doctor can question it.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/portfolio/${survival.slug}`} className={linkClass}>
                About this project
              </Link>
              <a href={survival.projectUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Code on GitHub<span className="sr-only"> for the survival project (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-4 border-t border-border-strong pt-10 lg:grid-cols-[1.35fr_1fr]">
          <h3 className="max-w-xl text-2xl font-semibold leading-snug sm:text-3xl">
            Telling eight kinds of skin lesion apart from a photo
          </h3>
          <div>
            <p className="text-lg leading-relaxed text-muted">
              Five image-recognition models each look at the photo, then vote. It is research, not a
              medical device.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/portfolio/${skin.slug}`} className={linkClass}>
                About this project
              </Link>
              <a href={skin.projectUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Code on GitHub<span className="sr-only"> for the skin lesion project (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
