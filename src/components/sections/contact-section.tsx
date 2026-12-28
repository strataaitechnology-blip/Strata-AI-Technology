import Link from "next/link";
import { Suspense } from "react";
import { SocialLinks } from "@/components/ui/social-links";
import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/components/ui/whatsapp-button";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const { email, phone, address, offices } = siteConfig.contact;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-surface-strong py-10 sm:py-12 xl:py-14">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <div>
          <h2 id="contact-heading" className="type-section">
            Tell us what you need
          </h2>
          <p className="mt-3 max-w-md type-lead text-muted">
            A few lines is enough. Someone from our team will reply within 24 hours with honest advice
            and a next step.
          </p>
          <address className="mt-5 space-y-1 type-body not-italic">
            {email ? (
              <a
                href={`mailto:${email}`}
                className="block break-words font-medium underline decoration-border-strong underline-offset-[6px] hover:decoration-accent"
              >
                {email}
              </a>
            ) : null}
            {phone ? (
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="block font-medium">
                {phone}
              </a>
            ) : null}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-fit font-medium underline decoration-border-strong underline-offset-[6px] hover:decoration-accent"
            >
              Message us on WhatsApp
            </a>
            {address ? <p>{address}</p> : null}
            <ul className="space-y-1 pt-2">
              {offices.map((office) => (
                <li key={office.place}>
                  <Link
                    href={office.href}
                    className="inline-block underline decoration-border-strong underline-offset-[6px] hover:decoration-accent"
                  >
                    {office.place}
                  </Link>
                </li>
              ))}
            </ul>
          </address>
          <SocialLinks className="mt-5" />
        </div>
        <div className="rounded-lg bg-background p-5 sm:p-7">
          {/* The form reads ?service= from the address, which only the browser knows. Without this
              boundary the whole page would wait for it and be sent as "Loading…". */}
          <Suspense fallback={<div aria-hidden="true" className="min-h-[50.5rem] sm:min-h-[36.2rem]" />}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
