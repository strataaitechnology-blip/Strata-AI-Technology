import { Container } from "@/components/ui/container";
import { homeSteps } from "@/data/home";

export function Steps() {
  return (
    <section id="process" aria-labelledby="process-heading" className="py-10 sm:py-12 xl:py-14">
      <Container>
        <h2 id="process-heading" className="type-section">
          How a project goes
        </h2>
        <ol className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {homeSteps.map((step, index) => (
            <li key={step.title} className="border-t border-border-strong pt-4">
              <h3 className="type-item flex gap-2.5">
                <span aria-hidden="true" className="text-accent">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
