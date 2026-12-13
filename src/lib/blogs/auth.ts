import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "strata_blog_admin";

function adminSecret(): string | null {
  const value = process.env.BLOG_ADMIN_SECRET?.trim();
  return value ? value : null;
}

export function isBlogAdminConfigured(): boolean {
  return Boolean(adminSecret());
}

function tokenForSecret(secret: string): string {
  return createHmac("sha256", secret).update("strata-blog-admin").digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  const secret = adminSecret();
  if (!secret || !password) return false;
  const left = Buffer.from(password);
  const right = Buffer.from(secret);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function adminCookieValue(): string | null {
  const secret = adminSecret();
  return secret ? tokenForSecret(secret) : null;
}

export function isValidAdminToken(token: string | undefined | null): boolean {
  const expected = adminCookieValue();
  if (!expected || !token) return false;
  const left = Buffer.from(token);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function isBlogAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return isValidAdminToken(store.get(ADMIN_COOKIE)?.value);
}

export function readAdminTokenFromRequest(request: Request): string | undefined {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`));
  return match?.[1];
}

export function isBlogAdminRequest(request: Request): boolean {
  return isValidAdminToken(readAdminTokenFromRequest(request));
}
