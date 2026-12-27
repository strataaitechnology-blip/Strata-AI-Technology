"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { homeServices } from "@/data/home";

export function ServicesRow() {
  const row = useRef<HTMLUListElement>(null);
  const move = (direction: number) => {
    const card = row.current?.firstElementChild;
    if (!row.current || !card) return;
    row.current.scrollBy({ left: direction * (card.clientWidth + 20), behavior: "smooth" });
  };

  return (
    <section id="services" aria-labelledby="services-heading" className="overflow-hidden bg-surface-strong py-16 sm:py-24">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 id="services-heading" className="text-3xl font-semibold sm:text-5xl">
            Our services
          </h2>
          <div className="hidden gap-2 sm:flex">
            {[
              { step: -1, label: "Previous services", Icon: ChevronLeft },
              { step: 1, label: "More services", Icon: ChevronRight },
            ].map(({ step, label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => move(step)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-white"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <ul
          ref={row}
          className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mr-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:ml-0 lg:scroll-px-0 lg:pl-0 lg:pr-12"
        >
          {homeServices.map((service) => (
            <li key={service.title} className="w-[82vw] max-w-[23rem] shrink-0 snap-start">
              <Link
                href={service.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl bg-white"
              >
                <div className="flex-1 p-7">
                  <h3 className="text-[1.7rem] font-semibold leading-tight">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.text}</p>
                  <span className="mt-5 inline-block font-semibold text-accent-text underline-offset-4 group-hover:underline">
                    Learn more
                  </span>
                </div>
                <div style={{ background: `linear-gradient(#fff, ${service.tint} 75%)` }}>
                  <Image
                    src={service.image}
                    alt=""
                    width={1100}
                    height={700}
                    sizes="(min-width: 640px) 23rem, 82vw"
                    className="film-on-page aspect-[11/7] w-full object-cover"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
