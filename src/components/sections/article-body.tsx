import type { ArticleBlock } from "@/types";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mt-10 text-lg leading-[1.75] text-foreground">
      {blocks.map((block, index) => {
        if ("heading" in block) {
          return (
            <h2 key={index} className="mb-3 mt-10 text-2xl font-semibold leading-snug">
              {block.heading}
            </h2>
          );
        }
        if ("list" in block) {
          return (
            <ul key={index} className="mb-5 list-disc space-y-2 pl-6 marker:text-accent">
              {block.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if ("sources" in block) {
          return (
            <div key={index} className="mt-12 border-t border-border-strong pt-6 text-base">
              <h2 className="font-semibold">Sources</h2>
              <ul className="mt-2 space-y-1">
                {block.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-text underline-offset-4 hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <p key={index} className="mb-5">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
