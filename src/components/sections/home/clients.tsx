import Image from "next/image";
import { Container } from "@/components/ui/container";
import { homeClients } from "@/data/home";

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 id="clients-heading" className="type-section">
            Who we work with
          </h2>
          <dl className="mt-8">
            {homeClients.map(({ name, text }) => (
              <div key={name} className="border-t border-border-strong py-5">
                <dt className="type-item">{name}</dt>
                <dd className="mt-1 max-w-lg type-body text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-xl">
          <Image
            src="/images/art/phones-lilac.jpg"
            alt="Sample app screens: a shop, an order on its way, and a booking calendar"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
