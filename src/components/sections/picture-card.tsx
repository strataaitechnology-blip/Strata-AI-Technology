import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PictureCardProps {
  href: string;
  src: string;
  label: string;
  title: string;
  /** For pictures that still read well when cropped to a square. Mixed widths keep the row lively. */
  square?: boolean;
}

/** One card in a moving row. Every picture has the same height. */
export function PictureCard({ href, src, label, title, square = false }: PictureCardProps) {
  return (
    <article className={cn("group relative", square ? "w-44 sm:w-56" : "w-64 sm:w-[21rem]")}>
      <div className="relative h-44 overflow-hidden rounded-lg bg-surface-strong sm:h-56">
        <Image
          src={src}
          alt=""
          fill
          sizes="21rem"
          draggable={false}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-3 text-sm text-muted">{label}</p>
      <h3 className="type-item mt-0.5">
        <Link
          href={href}
          draggable={false}
          className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {title}
        </Link>
      </h3>
    </article>
  );
}
