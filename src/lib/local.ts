import { formatFt, PRICE } from "@/lib/prices";

/**
 * Local landing pages (Hungarian only): one per city where clients search for
 * "weboldal készítés <város>". Each has its own text so they are not duplicates.
 */
export type LocalPage = {
  slug: string;
  city: string;
  /** "Nyíregyházán", "Debrecenben" */
  inCity: string;
  /** "nyíregyházi", "debreceni" */
  adj: string;
  title: string;
  description: string;
  lead: string;
  /** Why a local partner helps here: [title, text] */
  why: [string, string][];
  /** Nearby towns also served */
  near: string[];
  faq: [string, string][];
};

export const LOCAL: LocalPage[] = [
  {
    slug: "weboldal-keszites-nyiregyhaza",
    city: "Nyíregyháza",
    inCity: "Nyíregyházán",
    adj: "nyíregyházi",
    title: "Weboldal és honlap készítés Nyíregyházán – LightningWeb",
    description:
      `Weboldal, honlap és webshop készítés nyíregyházi vállalkozásoknak ${formatFt(PRICE.base.starter[0])}-tól. Fix ár, fix határidő, Google-optimalizálás. Ingyenes konzultáció.`,
    lead: "Szabolcsi vállalkozóként szabolcsi vállalkozásoknak készítek gyors, modern weboldalt és webshopot, hogy a nyíregyházi és környékbeli vevők téged találjanak meg a Google-ön.",
    why: [
      [
        "Helyben vagyok",
        "Ibrányból dolgozom, Nyíregyháza fél óra. Ha szeretnéd, személyesen is leülünk, de minden intézhető telefonon és online is.",
      ],
      [
        "Ismerem a szabolcsi piacot",
        "Dolgoztam újfehértói grillgyártónak (TaskoGrill) és szabolcsi méztermelőnek (Ruen Farm). Tudom, hogyan keresnek a helyi vevők, és mi győzi meg őket.",
      ],
      [
        "Hogy a térképen is ott legyél",
        "A Google Cégprofilt is beállítom, így amikor valaki Nyíregyházán rákeres a szolgáltatásodra, a térképes találatok között is megjelensz.",
      ],
    ],
    near: [
      "Nyíregyháza",
      "Ibrány",
      "Kisvárda",
      "Mátészalka",
      "Tiszavasvári",
      "Újfehértó",
      "Nagykálló",
      "Baktalórántháza",
      "Kemecse",
      "Nyírbátor",
    ],
    faq: [
      [
        "Mennyibe kerül egy weboldal Nyíregyházán?",
        `Egy bemutatkozó weboldal ${formatFt(PRICE.base.starter[0])}-tól, egy céges oldal ${formatFt(PRICE.base.business[0])}-tól, egy webshop ${formatFt(PRICE.base.shop[0])}-tól indul. Áfát nem számolok fel, a végleges, fix árat egy ingyenes beszélgetés után mondom meg.`,
      ],
      [
        "Mennyi idő alatt készül el?",
        "Start 3 hét, Business 4 hét, Webshop 4–6 hét, a tartalmak beérkezésétől. A pontos határidőt előre rögzítem.",
      ],
      [
        "Személyesen is tudunk találkozni?",
        "Igen, Nyíregyházán és Szabolcs megyében szívesen elmegyek hozzád. Ha neked kényelmesebb, telefonon vagy videóhívásban is mindent megbeszélünk.",
      ],
      [
        "A régi honlapomat is fel tudod újítani?",
        "Igen. Megnézem, mi működik a mostani oldaladon, és egy gyorsabb, modernebb oldalt építek helyette úgy, hogy a Google-helyezésed se vesszen el.",
      ],
    ],
  },
  {
    slug: "weboldal-keszites-debrecen",
    city: "Debrecen",
    inCity: "Debrecenben",
    adj: "debreceni",
    title: "Weboldal és honlap készítés Debrecenben – LightningWeb",
    description:
      `Weboldal, honlap és webshop készítés debreceni vállalkozásoknak ${formatFt(PRICE.base.starter[0])}-tól. Fix ár, gyors oldalak, Google-optimalizálás. Ingyenes konzultáció.`,
    lead: "Debreceni kis- és középvállalkozásoknak készítek gyors, modern weboldalt és webshopot, ami érthetően bemutatja, mit kínálsz, és amiből érdeklődő, hívás vagy vásárlás lesz.",
    why: [
      [
        "Debrecenben is ott vagyok",
        "Az időm nagy részét Debrecenben töltöm, így személyesen is könnyen találkozunk. Ha neked egyszerűbb, telefonon és online is mindent elintézek.",
      ],
      [
        "Kitűnni egy nagyvárosban",
        "Debrecenben minden szakmában sok a versenytárs. Egy gyors, jól megírt oldal és a helyi kulcsszavakra optimalizált tartalom segít, hogy a keresőben előrébb kerülj náluk.",
      ],
      [
        "Hogy a térképen is ott legyél",
        "A Google Cégprofilt is beállítom, így amikor valaki Debrecenben rákeres a szolgáltatásodra, a térképes találatok között is megjelensz.",
      ],
    ],
    near: [
      "Debrecen",
      "Hajdúböszörmény",
      "Hajdúszoboszló",
      "Hajdúnánás",
      "Balmazújváros",
      "Berettyóújfalu",
      "Hajdúsámson",
      "Létavértes",
    ],
    faq: [
      [
        "Mennyibe kerül egy weboldal Debrecenben?",
        `Egy bemutatkozó weboldal ${formatFt(PRICE.base.starter[0])}-tól, egy céges oldal ${formatFt(PRICE.base.business[0])}-tól, egy webshop ${formatFt(PRICE.base.shop[0])}-tól indul. Áfát nem számolok fel, a végleges, fix árat egy ingyenes beszélgetés után mondom meg.`,
      ],
      [
        "Mennyi idő alatt készül el?",
        "Start 3 hét, Business 4 hét, Webshop 4–6 hét, a tartalmak beérkezésétől. A pontos határidőt előre rögzítem.",
      ],
      [
        "Webshopot is készítesz?",
        "Igen, bankkártyás fizetéssel, szállítással és számlázással. Két élő webshopomat a Munkáink oldalon meg is nézheted.",
      ],
      [
        "Hirdetést és Google-optimalizálást is vállalsz?",
        "Igen. A weboldal mellett Google és Facebook hirdetéseket, keresőoptimalizálást és közösségi média kezelést is vállalok, így minden egy kézben van.",
      ],
    ],
  },
];

export const localBySlug = (slug: string) => LOCAL.find((l) => l.slug === slug);
