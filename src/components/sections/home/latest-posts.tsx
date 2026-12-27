import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getBlogPosts } from "@/lib/blogs/store";
import { cn } from "@/lib/utils";

/** Plain colour and picture tiles take turns, so the row has some rhythm. */
const tones = ["bg-[#0a4be0]", "bg-[#0a192f]", "bg-[#07708f]", "bg-[#0a192f]"];

export async function LatestPosts() {
  const posts = (await getBlogPosts()).slice(0, 4);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="pt-16 sm:pt-24">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="blog-heading" className="text-3xl font-semibold sm:text-5xl">
            From our blog
          </h2>
          <Link href="/blogs" className="font-semibold text-accent-text underline-offset-4 hover:underline">
            All articles
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, index) => {
            const picture = index % 2 === 1;
            return (
              <li key={post.slug}>
                <Link
                  href={`/blogs/${post.slug}`}
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-xl text-white sm:min-h-[27rem]",
                    tones[index]
                  )}
                >
                  {picture ? (
                    <span className="relative block min-h-52 flex-1">
                      <Image
                        src={post.coverUrl}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </span>
                  ) : null}
                  <span className={cn("flex flex-col p-6", !picture && "flex-1")}>
                    <span className="text-sm text-white/80">{post.category}</span>
                    <span
                      className={cn(
                        "mt-3 font-semibold leading-snug tracking-[-0.015em]",
                        picture ? "text-xl" : "text-[1.7rem] leading-[1.2]"
                      )}
                    >
                      {post.title}
                    </span>
                    {picture ? null : (
                      <span className="mt-auto pt-8 font-semibold underline-offset-4 group-hover:underline">
                        Read article
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
