"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Lane from "@/components/Lane";
import type { Lang } from "@/lib/i18n";
import {
  compare,
  OWN_SPEED,
  seconds,
  ticks,
  verdict,
  type Measurement,
} from "@/lib/speed";

type Props = {
  lang: Lang;
  dom: string;
  site: Measurement;
  own: Measurement | null;
};

const colorOf = (v: number) =>
  v >= 80 ? "#34d17f" : v >= 50 ? "#f5b83d" : "#ff5d5d";

function Gauge({ label, v, txt }: { label: string; v: number; txt?: string }) {
  const off = (201 * (1 - v / 100)).toFixed(1);
  return (
    <div className="gauge" style={{ "--c": colorOf(v) } as CSSProperties}>
      <div className="gw">
        <svg viewBox="0 0 76 76" aria-hidden="true">
          <circle className="bg" cx="38" cy="38" r="32" />
          <circle
            className="fg"
            cx="38"
            cy="38"
            r="32"
            style={{ strokeDashoffset: off }}
          />
        </svg>
        <b>{txt ?? v}</b>
      </div>
      {label}
    </div>
  );
}

/** The two measured loads on one time axis, replayed at 1.4 times the real speed. */
export function Duel({ lang, dom, site, own }: Props) {
  const hu = lang === "hu";
  const ownLcp = own?.lcp ?? OWN_SPEED.lcp;
  const ownFrames = own?.frames ?? [];
  const scale = Math.max(ownLcp, site.lcp ?? 0);
  const [elapsed, setElapsed] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 0,
  );
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start: number | undefined;
    let raf = requestAnimationFrame(function step(now) {
      start ??= now;
      const t = (now - start) * 1.4;
      setElapsed(t < scale ? t : Infinity);
      if (t < scale) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [scale]);

  return (
    <div className="duel">
      <div className="axis" aria-hidden="true">
        {ticks(scale).map((t) => (
          <span key={t} style={{ left: `${(t / scale) * 100}%` }}>
            {t % 1000 ? seconds(t, lang) : t / 1000}
            {t === 0 && " s"}
          </span>
        ))}
      </div>
      <Lane
        lang={lang}
        name={OWN_SPEED.domain}
        lcp={ownLcp}
        elapsed={elapsed}
        scale={scale}
        frames={ownFrames}
        own
      >
        {own?.lcp == null && (
          <span className="note">
            {hu ? "mérve: " : "measured on "}
            {OWN_SPEED.date[lang]}
          </span>
        )}
      </Lane>
      <Lane
        lang={lang}
        name={dom}
        lcp={site.lcp}
        elapsed={elapsed}
        scale={scale}
        frames={site.frames}
      />
    </div>
  );
}

/** Result of a website check in short: who is faster, the grade and what it means in plain words. */
export function Summary({ lang, site: s, own }: Omit<Props, "dom">) {
  const hu = lang === "hu";
  const L = (h: string, e: string) => (hu ? h : e);
  /* Speed weighs most: it is what visitors feel first. One weak area caps the grade. */
  const avg = Math.round(
    s.perf * 0.4 + s.mob * 0.25 + s.seo * 0.25 + (s.sec ? 10 : 0),
  );
  const low = Math.min(s.perf, s.mob, s.seo);
  const c = colorOf(avg);
  let g: "A" | "B" | "C" | "D" | "E" =
    avg >= 90 ? "A" : avg >= 75 ? "B" : avg >= 60 ? "C" : avg >= 45 ? "D" : "E";
  if (g === "A" && low < 80) g = "B";
  if ((g === "A" || g === "B") && (low < 50 || !s.sec)) g = "C";
  const state = {
    A: L("Kiváló állapot", "Excellent"),
    B: L("Jó, de van mit javítani", "Good, room to improve"),
    C: L(
      "Közepes: vevőket veszíthetsz",
      "Average: you may be losing customers",
    ),
    D: L("Gyenge: sok vevőt veszítesz", "Weak: you’re losing customers"),
    E: L("Kritikus: sürgős frissítés kell", "Critical: needs an urgent update"),
  }[g];
  type Level = "ok" | "warn" | "bad";
  const lvl = (v: number): Level => (v >= 90 ? "ok" : v >= 50 ? "warn" : "bad");
  const pick = (v: number, t: Record<Level, string>): [Level, string] => [
    lvl(v),
    t[lvl(v)],
  ];
  const finds: [Level, string][] = [
    pick(s.perf, {
      ok: L("Gyorsan tölt be.", "Loads fast."),
      warn: L(
        "Lehetne gyorsabb. Minden plusz másodperc betöltés látogatókba kerül.",
        "Could be faster. Every extra second of loading costs visitors.",
      ),
      bad: L(
        "Lassan tölt be. A látogatók egy része már a betöltés előtt elmegy.",
        "Loads slowly. Some visitors leave before it appears.",
      ),
    }),
    pick(s.mob, {
      ok: L("Telefonon jól használható.", "Works well on phones."),
      warn: L(
        "Telefonon használható, de vannak apró hibák (kis gombok, kontraszt).",
        "Usable on phones, with small issues (small buttons, contrast).",
      ),
      bad: L(
        "Telefonon nehezen használható: apró szövegek, kis gombok.",
        "Hard to use on phones: tiny text, small buttons.",
      ),
    }),
    pick(s.seo, {
      ok: L(
        "A Google jól érti az oldalt.",
        "Google understands the site well.",
      ),
      warn: L(
        "A Google nagyjából érti az oldalt, de van mit pontosítani.",
        "Google mostly understands the site, but there’s room to improve.",
      ),
      bad: L(
        "A Google nem érti pontosan, mivel foglalkozol, ezért hátrébb sorol.",
        "Google doesn’t clearly understand what you do, so it ranks you lower.",
      ),
    }),
  ];
  if (!s.sec)
    finds.push([
      "bad",
      L(
        "Nincs biztonságos (https) kapcsolat, a böngésző figyelmeztet.",
        "No secure (https) connection; browsers show a warning.",
      ),
    ]);

  const ownLcp = own?.lcp ?? OWN_SPEED.lcp;
  return (
    <>
      <div className="verdict">
        {s.lcp != null && (
          <>
            <strong>{verdict(ownLcp, s.lcp, lang)}</strong>
            <p>{compare(ownLcp, s.lcp, lang)}</p>
          </>
        )}
        <p>
          {state}. {L("Összpontszám: ", "Overall score: ")}
          {avg}/100
        </p>
      </div>
      <div className="gauges">
        <div className="gauge" style={{ "--c": c } as CSSProperties}>
          <b className="grade">{g}</b>
          {L("Jegy", "Grade")}
        </div>
        <Gauge label={L("Sebesség", "Speed")} v={s.perf} />
        {/* may break into two lines on a phone */}
        <Gauge label={L("Használ\u00adhatóság", "Usability")} v={s.mob} />
        <Gauge label="Google" v={s.seo} />
        <Gauge
          label={L("Biztonság", "Security")}
          v={s.sec ? 100 : 15}
          txt={s.sec ? "✓" : "✕"}
        />
      </div>
      <ul className="finds">
        {finds.map(([lv, t]) => (
          <li
            key={t}
            className={lv === "ok" ? "ok" : undefined}
            style={
              {
                "--c":
                  lv === "ok"
                    ? "#34d17f"
                    : lv === "warn"
                      ? "#f5b83d"
                      : "#ff5d5d",
              } as CSSProperties
            }
          >
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}
