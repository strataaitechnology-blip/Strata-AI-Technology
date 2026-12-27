import { SocialLinks } from "@/components/ui/social-links";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const { email, phone, address, city } = siteConfig.contact;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-surface-strong py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 id="contact-heading" className="text-3xl font-semibold sm:text-5xl">
            Tell us what you need
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            A few lines is enough. Someone from our team will reply within 24 hours with honest advice
            and a next step.
          </p>
          <address className="mt-8 space-y-2 text-lg not-italic">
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
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
