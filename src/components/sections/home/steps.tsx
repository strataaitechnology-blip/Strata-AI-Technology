import { Container } from "@/components/ui/container";
import { homeSteps } from "@/data/home";

export function Steps() {
  return (
    <section id="process" aria-labelledby="process-heading" className="py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 id="process-heading" className="text-3xl font-semibold sm:text-5xl">
          How a project goes
        </h2>
        <ol className="space-y-8">
          {homeSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
              <span aria-hidden="true" className="text-2xl font-semibold leading-tight text-accent">
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl font-semibold leading-tight">{step.title}</h3>
                <p className="mt-2 max-w-xl text-lg leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
