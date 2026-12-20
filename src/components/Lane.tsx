import type { ReactNode } from "react";
import { seconds, type Measurement } from "@/lib/speed";
import type { Lang } from "@/lib/i18n";

/** One site in the speed duel: name, load time, pictures of the loading page and a bar. */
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
  /** The load time that fills the whole bar, the same for both sites */
  scale?: number;
  frames?: Measurement["frames"];
  own?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`lane${own ? " own" : ""}`}>
      <div className="lane-top">
        <b>{name}</b>
        <span className="t">
          {lcp == null ? "–" : `${seconds(Math.min(elapsed, lcp), lang)} s`}
        </span>
      </div>
      {frames.length > 0 && (
        <div className="film" aria-hidden="true">
          {frames.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={f.t}
              src={f.src}
              alt=""
              className={elapsed >= f.t ? "on" : undefined}
            />
          ))}
        </div>
      )}
      <div className="track">
        <i
          style={{
            transform: `scaleX(${lcp == null ? 0 : Math.min(elapsed, lcp) / scale})`,
          }}
        />
      </div>
      {children}
    </div>
  );
}
