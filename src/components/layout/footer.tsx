"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SocialLinks } from "@/components/ui/social-links";
import { siteConfig } from "@/config/site";
import { footerNav, footerServiceLinks, legalNav } from "@/data/navigation";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  function handleLinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (
      typeof window !== "undefined" &&
      window.location.pathname === "/" &&
      href.startsWith("/#")
    ) {
      e.preventDefault();
      const id = href.replace("/#", "");
      if (id === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "/");
      } else {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `#${id}`);
        }
      }
    }
  }

  return (
    <nav aria-label={title} suppressHydrationWarning>
      <h2 className="text-xs font-semibold tracking-[0.12em] uppercase text-foreground" suppressHydrationWarning>
        {title}
      </h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}-${link.href}`}>
            <Link
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm text-muted transition-colors hover:text-accent cursor-pointer"
              suppressHydrationWarning
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    /* force-dark = Deep Navy #0A1929 background */
    <footer className="force-dark border-t border-border" suppressHydrationWarning>
      <Container className="pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div className="max-w-sm">
            <Logo compact={false} variant="dark" />
            <p className="mt-5 text-sm leading-relaxed text-muted" suppressHydrationWarning>
              {siteConfig.footerDescription}
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterColumn title="Navigation" links={footerNav} />
            <FooterColumn title="Services" links={footerServiceLinks} />
            <FooterColumn title="Legal" links={legalNav} />
          </div>
        </div>

        {/* Bottom bar — teal accent on copyright link */}
        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} STRATA AI Technologies. All rights
            reserved.
          </p>
          <p>
            Built with{" "}
            <span className="text-accent" aria-label="love">
              ♥
            </span>{" "}
            for growing businesses.
          </p>
        </div>
      </Container>
    </footer>
  );
}

