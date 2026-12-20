"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { caseHref, type Lang } from "@/lib/i18n";
import { REF, REF_KEYS } from "@/lib/refs";
import { shotSrc } from "@/components/RefMock";
import { Icon } from "@/components/Icon";
import Img from "@/components/Img";

/** Hero showcase: laptop + phone mock-up cycling through the real projects. */
export default function Showcase({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const [idx, setIdx] = useState(0);
  const [tick, setTick] = useState(0); // bumps on every change, restarts animations
  const [paused, setPaused] = useState(false);

  /* the next project comes 5 seconds after the last change */
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setTimeout(() => {
      setIdx((i) => (i + 1) % REF_KEYS.length);
      setTick((t) => t + 1);
    }, 5000);
    return () => clearTimeout(timer);
  }, [tick, paused]);

  const pick = (i: number) => {
    setIdx(i);
    setTick((t) => t + 1);
  };

  const k = REF_KEYS[idx];
  const r = REF[k];
  const m = r[lang].m;
  const vars = { "--p": r.p, "--s": r.s, "--t": r.tx } as CSSProperties;
  const swap = tick > 0 ? "swap" : "";
  const shots = "shots" in r ? r.shots : undefined;
  const phone = shots && "m" in shots ? (shots.m as string) : undefined;

  return (
    <div className="show">
      <div className="float">
        <span className="ic" style={{ color: "var(--volt)" }}>
          <Icon id="i-search" />
        </span>
        {r[lang].tag}
      </div>
      <div className="stage">
        <div className="browser">
          <div className="chrome">
            <i />
            <i />
            <i />
            <span className="url">{r.url}</span>
          </div>
          <div className={`site ${swap}`} style={vars} key={`s${tick}`}>
            <div className="site-nav">
              <b>{r.name}</b>
              <span>
                {m.nav.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </span>
            </div>
            <div className="site-hero">
              <div>
                <div className="h5">{m.h}</div>
                <p>{m.sub}</p>
                <span className="sbtn">{m.btn}</span>
              </div>
              <div className="site-img">
                <Icon id={r.ic} />
              </div>
            </div>
            <div className="site-cards">
              {m.cards.map((c) => (
                <div key={c}>{c}</div>
              ))}
            </div>
          </div>
          <Img
            key={`si${tick}`}
            className={`simg ${shots ? swap : "off"}`}
            {...shotSrc(shots?.d ?? REF.tasko.shots.d)}
            sizes="(max-width: 900px) 92vw, 640px"
            alt={shots ? `${r.name} ${hu ? "weboldal" : "website"}` : ""}
            width={800}
            height={430}
            fetchPriority={idx === 0 ? "high" : undefined}
          />
        </div>
        <div className="phone">
          <Img
            key={`mi${tick}`}
            className={`pimg ${phone ? swap : "off"}`}
            src={phone ?? REF.tasko.shots.m}
            fetchPriority="low"
            alt=""
            width={400}
            height={700}
          />
          <div className={`site ${swap}`} style={vars} key={`m${tick}`}>
            <div className="site-nav">
              <b>{r.name}</b>
            </div>
            <div className="site-img">
              <Icon id={r.ic} />
            </div>
            <div className="h5">{m.h}</div>
            <span className="sbtn">{m.btn}</span>
          </div>
        </div>
      </div>
      <div className={`tabs${paused ? " paused" : ""}`}>
        <div role="tablist" aria-label={hu ? "Munkáink" : "Our work"}>
        {REF_KEYS.map((key, i) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={i === idx}
            onClick={() => pick(i)}
          >
            <Icon id={REF[key].ic} />
            {REF[key].name}
            <span className="prog" key={i === idx ? `p${tick}` : "p"} />
          </button>
        ))}
        </div>
        <button
          className="pause"
          type="button"
          aria-label={
            paused
              ? hu
                ? "Automatikus váltás indítása"
                : "Start the slideshow"
              : hu
                ? "Automatikus váltás megállítása"
                : "Pause the slideshow"
          }
          onClick={() => setPaused(!paused)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M8 5v14l11-7z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} />
          </svg>
        </button>
      </div>
      <span className="tabs-cap">
        {hu ? "Valódi, élő munkáink." : "Real, live projects."}{" "}
        <Link href={caseHref(lang, k)}>
          {hu ? "Megnézem az esettanulmányt" : "See the case study"}
        </Link>
      </span>
    </div>
  );
}
