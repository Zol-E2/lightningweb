import JsonLd from "@/components/JsonLd";
import { CONTACT, SITE_URL, type Lang } from "@/lib/i18n";
import { COMPANY } from "@/lib/legal";
import { formatFt, PRICE } from "@/lib/prices";

/** Structured data so Google understands the business (name, area, services). */
export default function BusinessJsonLd({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const offer = (name: string, price: number, desc: string) => ({
    "@type": "Offer",
    priceCurrency: "HUF",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: price,
      priceCurrency: "HUF",
      valueAddedTaxIncluded: false,
    },
    itemOffered: { "@type": "Service", name, description: desc },
  });
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: "LightningWeb",
    legalName: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    image: `${SITE_URL}/og.png`,
    founder: {
      "@type": "Person",
      name: "Elek Zoltán",
      jobTitle: hu ? "alapító, webfejlesztő" : "founder, web developer",
      sameAs: [CONTACT.social.linkedin],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: hu ? "Szolgáltatások" : "Services",
      itemListElement: [
        offer(
          hu ? "Bemutatkozó weboldal" : "Starter website",
          PRICE.base.starter[0],
          hu
            ? "Egyedi tervezésű, gyors weboldal 5 oldallal."
            : "Custom-designed fast website, 5 pages.",
        ),
        offer(
          hu ? "Céges weboldal" : "Business website",
          PRICE.base.business[0],
          hu
            ? "Bővebb céges weboldal 10 oldallal, SEO alapokkal."
            : "Larger business website, 10 pages, SEO basics.",
        ),
        offer(
          hu ? "Webshop" : "Online store",
          PRICE.base.shop[0],
          hu
            ? "Webshop fizetéssel, szállítással, számlázással."
            : "Online store with payments, shipping and invoicing.",
        ),
        offer(
          hu ? "Keresőoptimalizálás (SEO)" : "Search engine optimisation (SEO)",
          PRICE.monthly.seo,
          hu
            ? "Havi SEO, Google Cégprofil kezelés."
            : "Monthly SEO and Google Business Profile management.",
        ),
        offer(
          hu ? "Google és Facebook hirdetés" : "Google and Facebook ads",
          PRICE.monthly.ads,
          hu
            ? "Hirdetéskezelés a hirdetési költés 15%-áért, próbahónappal."
            : "Ad management for 15% of ad spend, with a trial month.",
        ),
        offer(
          hu ? "Közösségi média kezelés" : "Social media management",
          PRICE.monthly.social,
          hu
            ? "Facebook és Instagram tartalom és kezelés."
            : "Facebook and Instagram content and management.",
        ),
      ],
    },
    email: CONTACT.email,
    telephone: CONTACT.phone.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ibrány",
      addressRegion: "Szabolcs-Szatmár-Bereg",
      addressCountry: "HU",
    },
    sameAs: Object.values(CONTACT.social),
    areaServed: [
      "Debrecen",
      "Nyíregyháza",
      "Ibrány",
      "Szabolcs-Szatmár-Bereg",
      "Hajdú-Bihar",
      "Borsod-Abaúj-Zemplén",
      "Magyarország",
    ],
    knowsLanguage: ["hu", "en"],
    description:
      lang === "hu"
        ? "Weboldal készítés, webshop, Google és Facebook hirdetés, SEO és közösségi média kisvállalkozásoknak."
        : "Websites, online stores, Google and Facebook ads, SEO and social media for small businesses.",
    priceRange: `${formatFt(PRICE.base.starter[0], lang)} –`,
  };
  return <JsonLd data={data} />;
}
