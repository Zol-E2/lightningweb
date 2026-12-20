import { NextResponse, type NextRequest } from "next/server";
import { isRateLimited } from "@/lib/rateLimit";
import { SITE_URL } from "@/lib/i18n";

/**
 * Free website check: runs Google PageSpeed Insights (mobile) for a domain and
 * returns four simple scores, the load time and a few pictures of the loading
 * page. Optional env var PAGESPEED_API_KEY raises Google's
 * rate limit (free key from Google Cloud Console > PageSpeed Insights API).
 * A result is kept for an hour per domain, and new measurements are limited by IP.
 */
type Lhr = {
  lighthouseResult?: {
    finalDisplayedUrl?: string;
    finalUrl?: string;
    categories?: Record<string, { score: number | null } | undefined>;
    audits?: Record<
      string,
      | {
          score: number | null;
          numericValue?: number;
          details?: { items?: { timing: number; data: string }[] };
        }
      | undefined
    >;
  };
};

const pct = (s: number | null | undefined) => Math.round((s ?? 0) * 100);

/** At most 5 evenly spaced pictures, the last one included, within `budget` characters. */
function pickFrames(items: { timing: number; data: string }[], budget: number) {
  for (let n = Math.min(5, items.length); n > 0; n--) {
    const frames = Array.from({ length: n }, (_, i) => {
      const at =
        n === 1 ? items.length - 1 : Math.round((i * (items.length - 1)) / (n - 1));
      return { t: items[at].timing, src: items[at].data };
    });
    if (frames.reduce((a, f) => a + f.src.length, 0) <= budget) return frames;
  }
  return [];
}

/** Cloudflare's edge cache; undefined outside Workers (e.g. in `next dev`). */
const edgeCache = () =>
  (globalThis.caches as unknown as { default?: Cache } | undefined)?.default;

export async function GET(req: NextRequest) {
  const raw = (req.nextUrl.searchParams.get("url") ?? "").trim().toLowerCase();
  const domain = raw
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
  if (
    !/^[a-z0-9áéíóöőúüű-]+(\.[a-z0-9áéíóöőúüű-]+)+$/.test(domain) ||
    domain.length > 120
  ) {
    return NextResponse.json({ error: "bad_url" }, { status: 400 });
  }

  const cache = edgeCache();
  const cacheKey = `${SITE_URL}/api/pagespeed?v=2&url=${encodeURIComponent(domain)}`;
  const cached = await cache?.match(cacheKey).catch(() => undefined);
  if (cached) return new Response(cached.body, cached);

  // "busy" makes the checker show its "try again in a minute" message.
  if (await isRateLimited("PAGESPEED_LIMITER", req))
    return NextResponse.json({ error: "busy" }, { status: 429 });

  const key = process.env.PAGESPEED_API_KEY;
  const run = async (target: string) => {
    const api = new URL(
      "https://www.googleapis.com/pagespeedonline/v5/runPagespeed",
    );
    api.searchParams.set("url", target);
    api.searchParams.set("strategy", "mobile");
    for (const c of ["performance", "accessibility", "seo", "best-practices"])
      api.searchParams.append("category", c);
    if (key) api.searchParams.set("key", key);
    return fetch(api, { signal: AbortSignal.timeout(60_000) });
  };

  try {
    let res = await run(`https://${domain}`);
    if (res.status === 429)
      return NextResponse.json({ error: "busy" }, { status: 503 });
    // Some sites only answer on www (or the bare domain fails DNS): try once more.
    if (!res.ok) res = await run(`https://www.${domain}`);
    if (res.status === 429)
      return NextResponse.json({ error: "busy" }, { status: 503 });
    if (!res.ok)
      return NextResponse.json({ error: "unreachable" }, { status: 502 });
    const data = (await res.json()) as Lhr;
    const lr = data.lighthouseResult;
    const cat = lr?.categories ?? {};
    if (!cat.performance || cat.performance.score == null)
      return NextResponse.json({ error: "unreachable" }, { status: 502 });
    const finalUrl = lr?.finalDisplayedUrl ?? lr?.finalUrl ?? "";
    const httpsAudit = lr?.audits?.["is-on-https"]?.score;
    const lcp = lr?.audits?.["largest-contentful-paint"]?.numericValue;
    const shots = lr?.audits?.["screenshot-thumbnails"]?.details?.items ?? [];
    const result = NextResponse.json(
      {
        perf: pct(cat.performance?.score),
        // "Usability" = the accessibility score on a phone (tap targets, font size, contrast…)
        mob: pct(cat.accessibility?.score),
        seo: pct(cat.seo?.score),
        sec: finalUrl.startsWith("https://") && httpsAudit !== 0,
        lcp: lcp ? Math.round(lcp) : null,
        frames: pickFrames(
          shots.filter((s) => s.data?.startsWith("data:image/")),
          76_000,
        ),
      },
      { headers: { "cache-control": "public, max-age=3600" } },
    );
    await cache
      ?.put(cacheKey, result.clone())
      .catch((err) => console.error("pagespeed: cache failed", err));
    return result;
  } catch {
    return NextResponse.json({ error: "timeout" }, { status: 504 });
  }
}
