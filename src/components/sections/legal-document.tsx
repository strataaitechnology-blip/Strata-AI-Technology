import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import type { LegalSection, LegalTable } from "@/types";

interface LegalDocumentProps {
  sections: LegalSection[];
}

function formatLegalDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function LegalTableView({ table }: { table: LegalTable }) {
  return (
    <div className="relative z-10 overflow-x-auto overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full min-w-[28rem] border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="bg-surface px-4 py-3 font-semibold text-primary"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")} className="align-top">
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${index}`}
                  className="border-t border-border bg-card px-4 py-3 text-muted"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LegalBlocks({
  paragraphs,
  list,
  table,
}: {
  paragraphs?: string[];
  list?: string[];
  table?: LegalTable;
}) {
  return (
    <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
      {paragraphs?.map((paragraph, index) => (
        <p key={`${paragraph.slice(0, 40)}-${index}`}>{paragraph}</p>
      ))}
      {list ? (
        <ul className="space-y-2">
          {list.map((item, index) => (
            <li key={`${item.slice(0, 40)}-${index}`} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {table ? <LegalTableView table={table} /> : null}
    </div>
  );
}

/** Renders a long-form legal page with a table of contents. */
export function LegalDocument({ sections }: LegalDocumentProps) {
  return (
    <section aria-label="Document" className="py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-semibold tracking-[0.1em] uppercase text-primary">
              On this page
            </p>
            <ol className="mt-4 space-y-2.5 border-l-2 border-border pl-4 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-muted transition-colors hover:text-accent-text"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 max-w-3xl [overflow-wrap:anywhere]">
          <p className="text-xs text-muted">
            Effective Date: {formatLegalDate(siteConfig.legal.effectiveDate)}
          </p>
          <p className="mt-1 text-xs text-muted">
            Last Updated: {formatLegalDate(siteConfig.legal.lastUpdated)}
          </p>

          <div className="mt-12 space-y-12">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
              >
                <h2
                  id={`${section.id}-title`}
                  className="text-lg font-semibold text-primary sm:text-xl"
                >
                  {section.title}
                </h2>
                <LegalBlocks
                  paragraphs={section.paragraphs}
                  list={section.list}
                  table={section.table}
                />
                {section.subsections?.map((subsection) => (
                  <section
                    key={subsection.id}
                    id={subsection.id}
                    aria-labelledby={`${subsection.id}-title`}
                    className="mt-8"
                  >
                    <h3
                      id={`${subsection.id}-title`}
                      className="text-base font-semibold text-primary"
                    >
                      {subsection.title}
                    </h3>
                    <LegalBlocks
                      paragraphs={subsection.paragraphs}
                      list={subsection.list}
                      table={subsection.table}
                    />
                  </section>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-14">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-text transition-colors hover:text-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to the main website
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
