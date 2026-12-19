import { getCloudflareContext } from "@opennextjs/cloudflare";

type Limiter = {
  limit(o: { key: string }): Promise<{ success: boolean }>;
};

/**
 * True when this visitor (by IP) is over the limit of the given rate limiting
 * binding. The limits are set in wrangler.jsonc. Without the binding (e.g. in
 * `next dev`) nothing is limited.
 */
export async function isRateLimited(
  binding: "CONTACT_LIMITER" | "PAGESPEED_LIMITER",
  req: Request,
): Promise<boolean> {
  let limiter: Limiter | undefined;
  try {
    const env = getCloudflareContext().env as unknown as Record<
      string,
      Limiter | undefined
    >;
    limiter = env[binding];
  } catch {
    // not running on Cloudflare
  }
  if (!limiter) {
    if (process.env.NODE_ENV === "production")
      console.error(`rate limit: ${binding} binding is missing`);
    return false;
  }
  const key = req.headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await limiter.limit({ key });
  return !success;
}
