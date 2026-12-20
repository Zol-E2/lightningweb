/**
 * Cloudflare Turnstile (spam protection of the contact form).
 * The site key is public, it comes from the Cloudflare dashboard (Turnstile).
 * The secret key must never be in the code, see .dev.vars.example.
 */
const LIVE_SITE_KEY = "0x4AAAAAAG4Ljv5pGRE4qpGN";

/** Cloudflare's official always-passing test key, for development only. */
const TEST_SITE_KEY = "1x00000000000000000000AA";

export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  (process.env.NODE_ENV === "development" ? TEST_SITE_KEY : LIVE_SITE_KEY);

/** Ties a token to the contact form; checked again on the server. */
export const TURNSTILE_ACTION = "contact";
