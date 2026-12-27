import Link from "next/link";
import { Container } from "@/components/ui/container";
import { faqs } from "@/data/faqs";
import { homeFaqIds } from "@/data/home";

export function Questions() {
  const items = homeFaqIds.flatMap((id) => faqs.filter((faq) => faq.id === id));

  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-border py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 id="faq-heading" className="text-3xl font-semibold sm:text-5xl">
            Before you ask
          </h2>
          <Link
            href="/faq"
            className="mt-5 inline-block font-medium text-accent-text underline underline-offset-[5px] hover:decoration-2"
          >
            Read all the questions
          </Link>
        </div>
        <div className="border-b border-border-strong">
          {items.map((faq) => (
            <details key={faq.id} className="group border-t border-border-strong">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="text-2xl leading-none text-accent group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
