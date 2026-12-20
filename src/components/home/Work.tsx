import Link from "next/link";
import CaseGrid from "@/components/CaseGrid";
import { href, type Lang } from "@/lib/i18n";

/** Home page: the four live projects. */
export default function Work({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <section className="sec ink">
      <div className="wrap">
        <div className="sec-head">
          {hu ? (
            <h2>
              Munkák, amik élesben futnak.
            </h2>
          ) : (
            <h2>
              Work that’s live right now.
            </h2>
          )}
          <div>
            <Link className="btn btn-line" href={href(lang, "work")}>
              {hu ? (
                <span>Összes referencia</span>
              ) : (
                <span>All projects</span>
              )}
            </Link>
          </div>
        </div>
        <CaseGrid lang={lang} />
      </div>
    </section>
  );
}
