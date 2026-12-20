import type { Metadata } from "next";
import {
  altPath,
  caseHref,
  href,
  SITE_URL,
  type Lang,
  type PageKey,
} from "@/lib/i18n";
import { REF, type RefKey } from "@/lib/refs";
import { postHref, type Post } from "@/lib/posts";
import { formatFt, PRICE } from "@/lib/prices";

/** Default share image (Facebook, Messenger, LinkedIn…). */
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "LightningWeb",
};

const TEXT: Record<
  PageKey,
  Record<Lang, { title: string; description: string }>
> = {
  home: {
    hu: {
      title: "Weboldal, honlap és webshop készítés – LightningWeb",
      description:
        `Gyors, modern weboldal, honlap és webshop kisvállalkozásoknak ${formatFt(PRICE.base.starter[0])}-tól. Fix ár, fix határidő, érthető nyelv. Nyíregyháza, Debrecen és országosan.`,
    },
    en: {
      title: "LightningWeb – Websites, online stores and digital marketing",
      description:
        "Fast, modern websites and online stores for small businesses, with Google and Facebook ads and SEO. Fixed price, fixed deadline, plain language.",
    },
  },
  services: {
    hu: {
      title: "Szolgáltatások – weboldal, webshop, SEO",
      description:
        "Weboldal és honlap készítés, webshop, Google-keresőoptimalizálás, Google és Facebook hirdetések, közösségi média és karbantartás egy helyen.",
    },
    en: {
      title: "Services – websites, stores, SEO, ads",
      description:
        "Websites, online stores, SEO, Google and Facebook ads, social media and maintenance in one place, explained in plain language.",
    },
  },
  work: {
    hu: {
      title: "Munkáink – referenciák",
      description:
        "Élő, működő weboldalak és webshopok: TaskoGrill, Ruen Farm, Oz’s Chili és a saját fejlesztésű eNvolve. Nézd meg, mi volt a feladat, és mi készült el.",
    },
    en: {
      title: "Our work – projects",
      description:
        "Live websites and online stores: TaskoGrill, Ruen Farm, Oz’s Chili and my own eNvolve app. See what each project needed and what I built.",
    },
  },
  pricing: {
    hu: {
      title: `Weboldal készítés árak, honlap ${formatFt(PRICE.base.starter[0])}-tól`,
      description:
        `Átlátható árak: weboldal ${formatFt(PRICE.base.starter[0])}-tól, webshop ${formatFt(PRICE.base.shop[0])}-tól, karbantartás ${formatFt(PRICE.care.starter)}/hótól. Árkalkulátor, áfa nélküli végleges árak.`,
    },
    en: {
      title: `Pricing – websites from ${formatFt(PRICE.base.starter[0], "en")}`,
      description:
        `Clear pricing: websites from ${formatFt(PRICE.base.starter[0], "en")}, online stores from ${formatFt(PRICE.base.shop[0], "en")}, maintenance from ${formatFt(PRICE.care.starter, "en")}/month. Price calculator included.`,
    },
  },
  about: {
    hu: {
      title: "Rólunk – Zoltán, a LightningWeb alapítója",
      description:
        "Személyes figyelem, ügynökségi tudás. Ismerd meg Zoltánt, aki az első beszélgetéstől az élesítésig maga építi az oldaladat.",
    },
    en: {
      title: "About – Zoltán, founder of LightningWeb",
      description:
        "Personal attention, agency expertise. Meet Zoltán, who builds your website personally, from the first call to the day it goes live.",
    },
  },
  blog: {
    hu: {
      title: "Blog – tippek, hogy több vevő találjon meg",
      description:
        "Gyakorlati tippek weboldalról, webshopról, Google-ről és hirdetésekről, szakszavak nélkül, hogy több vevő találjon rá a vállalkozásodra.",
    },
    en: {
      title: "Blog – tips to help customers find you",
      description:
        "Practical tips on websites, online stores, Google and ads, without jargon, so more customers can find your small business online.",
    },
  },
  contact: {
    hu: {
      title: "Kapcsolat – kérj ajánlatot",
      description:
        "Írj nekem, vagy foglalj egy ingyenes 20 perces hívást. 72 órán belül válaszolok, a hívás után 3 napon belül írásos ajánlatot kapsz fix árral.",
    },
    en: {
      title: "Contact – get a quote",
      description:
        "Write to me or book a free 20-minute call. I reply within 72 hours, and you get a written quote with a fixed price within 3 days of the call.",
    },
  },
  privacy: {
    hu: {
      title: "Adatkezelési tájékoztató és impresszum",
      description: "A LightningWeb adatkezelési tájékoztatója és impresszuma.",
    },
    en: {
      title: "Privacy policy and imprint",
      description: "LightningWeb privacy policy and imprint.",
    },
  },
  terms: {
    hu: {
      title: "Általános szerződési feltételek (ÁSZF)",
      description:
        "A LightningWeb szolgáltatásainak általános szerződési feltételei.",
    },
    en: {
      title: "General terms and conditions",
      description: "General terms and conditions of LightningWeb services.",
    },
  },
};

function alternates(
  lang: Lang,
  path: string,
  alt: string,
): Metadata["alternates"] {
  const huPath = lang === "hu" ? path : alt;
  const enPath = lang === "en" ? path : alt;
  return {
    canonical: path,
    languages: { hu: huPath, en: enPath, "x-default": huPath },
  };
}

export function pageMetadata(lang: Lang, page: PageKey): Metadata {
  const t = TEXT[page][lang];
  const path = href(lang, page);
  return {
    title: page === "home" ? { absolute: t.title } : t.title,
    description: t.description,
    alternates: alternates(lang, path, altPath(lang, page)),
    openGraph: {
      title: t.title,
      description: t.description,
      url: path,
      locale: lang === "hu" ? "hu_HU" : "en_GB",
      type: "website",
      siteName: "LightningWeb",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image" },
    robots:
      page === "privacy" || page === "terms" ? { index: false } : undefined,
  };
}

export function caseMetadata(lang: Lang, k: RefKey): Metadata {
  const r = REF[k];
  const d = r[lang];
  const title = d.h1.replace(/\.$/, "");
  const path = caseHref(lang, k);
  return {
    title,
    description: d.meta,
    alternates: alternates(lang, path, altPath(lang, "work", k)),
    openGraph: {
      title,
      description: d.meta,
      url: path,
      images:
        "shots" in r
          ? [
              {
                url: `${r.shots.d.s}-1440.webp`,
                width: 1440,
                height: Math.round((r.shots.d.h * 1440) / 800),
              },
            ]
          : [OG_IMAGE],
      locale: lang === "hu" ? "hu_HU" : "en_GB",
      type: "article",
      siteName: "LightningWeb",
    },
    twitter: { card: "summary_large_image" },
  };
}

export function postMetadata(lang: Lang, p: Post): Metadata {
  const t = p[lang];
  const path = postHref(lang, p);
  const other: Lang = lang === "hu" ? "en" : "hu";
  return {
    title: t.title,
    description: t.meta ?? t.desc,
    alternates: alternates(lang, path, postHref(other, p)),
    openGraph: {
      title: t.title,
      description: t.meta ?? t.desc,
      url: path,
      images: [OG_IMAGE],
      locale: lang === "hu" ? "hu_HU" : "en_GB",
      type: "article",
      publishedTime: p.date,
      siteName: "LightningWeb",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "LightningWeb", template: "%s | LightningWeb" },
  applicationName: "LightningWeb",
};
