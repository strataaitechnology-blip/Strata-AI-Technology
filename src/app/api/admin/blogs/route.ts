import { NextResponse } from "next/server";
import { BLOG_CATEGORIES } from "@/types";
import { isBlogAdminConfigured, isBlogAdminRequest } from "@/lib/blogs/auth";
import { slugifyTitle, uniqueSlug } from "@/lib/blogs/slug";
import {
  deleteBlogPost,
  getBlogPosts,
  isBlobConfigured,
  saveBlogPost,
  saveLocalFiles,
} from "@/lib/blogs/store";
import type { BlogPost } from "@/types";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function isCategory(value: string): boolean {
  return (BLOG_CATEGORIES as readonly string[]).includes(value);
}

export async function GET(request: Request) {
  if (!isBlogAdminRequest(request)) {
    return json({ ok: false, message: "Unauthorized." }, 401);
  }

  const posts = await getBlogPosts();
  return json({
    ok: true,
    posts,
    storage: isBlobConfigured() ? "blob" : "filesystem",
    configured: isBlogAdminConfigured(),
  });
}

export async function POST(request: Request) {
  if (!isBlogAdminRequest(request)) {
    return json({ ok: false, message: "Unauthorized." }, 401);
  }

  const contentType = request.headers.get("content-type") ?? "";
  const existing = await getBlogPosts();

  try {
    if (contentType.includes("application/json")) {
      const body = (await request.json()) as Partial<BlogPost> & { slug?: string };
      const title = body.title?.trim() ?? "";
      const description = body.description?.trim() ?? "";
      const category = body.category?.trim() ?? "";
      const publishedAt = body.publishedAt?.trim() ?? "";
      const pdfUrl = body.pdfUrl?.trim() ?? "";
      const coverUrl = body.coverUrl?.trim() ?? "";

      const error = validateFields({ title, description, category, publishedAt, pdfUrl, coverUrl });
      if (error) return json({ ok: false, message: error }, 400);

      const slug = uniqueSlug(slugifyTitle(body.slug?.trim() || title), existing.map((post) => post.slug));
      const post = await saveBlogPost({
        slug,
        title,
        description,
        category,
        publishedAt,
        pdfUrl,
        coverUrl,
      });
      return json({ ok: true, post });
    }

    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const category = String(form.get("category") ?? "").trim();
    const publishedAt = String(form.get("publishedAt") ?? "").trim();
    const pdf = form.get("pdf");
    const cover = form.get("cover");

    if (!(pdf instanceof File) || pdf.size === 0) {
      return json({ ok: false, message: "Please upload a PDF file." }, 400);
    }
    if (!(cover instanceof File) || cover.size === 0) {
      return json({ ok: false, message: "Please upload a cover image." }, 400);
    }
    if (pdf.type !== "application/pdf" && !pdf.name.toLowerCase().endsWith(".pdf")) {
      return json({ ok: false, message: "The blog file must be a PDF." }, 400);
    }
    if (!cover.type.startsWith("image/")) {
      return json({ ok: false, message: "The cover must be an image." }, 400);
    }
    if (pdf.size > 25 * 1024 * 1024) {
      return json({ ok: false, message: "PDF files must be 25 MB or smaller." }, 400);
    }
    if (cover.size > 5 * 1024 * 1024) {
      return json({ ok: false, message: "Cover images must be 5 MB or smaller." }, 400);
    }

    const error = validateFields({ title, description, category, publishedAt, pdfUrl: "ok", coverUrl: "ok" });
    if (error) return json({ ok: false, message: error }, 400);

    if (isBlobConfigured()) {
      return json(
        { ok: false, message: "Use the browser upload flow for Blob storage." },
        400
      );
    }

    const slug = uniqueSlug(slugifyTitle(title), existing.map((post) => post.slug));
    const files = await saveLocalFiles({ slug, pdf, cover });
    const post = await saveBlogPost({
      slug,
      title,
      description,
      category,
      publishedAt,
      ...files,
    });
    return json({ ok: true, post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not publish this blog.";
    return json({ ok: false, message }, 500);
  }
}

export async function DELETE(request: Request) {
  if (!isBlogAdminRequest(request)) {
    return json({ ok: false, message: "Unauthorized." }, 401);
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();
  if (!slug) return json({ ok: false, message: "Missing slug." }, 400);

  const deleted = await deleteBlogPost(slug);
  if (!deleted) return json({ ok: false, message: "Blog not found." }, 404);
  return json({ ok: true });
}

function validateFields(input: {
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  pdfUrl: string;
  coverUrl: string;
}): string | null {
  if (input.title.length < 3) return "Enter a blog title.";
  if (input.description.length < 10) return "Enter a short description.";
  if (!isCategory(input.category)) return "Choose a valid category.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.publishedAt)) return "Enter a publication date.";
  if (!input.pdfUrl) return "A PDF file is required.";
  if (!input.coverUrl) return "A cover image is required.";
  return null;
}
