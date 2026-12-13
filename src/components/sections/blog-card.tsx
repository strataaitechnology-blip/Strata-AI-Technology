import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-accent/40 hover:shadow-panel hover:-translate-y-1">
      <Link href={`/blogs/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={post.coverUrl}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">{post.category}</Badge>
          <time dateTime={post.publishedAt} className="text-xs font-medium text-muted">
            {formatDate(post.publishedAt)}
          </time>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-primary">
          <Link href={`/blogs/${post.slug}`} className="transition-colors hover:text-accent-text">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <a
            href={post.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground shadow-sm transition-all hover:bg-accent-hover"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Read Blog
          </a>
          <Link
            href={`/blogs/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-text"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
