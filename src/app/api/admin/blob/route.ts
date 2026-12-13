import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isBlogAdminRequest } from "@/lib/blogs/auth";
import { isBlobConfigured } from "@/lib/blogs/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isBlogAdminRequest(request)) {
    return NextResponse.json({ ok: false, message: "Unauthorized." }, { status: 401 });
  }
  if (!isBlobConfigured()) {
    return NextResponse.json({ ok: false, message: "Blob storage is not configured." }, { status: 503 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const isPdf = pathname.toLowerCase().endsWith(".pdf");
        return {
          allowedContentTypes: isPdf
            ? ["application/pdf"]
            : ["image/jpeg", "image/png", "image/webp"],
          maximumSizeInBytes: isPdf ? 25 * 1024 * 1024 : 5 * 1024 * 1024,
          addRandomSuffix: false,
          allowOverwrite: true,
        };
      },
    });
    return NextResponse.json(json);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }
}
