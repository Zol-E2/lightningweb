import type { Lang } from "@/lib/i18n";

/** Every price on the site comes from here (HUF, no VAT: átalányadó). */
export const PRICE = {
  /** [price from, pages included] */
  base: {
    starter: [290000, 5],
    business: [490000, 10],
    shop: [590000, 10],
  } as Record<SiteType, [number, number]>,
  /** each page above the included number; the copy is always included */
  page: 15000,
  extra: { blog: 40000, logo: 80000, photo: 70000 },
  /** second language adds this share of the site's price (base, extra pages, blog) */
  secondLanguage: 0.25,
  monthly: { care: 0, seo: 89000, ads: 39000, social: 79000 },
  /** one-off set-up of an ad account */
  adSetup: 29000,
  /** maintenance depends on the site type */
  care: { starter: 9900, business: 19900, shop: 34900 } as Record<
    SiteType,
    number
  >,
};

export type SiteType = "starter" | "business" | "shop";

/** 490 000 in Hungarian (the separator is a non-breaking space), 490,000 in English */
export function thousands(n: number, lang: Lang = "hu"): string {
  return n
    .toLocaleString(lang === "hu" ? "hu-HU" : "en-US", { useGrouping: true })
    .replace(/\s/g, "\u00a0");
}

/** 490 000 Ft or 490,000 HUF */
export function formatFt(n: number, lang: Lang = "hu"): string {
  return `${thousands(n, lang)}\u00a0${lang === "hu" ? "Ft" : "HUF"}`;
}
