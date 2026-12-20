import type { ReactNode } from "react";
import { isBlank, stateAt } from "@/lib/frames";
import { seconds, type Measurement } from "@/lib/speed";
import type { Lang } from "@/lib/i18n";

/** Both sites are shown at the same moments, so their pictures line up. */
const MOMENTS = [0.2, 0.4, 0.6, 0.8, 1];

/** One site in the speed duel: name, a line that runs to its load time, and pictures of the loading page. */
export default function Lane({
  lang,
  name,
  lcp,
  elapsed = Infinity,
  scale = lcp ?? 1,
  frames = [],
  own,
  children,
}: {
  lang: Lang;
  name: string;
  lcp: number | null;
  /** Milliseconds since the start of the race; the finished state by default */
  elapsed?: number;
  /** The load time at the right end of the axis, the same for both sites */
  scale?: number;
  frames?: Measurement["frames"];
  own?: boolean;
  children?: ReactNode;
}) {
  const now = lcp == null ? 0 : Math.min(elapsed, lcp);
  const at = now / scale;
  // the label and the marker stay inside the track at both ends
  const inside = { transform: `translateX(-${at * 100}%)` };
  return (
    <div className={`lane${own ? " own" : ""}`}>
      <b className="lane-name">{name}</b>
      <div className="track">
        <i style={{ transform: `scaleX(${at})` }} />
        <div
          className="mark-at"
          style={{ transform: `translateX(${at * 100}%)` }}
        >
          <span className="t" style={inside}>
            {lcp == null ? "–" : `${seconds(now, lang)} s`}
          </span>
          {lcp != null && <span className="dot" style={inside} />}
        </div>
      </div>
      {frames.length > 0 && (
        <div className="film" aria-hidden="true">
          {MOMENTS.map((m) => {
            const t = m * scale;
            const src = stateAt(frames, t);
            const cls = elapsed >= t ? "shot-at on" : "shot-at";
            return src && !isBlank(src) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={m} src={src} alt="" className={cls} />
            ) : (
              <span key={m} className={`${cls} blank`}>
                {lang === "hu" ? "még üres" : "blank"}
              </span>
            );
          })}
        </div>
      )}
      {children}
    </div>
  );
}
