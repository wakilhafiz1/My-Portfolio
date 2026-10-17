import crypto from "crypto";
import { cookies } from "next/headers";
import { getStoredAuthCredentials } from "@/lib/admin-store";

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function getAdminSecret(): string {
  return process.env.ADMIN_JWT_SECRET || "sayed-portfolio-admin-secret-key-2026-secure";
}

// Credentials priority:
// 1. Vercel environment variables (if set)
// 2. Custom credentials stored in admin-store (from Admin Settings UI)
// 3. Fallback defaults (admin / seoexpert2026)
export async function getAdminCredentials(): Promise<{
  username: string;
  password: string;
  secret: string;
}> {
  const secret = getAdminSecret();

  if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    return {
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
      secret,
    };
  }

  const stored = await getStoredAuthCredentials();
  return {
    username: process.env.ADMIN_USERNAME || stored.username || "admin",
    password: process.env.ADMIN_PASSWORD || stored.password || "seoexpert2026",
    secret,
  };
}

export function createSessionToken(username: string): string {
  const secret = getAdminSecret();
  const expiresAt = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `${username}:${expiresAt}`;
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64")}.${signature}`;
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  username?: string;
} {
  if (!token) return { valid: false };

  try {
    const [encodedPayload, signature] = token.split(".");
    if (!encodedPayload || !signature) return { valid: false };

    const secret = getAdminSecret();
    const payload = Buffer.from(encodedPayload, "base64").toString("utf-8");
    const [username, expiresAtStr] = payload.split(":");

    const expiresAt = parseInt(expiresAtStr, 10);
    if (isNaN(expiresAt) || Date.now() > expiresAt) {
      return { valid: false };
    }

    const expectedSignature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
      return { valid: true, username };
    }
  } catch {
    return { valid: false };
  }

  return { valid: false };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token).valid;
}

export async function getAuthenticatedUsername(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const verified = verifySessionToken(token);
  return verified.valid && verified.username ? verified.username : null;
}

export async function setAdminSession(username: string) {
  const token = createSessionToken(username);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
