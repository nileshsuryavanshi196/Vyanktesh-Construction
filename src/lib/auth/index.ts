import { cookies } from "next/headers";
import { getEnvVar } from "@/lib/env";

const ADMIN_COOKIE_NAME = "vyanktesh_admin_token";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/**
 * Verify if input password matches the ADMIN_PASSWORD environment variable
 */
export function verifyAdminPassword(password: string): boolean {
  const adminPassword = getEnvVar("ADMIN_PASSWORD") || "VyankteshAdmin2026!";
  return password === adminPassword;
}

/**
 * Generate a deterministic signed session token
 */
export async function createAdminSessionToken(): Promise<string> {
  const secret = getEnvVar("ADMIN_SESSION_SECRET") || "local-development-session-secret-key-32chars";
  const timestamp = Date.now().toString();
  const raw = `${secret}:${timestamp}:admin_verified`;

  // Use Web Crypto standard API supported in both Node.js and Cloudflare Workers runtime
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(raw));
  const hexSignature = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `${timestamp}.${hexSignature}`;
}

/**
 * Validate the admin session token
 */
export async function verifyAdminSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;

  const [timestamp, signature] = token.split(".");
  if (!timestamp || !signature) return false;

  const ageSeconds = (Date.now() - parseInt(timestamp, 10)) / 1000;
  if (isNaN(ageSeconds) || ageSeconds > SESSION_MAX_AGE || ageSeconds < -60) {
    return false; // Expired or future token
  }

  const secret = getEnvVar("ADMIN_SESSION_SECRET") || "local-development-session-secret-key-32chars";
  const raw = `${secret}:${timestamp}:admin_verified`;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const signatureBytes = new Uint8Array(
    signature.match(/.{1,2}/g)?.map((byte) => parseInt(byte, 16)) || []
  );

  return await crypto.subtle.verify("HMAC", key, signatureBytes, encoder.encode(raw));
}

/**
 * Check if the current request has a valid admin session cookie
 */
export async function isAuthenticatedAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return await verifyAdminSessionToken(token);
}

export { ADMIN_COOKIE_NAME, SESSION_MAX_AGE };
