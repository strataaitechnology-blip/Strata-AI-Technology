import Image from "next/image";
import { Container } from "@/components/ui/container";
import { homeClients } from "@/data/home";

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 id="clients-heading" className="text-3xl font-semibold sm:text-5xl">
            Who we work with
          </h2>
          <dl className="mt-10">
            {homeClients.map(({ name, text }) => (
              <div key={name} className="border-t border-border-strong py-5">
                <dt className="text-xl font-semibold">{name}</dt>
                <dd className="mt-1.5 max-w-lg text-lg leading-relaxed text-muted">{text}</dd>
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
