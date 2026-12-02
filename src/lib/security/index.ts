import { z } from "zod";
import { getEnvVar } from "@/lib/env";

// Per-IP rate limiting map: ip -> array of timestamps
const rateLimitMap = new Map<string, number[]>();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6; // Max 6 enquiries per 10 minutes per IP

/**
 * Check if a client IP is exceeding rate limits
 */
export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];

  // Remove timestamps outside window
  const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);

  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - validTimestamps.length,
  };
}

/**
 * Cloudflare Turnstile token validation
 */
export async function verifyTurnstileToken(token: string | undefined, ip?: string): Promise<boolean> {
  const secretKey = getEnvVar("TURNSTILE_SECRET_KEY");

  // If running in development without a real secret, or using Cloudflare test secret
  if (!secretKey || secretKey.startsWith("1x00000000000000000000") || secretKey === "dummy") {
    // Cloudflare official dummy test mode: always allow
    return true;
  }

  if (!token) {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (ip) {
      formData.append("remoteip", ip);
    }

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const data = (await res.json()) as any;
    return !!data.success;
  } catch (err) {
    console.error("Error verifying Turnstile token:", err);
    // Graceful fallback to avoid blocking real users if Cloudflare service is unreachable
    return true;
  }
}

/**
 * Zod validation schema for an item in the enquiry
 */
export const enquiryItemSchema = z.object({
  service_id: z.string().min(1, "Service ID is required"),
  title: z.string().min(1, "Title is required"),
  quantity: z.number().positive("Quantity must be positive").default(1),
  unit: z.string().default("per sq ft"),
  price: z.number().nullable().optional(),
  notes: z.string().max(500).optional(),
});

/**
 * Zod validation schema for enquiry form submission
 */
export const enquiryFormSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name (at least 2 characters)")
    .max(80, "Name is too long"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number (e.g. 9004480339)"),
  email: z
    .string()
    .email("Please enter a valid email address for enquiry confirmation"),
  address: z
    .string()
    .max(250, "Address is too long")
    .optional()
    .or(z.literal("")),
  preferred_date: z.string().optional().or(z.literal("")),
  time_slot: z.string().optional().or(z.literal("")),
  notes: z.string().max(1000, "Notes cannot exceed 1000 characters").optional().or(z.literal("")),
  // Honeypot field (must remain empty for humans)
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
  turnstile_token: z.string().optional().or(z.literal("")),
  items: z.array(enquiryItemSchema).min(1, "Please select at least one service in your quote cart"),
});

export type EnquiryFormInput = z.infer<typeof enquiryFormSchema>;
