import Link from "next/link";
import { Enter } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

/** Compact hero for inner pages with clean enterprise styling. */
export function PageHero({ title, description, breadcrumbs = [] }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-heading"
      className="bg-surface-strong"
    >
      <Container className="pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-14">
        <Enter>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li>
                <Link
                  href="/"
                  className="font-medium transition-colors hover:text-accent-text"
                >
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-muted/40">
                    /
                  </span>
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="font-medium transition-colors hover:text-accent-text"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={
                        index === breadcrumbs.length - 1 ? "page" : undefined
                      }
                      className="font-medium text-foreground"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Enter>
        <Enter delay={0.06}>
          <h1
            id="page-heading"
            className="max-w-4xl type-page text-primary"
          >
            {title}
          </h1>
        </Enter>
        <Enter delay={0.12}>
          <p className="mt-4 max-w-2xl type-lead text-muted">
            {description}
          </p>
        </Enter>
      </Container>
    </section>
  );
}
