import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Safely read environment variables across both Node.js / Next.js and Cloudflare Workers runtime.
 */
export function getEnvVar(key: string): string | undefined {
  try {
    const ctx = getCloudflareContext();
    const cfEnv = ctx?.env as Record<string, unknown> | undefined;
    if (cfEnv && typeof cfEnv[key] === "string" && cfEnv[key]) {
      return cfEnv[key] as string;
    }
  } catch {
    // Ignore outside Cloudflare request context
  }

  return process.env[key];
}
