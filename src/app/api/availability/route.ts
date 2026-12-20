import { NextResponse } from "next/server";
import { CONTACT, SITE_URL } from "@/lib/i18n";

/**
 * The first free slot for the 20-minute call in the next 14 days, from the
 * public Cal.com calendar: { next: "2026-12-21T12:00:00.000+01:00" }, or
 * { next: null } when there is none or the calendar can't be reached.
 * A good answer is kept for 15 minutes.
 */
export const dynamic = "force-dynamic";

const ZONE = "Europe/Budapest";
const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: ZONE });

/** Cloudflare's edge cache; undefined outside Workers (e.g. in `next dev`). */
const edgeCache = () =>
  (globalThis.caches as unknown as { default?: Cache } | undefined)?.default;

export async function GET() {
  const cache = edgeCache();
  const cacheKey = `${SITE_URL}/api/availability`;
  const cached = await cache?.match(cacheKey).catch(() => undefined);
  if (cached) return new Response(cached.body, cached);

  try {
    const now = new Date();
    const [username, eventTypeSlug] = CONTACT.booking.split("/");
    const api = new URL("https://api.cal.com/v2/slots");
    api.search = new URLSearchParams({
      username,
      eventTypeSlug,
      timeZone: ZONE,
      start: day(now),
      end: day(new Date(now.getTime() + 14 * 86_400_000)),
    }).toString();
    const res = await fetch(api, {
      headers: { "cal-api-version": "2024-09-04" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Cal.com ${res.status}`);
    const { data } = (await res.json()) as {
      data?: Record<string, { start: string }[]>;
    };
    const next =
      Object.values(data ?? {})
        .flat()
        .map((s) => s.start)
        .filter((s) => Date.parse(s) > now.getTime())
        .sort((a, b) => Date.parse(a) - Date.parse(b))[0] ?? null;
    const result = NextResponse.json(
      { next },
      { headers: { "cache-control": "public, max-age=900" } },
    );
    await cache
      ?.put(cacheKey, result.clone())
      .catch((err) => console.error("availability: cache failed", err));
    return result;
  } catch (err) {
    console.error("availability:", err);
    return NextResponse.json(
      { next: null },
      { headers: { "cache-control": "no-store" } },
    );
  }
}
