"use client";

import { useEffect, useState } from "react";
import { upload } from "@vercel/blob/client";
import { Button } from "@/components/ui/button";
import { BLOG_CATEGORIES, type BlogPost } from "@/types";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground transition-all placeholder:text-subtle hover:border-accent/40 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20 focus-visible:outline-none";

type Storage = "blob" | "filesystem";

export function BlogAdmin() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [configured, setConfigured] = useState(true);
  const [storage, setStorage] = useState<Storage>("filesystem");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>("AI");
  const [publishedAt, setPublishedAt] = useState(() => new Date().toISOString().slice(0, 10));
  const [pdf, setPdf] = useState<File | null>(null);
  const [cover, setCover] = useState<File | null>(null);

  async function loadWorkspace() {
    const response = await fetch("/api/admin/blogs", { cache: "no-store" });
    if (response.status === 401) {
      setAuthed(false);
      return;
    }
    const data = (await response.json()) as {
      ok: boolean;
      posts?: BlogPost[];
      storage?: Storage;
      configured?: boolean;
    };
    if (!response.ok || !data.ok) {
      setAuthed(false);
      return;
    }
    setAuthed(true);
    setPosts(data.posts ?? []);
    setStorage(data.storage ?? "filesystem");
    setConfigured(data.configured !== false);
  }

  useEffect(() => {
    void loadWorkspace();
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await response.json()) as { ok: boolean; message?: string };
    setBusy(false);
    if (!data.ok) {
      setMessage(data.message ?? "Could not sign in.");
      return;
    }
    setPassword("");
    await loadWorkspace();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setPosts([]);
  }

  async function publish(event: React.FormEvent) {
    event.preventDefault();
    if (!pdf || !cover) {
      setMessage("Upload a PDF and a cover image.");
      return;
    }
    setBusy(true);
    setMessage(null);

    try {
      if (storage === "blob") {
        const stamp = Date.now();
        const pdfName = pdf.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const coverName = cover.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const pdfBlob = await upload(`blogs/${stamp}-${pdfName}`, pdf, {
          access: "public",
          handleUploadUrl: "/api/admin/blob",
          multipart: pdf.size > 4 * 1024 * 1024,
        });
        const coverBlob = await upload(`blogs/${stamp}-${coverName}`, cover, {
          access: "public",
          handleUploadUrl: "/api/admin/blob",
        });
        const response = await fetch("/api/admin/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            category,
            publishedAt,
            pdfUrl: pdfBlob.url,
            coverUrl: coverBlob.url,
          }),
        });
        const data = (await response.json()) as { ok: boolean; message?: string };
        if (!data.ok) throw new Error(data.message ?? "Could not publish.");
      } else {
        const form = new FormData();
        form.set("title", title);
        form.set("description", description);
        form.set("category", category);
        form.set("publishedAt", publishedAt);
        form.set("pdf", pdf);
        form.set("cover", cover);
        const response = await fetch("/api/admin/blogs", { method: "POST", body: form });
        const data = (await response.json()) as { ok: boolean; message?: string };
        if (!data.ok) throw new Error(data.message ?? "Could not publish.");
      }

      setTitle("");
      setDescription("");
      setPdf(null);
      setCover(null);
      setMessage("Published. The article is now on the Blogs page.");
      await loadWorkspace();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not publish this blog.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(slug: string) {
    if (!confirm("Remove this blog from the site?")) return;
    setBusy(true);
    const response = await fetch(`/api/admin/blogs?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = (await response.json()) as { ok: boolean; message?: string };
    setBusy(false);
    if (!data.ok) {
      setMessage(data.message ?? "Could not delete.");
      return;
    }
    await loadWorkspace();
  }

  if (authed === null) {
    return <p className="text-sm text-muted">Checking access…</p>;
  }

  if (!authed) {
    return (
      <form onSubmit={login} className="mx-auto max-w-md space-y-4 rounded-2xl border border-border bg-card p-6 shadow-xs">
        <h2 className="text-lg font-bold text-primary">Publisher sign-in</h2>
        <p className="text-sm text-muted">
          Use the password from <code className="text-xs">BLOG_ADMIN_SECRET</code> in your environment.
        </p>
        <label className="block text-sm font-medium text-primary" htmlFor="admin-password">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          className={inputClass}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {message ? <p className="text-sm text-red-600">{message}</p> : null}
        <Button type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={publish} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-primary">Publish a PDF blog</h2>
            <p className="mt-1 text-sm text-muted">
              {storage === "blob"
                ? "Files are stored in Vercel Blob and appear on /blogs automatically."
                : "Files are saved under public/blogs and listed on /blogs. Commit them before deploying."}
            </p>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={() => void logout()}>
            Sign out
          </Button>
        </div>

        {!configured ? (
          <p className="text-sm text-amber-700">Set BLOG_ADMIN_SECRET to protect this page in production.</p>
        ) : null}

        <label className="block text-sm font-medium text-primary" htmlFor="blog-title">
          Title
        </label>
        <input id="blog-title" className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label className="block text-sm font-medium text-primary" htmlFor="blog-description">
          Short description
        </label>
        <textarea
          id="blog-description"
          className={`${inputClass} min-h-28`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-primary" htmlFor="blog-category">
              Category
            </label>
            <select
              id="blog-category"
              className={`${inputClass} mt-2`}
              value={category}
              onChange={(e) => setCategory(e.target.value as (typeof BLOG_CATEGORIES)[number])}
            >
              {BLOG_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-primary" htmlFor="blog-date">
              Publication date
            </label>
            <input
              id="blog-date"
              type="date"
              className={`${inputClass} mt-2`}
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              required
            />
          </div>
        </div>

        <label className="block text-sm font-medium text-primary" htmlFor="blog-cover">
          Cover image
        </label>
        <input
          id="blog-cover"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setCover(e.target.files?.[0] ?? null)}
          required
        />

        <label className="block text-sm font-medium text-primary" htmlFor="blog-pdf">
          PDF file
        </label>
        <input
          id="blog-pdf"
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => setPdf(e.target.files?.[0] ?? null)}
          required
        />

        {message ? <p className="text-sm text-muted">{message}</p> : null}

        <Button type="submit" disabled={busy}>
          {busy ? "Publishing…" : "Publish blog"}
        </Button>
      </form>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
        <h2 className="text-lg font-bold text-primary">Published</h2>
        {posts.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No blogs yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {posts.map((post) => (
              <li key={post.slug} className="rounded-xl border border-border p-3">
                <p className="text-sm font-semibold text-primary">{post.title}</p>
                <p className="mt-1 text-xs text-muted">
                  {post.category} · {post.publishedAt}
                </p>
                <button
                  type="button"
                  className="mt-2 text-xs font-semibold text-red-600 hover:underline"
                  onClick={() => void remove(post.slug)}
                  disabled={busy}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
