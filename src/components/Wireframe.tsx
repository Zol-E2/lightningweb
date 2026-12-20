import type { Lang } from "@/lib/i18n";

/** Decorative sketch of the planned site: one box per page, at most 8, then "+N". */
export default function Wireframe({
  lang,
  pages,
  special,
  total,
  twoLanguages,
}: {
  lang: Lang;
  /** names of the ordinary pages, the home page first */
  pages: string[];
  /** pages that come from the choices: blog, products, cart */
  special: string[];
  /** number of ordinary pages, also those without a name */
  total: number;
  twoLanguages: boolean;
}) {
  const shown = pages.slice(0, 8 - special.length);
  const more = total - shown.length;
  return (
    <div className="wire" aria-hidden="true">
      {shown.map((name, i) => (
        <div key={name}>
          {name}
          {i === 0 && twoLanguages && (
            <small>{lang === "hu" ? "HU / EN" : "EN / HU"}</small>
          )}
        </div>
      ))}
      {special.map((name) => (
        <div key={name} className="ex">
          {name}
        </div>
      ))}
      {more > 0 && <div className="more">+{more}</div>}
    </div>
  );
}
