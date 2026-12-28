import Image from "next/image";
import { Container } from "@/components/ui/container";
import { homeClients } from "@/data/home";

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-10 sm:py-12 xl:py-14">
      <Container className="grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
        <div>
          <h2 id="clients-heading" className="type-section">
            Who we work with
          </h2>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {homeClients.map(({ name, text }) => (
              <div key={name} className="border-t border-border-strong py-4">
                <dt className="type-item">{name}</dt>
                <dd className="mt-1 max-w-lg type-body text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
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
