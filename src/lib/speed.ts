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

/** One plain sentence that compares the two load times. */
export function compare(own: number, theirs: number, lang: Lang) {
  // the difference of the rounded numbers on screen, so the sum always adds up
  const diff = Math.round(theirs / 100) - Math.round(own / 100);
  const s = seconds(Math.abs(diff) * 100, lang);
  if (!diff)
    return lang === "hu"
      ? "A két oldal egyszerre jelenik meg telefonon."
      : "The two sites appear at the same time on a phone.";
  return lang === "hu"
    ? `A te oldalad ${s} másodperccel ${diff > 0 ? "később" : "hamarabb"} jelenik meg telefonon.`
    : `Your site appears ${s} seconds ${diff > 0 ? "later" : "sooner"} on a phone.`;
}
