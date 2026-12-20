import type { Lang } from "@/lib/i18n";

/** HU / EN switch; `alt` is the URL of this page in the other language. */
export default function LangSwitch({ lang, alt }: { lang: Lang; alt: string }) {
  const hu = lang === "hu";
  return (
    <div className="lang" role="group" aria-label="Nyelv / Language">
      {/* A real link to the same page in the other language (good for SEO too). */}
      {hu ? (
        <span aria-current="true" lang="hu">
          HU
        </span>
      ) : (
        <a href={alt} hrefLang="hu" lang="hu">
          HU
        </a>
      )}
      {hu ? (
        <a href={alt} hrefLang="en" lang="en">
          EN
        </a>
      ) : (
        <span aria-current="true" lang="en">
          EN
        </span>
      )}
    </div>
  );
}
