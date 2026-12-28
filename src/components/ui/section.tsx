import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  /**
   * "default"  = white (#FFFFFF)
   * "muted"    = alt surface (#F5F7FA)
   * "dark"     = always-navy band (force-dark class)
   */
  tone?: "default" | "muted" | "dark";
  className?: string;
}

/** Plain markup on purpose: content must be readable before any script has loaded. */
export function Section({ children, id, labelledBy, tone = "default", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-14 sm:py-16 lg:py-20",
        tone === "muted" && "bg-surface",
        tone === "dark" && "force-dark",
        className,
      )}
    >
      {children}
    </section>
  );
}
