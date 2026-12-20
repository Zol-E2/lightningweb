import { CONTACT, type Lang } from "@/lib/i18n";
import { COMPANY, LEGAL_UPDATED, PRIVACY } from "@/lib/legal";
import ArticleBody from "@/components/ArticleBody";
import { formatDate } from "@/components/pages/PostPage";

/** Imprint + full privacy policy (texts in src/lib/legal.ts). */
export default function PrivacyPage({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <>
      <section className="sub ink">
        <div className="grid-bg" />
        <div className="wrap">
          <h1>{hu ? "Adatkezelés és impresszum" : "Privacy & imprint"}</h1>
          <p className="lead">
            {hu ? "Hatályos: " : "Effective: "}
            {formatDate(lang, LEGAL_UPDATED)}
          </p>
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap legal-text">
          <h2 id="impresszum">{hu ? "Impresszum" : "Imprint"}</h2>
          <ul>
            <li>
              {hu ? "Szolgáltató" : "Provider"}: {COMPANY.name} (
              {hu ? "márkanév" : "brand"}: LightningWeb)
            </li>
            <li>
              {hu ? "Székhely és telephely" : "Registered office"}:{" "}
              {COMPANY.seat}
            </li>
            <li>
              {hu
                ? "Egyéni vállalkozói nyilvántartási szám"
                : "Sole trader registration number"}
              : {COMPANY.reg}
            </li>
            <li>{hu ? "Adószám" : "Tax number"}: {COMPANY.tax}</li>
            <li>
              {hu
                ? "Alanyi adómentes, az árak áfát nem tartalmaznak."
                : "VAT exempt (small business); prices include no VAT."}
            </li>
            <li>E-mail: {CONTACT.email}</li>
            <li>
              {hu ? "Telefon" : "Phone"}: {CONTACT.phone}
            </li>
            <li>
              {hu
                ? "Tárhelyszolgáltató: Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (cloudflare.com)"
                : "Hosting: Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (cloudflare.com)"}
            </li>
          </ul>
          <h2 id="adatkezeles" className="legal-h">
            {hu ? "Adatkezelési tájékoztató" : "Privacy policy"}
          </h2>
          <ArticleBody lang={lang} body={PRIVACY[lang]} />
        </div>
      </section>
    </>
  );
}
