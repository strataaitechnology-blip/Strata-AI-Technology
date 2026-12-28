import { Container } from "@/components/ui/container";
import { homeSteps } from "@/data/home";

export function Steps() {
  return (
    <section id="process" aria-labelledby="process-heading" className="py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 id="process-heading" className="type-section">
          How a project goes
        </h2>
        <ol className="space-y-8">
          {homeSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
              <span aria-hidden="true" className="type-item text-accent">
                {index + 1}
              </span>
              <div>
                <h3 className="type-item">{step.title}</h3>
                <p className="mt-1 max-w-xl type-body text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
