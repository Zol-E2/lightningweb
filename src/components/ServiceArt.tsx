import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { formatFt } from "@/lib/prices";

/*
 * Small flat drawings for the services (home page cards and Services page).
 * The markup is the finished state; PlayOnce rewinds the ".fx" ones that are
 * below the fold and lets them play once when they scroll into view.
 */

const at = (seconds: number) =>
  ({ "--d": `${seconds.toFixed(2)}s` }) as CSSProperties;

function Note({ lang }: { lang: Lang }) {
  return (
    <span className="art-note">
      {lang === "hu" ? "szemléltetés" : "illustration"}
    </span>
  );
}

/** Website: a wireframe that puts itself together, then a phone outline. */
export function SiteArt() {
  return (
    <div className="art-site fx" aria-hidden="true">
      <div>
        <i className="ti" style={at(0)} />
        <i className="ti s" style={at(0.08)} />
        <i className="tx" style={at(0.18)} />
        <i className="tx s" style={at(0.26)} />
        <i className="bt" style={at(0.36)} />
      </div>
      <div className="im" style={at(0.2)} />
      <div className="mob" style={at(0.9)}>
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

/** Online store: two products and a payment that goes through once. */
export function ShopArt({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <div aria-hidden="true">
      <div className="art-shop fx">
        <div className="row">
          <svg viewBox="0 0 34 34" style={{ color: "#d6582a" }}>
            <rect width="34" height="34" rx="8" fill="#fde7dc" />
            <path d="M8 20h18M10 20l2 6h10l2-6M13 20v-6M21 20v-6M17 20v-8" />
          </svg>
          <span>{hu ? "Acél grillsütő" : "Steel grill"}</span>
          <b>{formatFt(89900, lang)}</b>
        </div>
        <div className="row">
          <svg viewBox="0 0 34 34" style={{ color: "#c48a07" }}>
            <rect width="34" height="34" rx="8" fill="#fdf1cf" />
            <path d="M11 13h12l-1 12H12zM13 13a4 4 0 0 1 8 0" />
          </svg>
          <span>{hu ? "Akácméz, 500\u00a0g" : "Acacia honey, 500\u00a0g"}</span>
          <b>{formatFt(3400, lang)}</b>
        </div>
        <div className="pay">
          <span>{hu ? "Fizetés kártyával" : "Pay by card"}</span>
          <span className="done">
            {hu ? "Fizetve, a számla elment" : "Paid, invoice sent"}
          </span>
        </div>
      </div>
      <Note lang={lang} />
    </div>
  );
}

/** Google: a search is typed in and "your business" climbs to the top. */
export function SearchArt({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <div aria-hidden="true">
      <div className="art-search fx">
        <div className="q">
          <svg>
            <use href="#i-search" />
          </svg>
          <span>{hu ? "grillsütő Nyíregyháza" : "steel grill Nyíregyháza"}</span>
        </div>
        <div className="r me">
          <i />
          <i />
          <b>{hu ? "a te céged" : "your business"}</b>
        </div>
        <div className="r">
          <i />
          <i />
        </div>
        <div className="r">
          <i />
          <i />
        </div>
      </div>
      <Note lang={lang} />
    </div>
  );
}

const CALLS = [22, 26, 24, 30, 28, 52, 64, 78];

/** Ads: weekly calls, the last three weeks after the campaign started. */
export function AdsArt({ lang }: { lang: Lang }) {
  return (
    <div aria-hidden="true">
      <div className="art-ads fx">
        {CALLS.map((h, i) => (
          <i key={i} style={{ ...at(i * 0.06), height: `${h}%` }} />
        ))}
      </div>
      <div className="art-weeks">
        {CALLS.map((h, i) => (
          <span key={i}>{i + 1}.</span>
        ))}
      </div>
      <span className="art-note">
        {lang === "hu"
          ? "Heti hívások egy kampány indulása körül, szemléltetés"
          : "Weekly calls around the start of a campaign, illustration"}
      </span>
    </div>
  );
}

const TILES: [string, ReactNode][] = [
  ["#173a44", <circle key="a" cx="12" cy="12" r="6" fill="#2fd0f5" />],
  ["#2a2216", <path key="b" d="M13 3 6 14h5l-1 7 7-11h-5z" fill="#f5b83d" />],
  [
    "#1a2c22",
    <path
      key="c"
      d="M12 20c-6-4-8-8-5-11 2-2 4-1 5 1 1-2 3-3 5-1 3 3 1 7-5 11z"
      fill="#34d17f"
    />,
  ],
  [
    "#2c1a22",
    <rect key="d" x="6" y="6" width="12" height="12" rx="3" fill="#ff7aa2" />,
  ],
  ["#1d2127", <path key="e" d="M5 17 10 10l3 4 2-3 4 6z" fill="#8d949d" />],
  [
    "#173a44",
    <path
      key="f"
      d="M6 12h12M12 6v12"
      stroke="#2fd0f5"
      strokeWidth="2.5"
      strokeLinecap="round"
    />,
  ],
];

/** Social media: a small feed of flat tiles. */
export function SocialArt() {
  return (
    <div className="art-social fx" aria-hidden="true">
      {TILES.map(([background, icon], i) => (
        <i key={i} style={{ ...at(i * 0.07), background }}>
          <svg viewBox="0 0 24 24">{icon}</svg>
        </i>
      ))}
    </div>
  );
}

const CARE: Record<Lang, [string, string][]> = {
  hu: [
    ["Biztonsági mentés kész", "ma"],
    ["Minden frissítve", "ma"],
    ["Védelem aktív", "folyamatos"],
  ],
  en: [
    ["Backup complete", "today"],
    ["Everything updated", "today"],
    ["Protection active", "ongoing"],
  ],
};

/** Maintenance: a short log that ticks itself off. */
export function CareArt({ lang }: { lang: Lang }) {
  return (
    <div className="checks fx" aria-hidden="true">
      {CARE[lang].map(([what, when], i) => (
        <div key={what} style={at(0.1 + i * 0.25)}>
          <span>{what}</span>
          <small>{when}</small>
        </div>
      ))}
    </div>
  );
}
