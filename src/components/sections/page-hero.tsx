import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  /** A picture beside the title on larger screens. */
  aside?: ReactNode;
}

/** Compact hero for inner pages with clean enterprise styling. */
export function PageHero({ title, description, breadcrumbs = [], aside }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-heading"
      className="bg-surface-strong"
    >
      <Container className="pb-9 pt-8 sm:pb-10 sm:pt-9 xl:pb-12 xl:pt-11">
        <nav aria-label="Breadcrumb" className="mb-4">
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
        <div className={aside ? "grid items-center gap-6 md:grid-cols-[1fr_19rem] md:gap-12" : undefined}>
          <div>
            <h1 id="page-heading" className="max-w-4xl type-page text-primary">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl type-lead text-muted">{description}</p>
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
