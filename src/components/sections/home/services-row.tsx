import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeServices } from "@/data/home";

/** All five services in one row on a computer, two across on a tablet, a list on a phone. */
export function ServicesRow() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface-strong py-10 sm:py-12 xl:py-14">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="services-heading" className="type-section">
            Our services
          </h2>
          <Link href="/services" className="type-body font-semibold text-accent-text underline-offset-4 hover:underline">
            See all services
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {homeServices.map((service) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="group flex h-full items-stretch overflow-hidden rounded-lg bg-white transition-shadow hover:shadow-[0_10px_30px_-12px_rgb(20_23_28/0.18)] lg:flex-col"
              >
                <div
                  className="flex w-28 shrink-0 items-center lg:order-2 lg:block lg:w-full"
                  style={{ background: `linear-gradient(#fff, ${service.tint} 75%)` }}
                >
                  <Image
                    src={service.image}
                    alt=""
                    width={1100}
                    height={700}
                    sizes="(min-width: 1024px) 20vw, 14rem"
                    className="film-on-page aspect-[11/7] w-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4 lg:pb-3">
                  <h3 className="type-item underline-offset-4 group-hover:underline">{service.title}</h3>
                  <p className="mt-1 text-sm leading-normal text-muted">{service.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
