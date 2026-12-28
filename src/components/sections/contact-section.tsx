import { Suspense } from "react";
import { SocialLinks } from "@/components/ui/social-links";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const { email, phone, address, city } = siteConfig.contact;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-surface-strong py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 id="contact-heading" className="type-section">
            Tell us what you need
          </h2>
          <p className="mt-4 max-w-md type-lead text-muted">
            A few lines is enough. Someone from our team will reply within 24 hours with honest advice
            and a next step.
          </p>
          <address className="mt-7 space-y-1.5 not-italic">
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
            <p>{address ?? city}</p>
          </address>
          <SocialLinks className="mt-8" />
        </div>
        <div className="bg-background p-6 sm:p-10">
          {/* The form reads ?service= from the address, which only the browser knows. Without this
              boundary the whole page would wait for it and be sent as "Loading…". */}
          <Suspense fallback={<div aria-hidden="true" className="min-h-[56.5rem] sm:min-h-[41rem]" />}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
