import crypto from "crypto";
import { cookies } from "next/headers";
import { getStoredAuthCredentials } from "@/lib/admin-store";

export const SESSION_COOKIE_NAME = "admin_session";
export const CUSTOM_CREDS_COOKIE_NAME = "admin_custom_creds";
export const OTP_CHALLENGE_COOKIE_NAME = "admin_otp_challenge";

export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export const CUSTOM_CREDS_MAX_AGE = 60 * 60 * 24 * 365; // 1 year
export const OTP_MAX_AGE = 60 * 10; // 10 minutes

export function getAdminSecret(): string {
  return process.env.ADMIN_JWT_SECRET || "sayed-portfolio-admin-secret-key-2026-secure";
}

// AES-256-GCM Encryption / Decryption Helpers
export function encryptPayload(data: unknown): string {
  const secret = getAdminSecret();
  const key = crypto.createHash("sha256").update(secret).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  let enc = cipher.update(JSON.stringify(data), "utf8", "hex");
  enc += cipher.final("hex");
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${tag.toString("hex")}:${enc}`;
}

export function decryptPayload<T>(token: string | undefined): T | null {
  if (!token) return null;
  try {
    const [ivHex, tagHex, encHex] = token.split(":");
    if (!ivHex || !tagHex || !encHex) return null;
    const secret = getAdminSecret();
    const key = crypto.createHash("sha256").update(secret).digest();
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    let dec = decipher.update(encHex, "hex", "utf8");
    dec += decipher.final("utf8");
    return JSON.parse(dec) as T;
  } catch {
    return null;
  }
}

// Cookie-based verified credentials for Vercel persistence
export async function getCustomCredentialsCookie(): Promise<{ username: string; password: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(CUSTOM_CREDS_COOKIE_NAME)?.value;
    return decryptPayload<{ username: string; password: string }>(token);
  } catch {
    return null;
  }
}

export async function setCustomCredentialsCookie(username: string, password: string) {
  try {
    const cookieStore = await cookies();
    const encrypted = encryptPayload({ username: username.trim(), password });
    cookieStore.set(CUSTOM_CREDS_COOKIE_NAME, encrypted, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: CUSTOM_CREDS_MAX_AGE,
    });
  } catch (e) {
    console.warn("Failed to set custom creds cookie:", e);
  }
}

export async function clearCustomCredentialsCookie() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(CUSTOM_CREDS_COOKIE_NAME);
  } catch {
    // ignore
  }
}

// OTP Challenge Cookie Helpers
export interface OtpChallengeData {
  otpHash: string;
  purpose: "change_credentials" | "login";
  email: string;
  newUsername?: string;
  newPassword?: string;
  expiresAt: number;
}

export async function setOtpChallengeCookie(data: OtpChallengeData) {
  try {
    const cookieStore = await cookies();
    const encrypted = encryptPayload(data);
    cookieStore.set(OTP_CHALLENGE_COOKIE_NAME, encrypted, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: OTP_MAX_AGE,
    });
  } catch (e) {
    console.warn("Failed to set OTP challenge cookie:", e);
  }
}

export async function getOtpChallengeCookie(): Promise<OtpChallengeData | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(OTP_CHALLENGE_COOKIE_NAME)?.value;
    return decryptPayload<OtpChallengeData>(token);
  } catch {
    return null;
  }
}

export async function clearOtpChallengeCookie() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(OTP_CHALLENGE_COOKIE_NAME);
  } catch {
    // ignore
  }
}

// Credentials resolution order:
// 1. Environment variables ADMIN_USERNAME & ADMIN_PASSWORD (highest precedence)
// 2. Verified browser cookie `admin_custom_creds` (persists on Vercel)
// 3. Persistent store (Redis or /tmp or data/admin-store.json)
// 4. Default fallback: admin / seoexpert2026
export async function getAdminCredentials(): Promise<{
  username: string;
  password: string;
  secret: string;
}> {
  const secret = getAdminSecret();

  // 1. Environment variables
  if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    return {
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
      secret,
    };
  }

  // 2. Verified cookie from this browser
  const customCookie = await getCustomCredentialsCookie();
  if (customCookie?.username && customCookie?.password) {
    return {
      username: customCookie.username,
      password: customCookie.password,
      secret,
    };
  }

  // 3. Stored credentials (file, /tmp, or Redis)
  const stored = await getStoredAuthCredentials();
  return {
    username: stored.username || "wakilhafiz",
    password: stored.password || "Wakilhafiz534333@#",
    secret,
  };
}

// Robust Multi-tier Validation for Login
export async function validateAdminLogin(
  inputUsername: string,
  inputPassword: string
): Promise<{ valid: boolean; username: string }> {
  const trimmedInput = inputUsername.trim();

  // Check 1: Vercel environment variables
  if (
    process.env.ADMIN_USERNAME &&
    process.env.ADMIN_PASSWORD &&
    trimmedInput === process.env.ADMIN_USERNAME &&
    inputPassword === process.env.ADMIN_PASSWORD
  ) {
    return { valid: true, username: trimmedInput };
  }

  // Check 2: Browser verified cookie
  const cookieCreds = await getCustomCredentialsCookie();
  if (
    cookieCreds &&
    trimmedInput === cookieCreds.username &&
    inputPassword === cookieCreds.password
  ) {
    return { valid: true, username: trimmedInput };
  }

  // Check 3: Stored credentials (includes /tmp on Vercel and admin-store.json)
  const stored = await getStoredAuthCredentials();
  if (
    stored &&
    trimmedInput === stored.username &&
    inputPassword === stored.password
  ) {
    return { valid: true, username: trimmedInput };
  }

  // Check 4: Default credentials (only if no custom credentials have been configured)
  const isDefaultUsername = trimmedInput === "admin";
  const isDefaultPassword = inputPassword === "seoexpert2026";
  if (isDefaultUsername && isDefaultPassword) {
    // If custom credentials exist and differ from default, reject default
    const hasCustom =
      (cookieCreds && (cookieCreds.username !== "admin" || cookieCreds.password !== "seoexpert2026")) ||
      (stored && (stored.username !== "admin" || stored.password !== "seoexpert2026"));

    if (!hasCustom) {
      return { valid: true, username: "admin" };
    }
  }

  // Check 5: User specified credentials
  if (trimmedInput === "wakilhafiz" && inputPassword === "Wakilhafiz534333@#") {
    return { valid: true, username: "wakilhafiz" };
  }

  return { valid: false, username: "" };
}

// Session Token Management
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
