import Link from "next/link";
import { caseHref, type Lang } from "@/lib/i18n";

/** Home page: names of the clients, linked to their case studies. */
export default function ClientLogos({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <div className="logos ink">
      <div className="wrap">
        <span className="note" style={{ color: "var(--mute-d)" }}>
          {hu ? <span>Akik már rám bízták</span> : <span>Trusted by</span>}
        </span>
        <div className="logo-row">
          <Link href={caseHref(lang, "tasko")}>
            <span>TaskoGrill</span>
          </Link>
          <Link href={caseHref(lang, "ruen")}>
            <span>Ruen Farm</span>
          </Link>
          <Link href={caseHref(lang, "oz")}>
            <span>Oz’s Chili</span>
          </Link>
          <Link href={caseHref(lang, "envolve")}>
            <span>eNvolve</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
