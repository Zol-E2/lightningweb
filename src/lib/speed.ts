import type { Lang } from "@/lib/i18n";

/** What /api/pagespeed returns for a domain. */
export type Measurement = {
  perf: number;
  mob: number;
  seo: number;
  sec: boolean;
  /** Largest Contentful Paint in milliseconds */
  lcp: number | null;
  /** The page while it loads: t = milliseconds, src = small JPEG data URI */
  frames: { t: number; src: string }[];
};

/**
 * Google PageSpeed result of this site's home page on mobile. Shown before a
 * check, and when the live measurement fails. Update the date together with
 * the numbers after every new measurement.
 */
export const OWN_SPEED = {
  domain: "lightningweb.hu",
  lcp: 1300,
  perf: 100,
  acc: 100,
  seo: 100,
  date: { hu: "2026. december 20.", en: "20 December 2026" },
};

/** 1300 → "1,3" (hu) or "1.3" (en) */
export const seconds = (ms: number, lang: Lang) => {
  const s = (ms / 1000).toFixed(1);
  return lang === "hu" ? s.replace(".", ",") : s;
};

// the difference of the rounded numbers on screen, so the sum always adds up
const gap = (own: number, theirs: number) =>
  Math.round(theirs / 100) - Math.round(own / 100);

/** The result in a few words: "1,2 s-mal lassabb" or "1.2 s slower". */
export function verdict(own: number, theirs: number, lang: Lang) {
  const diff = gap(own, theirs);
  const s = seconds(Math.abs(diff) * 100, lang);
  if (!diff) return lang === "hu" ? "Egyforma gyors" : "Equally fast";
  return lang === "hu"
    ? `${s} s-mal ${diff > 0 ? "lassabb" : "gyorsabb"}`
    : `${s} s ${diff > 0 ? "slower" : "faster"}`;
}

/** Where the time axis gets a label: round numbers, at most seven of them. */
export function ticks(scale: number) {
  const step =
    [500, 1000, 2000, 5000, 10_000, 20_000].find((n) => scale / n <= 6) ??
    60_000;
  return Array.from({ length: Math.floor(scale / step) + 1 }, (_, i) => i * step);
}

/** One plain sentence that compares the two load times. */
export function compare(own: number, theirs: number, lang: Lang) {
  const diff = gap(own, theirs);
  const s = seconds(Math.abs(diff) * 100, lang);
  if (!diff)
    return lang === "hu"
      ? "A két oldal egyszerre jelenik meg telefonon."
      : "The two sites appear at the same time on a phone.";
  return lang === "hu"
    ? `A te oldalad ${s} másodperccel ${diff > 0 ? "később" : "hamarabb"} jelenik meg telefonon.`
    : `Your site appears ${s} seconds ${diff > 0 ? "later" : "sooner"} on a phone.`;
}
