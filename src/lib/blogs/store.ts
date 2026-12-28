import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, list, put } from "@vercel/blob";
import { articles } from "@/data/articles";
import type { BlogPost } from "@/types";

const LOCAL_MANIFEST = path.join(process.cwd(), "src", "data", "blogs.json");
const LOCAL_PUBLIC_DIR = path.join(process.cwd(), "public", "blogs");
const BLOB_MANIFEST = "blogs/manifest.json";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

function isBlogPost(value: unknown): value is BlogPost {
  if (!value || typeof value !== "object") return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.slug === "string" &&
    typeof post.title === "string" &&
    typeof post.description === "string" &&
    typeof post.category === "string" &&
    typeof post.publishedAt === "string" &&
    typeof post.coverUrl === "string" &&
    typeof post.pdfUrl === "string"
  );
}

function sortPosts(posts: BlogPost[]): BlogPost[] {
  // Posts from the same day keep the order they are listed in.
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function mergePosts(local: BlogPost[], remote: BlogPost[]): BlogPost[] {
  const bySlug = new Map<string, BlogPost>();
  for (const post of local) bySlug.set(post.slug, post);
  for (const post of remote) bySlug.set(post.slug, post);
  return sortPosts([...bySlug.values()]);
}

async function readLocalManifest(): Promise<BlogPost[]> {
  try {
    const raw = await readFile(LOCAL_MANIFEST, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBlogPost);
  } catch {
    return [];
  }
}

async function writeLocalManifest(posts: BlogPost[]): Promise<void> {
  await writeFile(LOCAL_MANIFEST, `${JSON.stringify(sortPosts(posts), null, 2)}\n`, "utf8");
}

async function readBlobManifest(): Promise<BlogPost[]> {
  if (!isBlobConfigured()) return [];
  try {
    const { blobs } = await list({ prefix: BLOB_MANIFEST, limit: 10 });
    const manifest = blobs.find((blob) => blob.pathname === BLOB_MANIFEST);
    if (!manifest) return [];
    const response = await fetch(manifest.url, { cache: "no-store" });
    if (!response.ok) return [];
    const parsed: unknown = await response.json();
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBlogPost);
  } catch {
    return [];
  }
}

async function writeBlobManifest(posts: BlogPost[]): Promise<void> {
  await put(BLOB_MANIFEST, JSON.stringify(sortPosts(posts), null, 2), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const [local, remote] = await Promise.all([readLocalManifest(), readBlobManifest()]);
  return mergePosts([...articles, ...local], remote);
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug);
}

export async function saveBlogPost(post: BlogPost): Promise<BlogPost> {
  if (isBlobConfigured()) {
    const posts = mergePosts(await readLocalManifest(), await readBlobManifest());
    const next = posts.filter((item) => item.slug !== post.slug);
    next.push(post);
    await writeBlobManifest(next);
    return post;
  }

  const posts = await readLocalManifest();
  const next = posts.filter((item) => item.slug !== post.slug);
  next.push(post);
  await writeLocalManifest(next);
  return post;
}

export async function deleteBlogPost(slug: string): Promise<boolean> {
  const local = await readLocalManifest();
  const remote = await readBlobManifest();
  const existing = mergePosts(local, remote).find((post) => post.slug === slug);
  if (!existing) return false;

  if (isBlobConfigured()) {
    const next = remote.filter((post) => post.slug !== slug);
    await writeBlobManifest(next);
    try {
      await del([existing.pdfUrl, existing.coverUrl].filter((url): url is string => Boolean(url)));
    } catch {
      // Manifest update is the source of truth if blob delete fails.
    }
  }

  if (local.some((post) => post.slug === slug)) {
    await writeLocalManifest(local.filter((post) => post.slug !== slug));
    await rm(path.join(LOCAL_PUBLIC_DIR, slug), { recursive: true, force: true });
  }

  return true;
}

export async function saveLocalFiles(input: {
  slug: string;
  pdf: File;
  cover: File;
}): Promise<{ pdfUrl: string; coverUrl: string }> {
  const dir = path.join(LOCAL_PUBLIC_DIR, input.slug);
  await mkdir(dir, { recursive: true });

  const coverExt = extensionForFile(input.cover, "jpg");
  const pdfBuffer = Buffer.from(await input.pdf.arrayBuffer());
  const coverBuffer = Buffer.from(await input.cover.arrayBuffer());

  await writeFile(path.join(dir, "article.pdf"), pdfBuffer);
  await writeFile(path.join(dir, `cover.${coverExt}`), coverBuffer);

  return {
    pdfUrl: `/blogs/${input.slug}/article.pdf`,
    coverUrl: `/blogs/${input.slug}/cover.${coverExt}`,
  };
}

export function extensionForFile(file: File, fallback: string): string {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]{2,5}$/.test(fromName)) return fromName;
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/jpeg") return "jpg";
  if (file.type === "application/pdf") return "pdf";
  return fallback;
}
