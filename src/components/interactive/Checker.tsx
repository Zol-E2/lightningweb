"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import Lane from "@/components/Lane";
import { href, type Lang } from "@/lib/i18n";
import { setDraft } from "@/lib/draft";
import { compare, OWN_SPEED, type Measurement } from "@/lib/speed";

const loadResult = () => import("@/components/interactive/CheckResult");
const Duel = dynamic(() => loadResult().then((m) => m.Duel));
const Summary = dynamic(() => loadResult().then((m) => m.Summary));

type Report = { dom: string; site: Measurement; own: Measurement | null };

async function measure(dom: string) {
  const res = await fetch(`/api/pagespeed?url=${encodeURIComponent(dom)}`);
  const data = (await res.json()) as Partial<Measurement> & { error?: string };
  if (!res.ok || data.error || data.perf == null)
    throw new Error(data.error ?? "failed");
  return { lcp: null, frames: [], ...data } as Measurement;
}

function cleanDomain(raw: string) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
}

/**
 * Speed duel and free website check. Runs Google's real PageSpeed measurement
 * through /api/pagespeed for the visitor's site and for this one, then replays
 * the two loads side by side and explains the result in plain words.
 */
export default function Checker({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const L = (h: string, e: string) => (hu ? h : e);
  const [rep, setRep] = useState<Report | null>(null);
  const [scan, setScan] = useState<{ dom: string; step: number } | null>(null);
  const [error, setError] = useState<{ dom: string; text: string } | null>(
    null,
  );
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const stepTimer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(stepTimer.current), []);

  const steps = [
    L("Betöltési sebesség mérése", "Measuring load speed"),
    L("Használhatóság ellenőrzése", "Checking usability"),
    L("Google-láthatóság vizsgálata", "Checking Google visibility"),
    L("Biztonság ellenőrzése", "Checking security"),
  ];

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (scan) return;
    const dom = cleanDomain(input.current?.value ?? "");
    if (!/^[a-z0-9áéíóöőúüű-]+(\.[a-z0-9áéíóöőúüű-]+)+$/.test(dom)) {
      const f = form.current;
      if (f) {
        f.classList.remove("shake");
        void f.offsetWidth;
        f.classList.add("shake");
      }
      input.current?.focus();
      return;
    }
    setError(null);
    setRep(null);
    void loadResult(); // the result view arrives while Google measures
    setScan({ dom, step: 0 });
    // The real measurement takes 10-30 s; advance the step list while we wait.
    stepTimer.current = setInterval(
      () =>
        setScan((s) =>
          s && s.step < steps.length - 1 ? { ...s, step: s.step + 1 } : s,
        ),
      4000,
    );
    try {
      const theirs = measure(dom);
      const own = measure(OWN_SPEED.domain).catch(() => null);
      const site = await theirs;
      // our own result is usually stored already; don't hold up the visitor's
      const late = new Promise<null>((r) => setTimeout(() => r(null), 5000));
      setRep({ dom, site, own: await Promise.race([own, late]) });
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setError({
        dom,
        text:
          code === "busy"
            ? L(
                "A Google mérőszolgáltatása most túlterhelt. Próbáld újra egy perc múlva, vagy kérj ingyenes elemzést, és megnézem helyetted.",
                "Google’s measuring service is busy right now. Try again in a minute, or request a free analysis and I’ll check it for you.",
              )
            : code === "timeout"
              ? L(
                  "Ezt az oldalt most nem sikerült lemérni. Lehet, hogy nagyon lassú, vagy nem engedi a mérést. Próbáld újra pár perc múlva.",
                  "We couldn't measure this site right now. It may be very slow or blocking the test. Try again in a few minutes.",
                )
              : L(
                  "Ezt az oldalt most nem sikerült lemérni. Lehet, hogy nem elérhető, túl lassan válaszol, vagy letiltja az automatikus mérést (ilyen például a Facebook). Kérj ingyenes elemzést, és megnézem helyetted.",
                  "This site couldn’t be measured. It may be offline, too slow to respond, or it blocks automated tests (Facebook does, for example). Request a free analysis and I’ll check it for you.",
                ),
      });
    } finally {
      clearInterval(stepTimer.current);
      setScan(null);
    }
  }

  const shown = rep?.dom ?? error?.dom;
  const askAnalysis = () =>
    setDraft(
      L(
        `Kérem a(z) ${shown} részletes elemzését.`,
        `Please send me a full analysis of ${shown}.`,
      ),
    );

  const analysis = (
    <Link
      className="btn btn-volt"
      href={href(lang, "contact")}
      onClick={askAnalysis}
    >
      {L("Kérem a részletes elemzést, ingyen", "Get the full analysis, free")}
    </Link>
  );

  return (
    <div className="wrap chk">
      <div className="chk-l">
        {hu ? (
          <h2>Mennyire gyors a mostani weboldalad?</h2>
        ) : (
          <h2>How fast is your current website?</h2>
        )}
        <p>
          {L(
            "Írd be a címét, és megmutatom, mennyire gyors, mennyire használható telefonon, és mennyire látja a Google.",
            "Enter its address and I’ll show you how fast it is, how it works on phones, and how well Google sees it.",
          )}
        </p>
        <form ref={form} className="chk-form" onSubmit={onSubmit} noValidate>
          <input
            ref={input}
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder={L("sajatcegem.hu", "mycompany.com")}
            aria-label={L("Weboldal címe", "Website address")}
          />
          <button className="btn btn-volt" type="submit" disabled={!!scan}>
            {L("Ellenőrzés", "Check")}
          </button>
        </form>
        {!rep && (
          <div className="chk-pts">
            <span>{L("Sebesség", "Speed")}</span>
            <span>{L("Használhatóság", "Usability")}</span>
            <span>{L("Google-láthatóság", "Google visibility")}</span>
            <span>{L("Biztonság", "Security")}</span>
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {scan
          ? L("Mérés folyamatban.", "Measuring.")
          : error
            ? error.text
            : rep?.site.lcp != null &&
              compare(rep.own?.lcp ?? OWN_SPEED.lcp, rep.site.lcp, lang)}
      </p>
      <div className="report">
        {scan ? (
          <>
            <div className="rep-top">
              <span
                className="rep-dom"
                style={{ "--c": "var(--volt)" } as CSSProperties}
              >
                <i />
                {scan.dom}
              </span>
              <span className="rep-tag">{L("Elemzés…", "Analysing…")}</span>
            </div>
            <div className="scanbar">
              <i
                style={{ transform: `scaleX(${(scan.step + 1) / steps.length})` }}
              />
            </div>
            <div className="scan">
              {steps.map((t, i) => (
                <div
                  key={t}
                  className={
                    i < scan.step ? "done" : i === scan.step ? "run" : undefined
                  }
                >
                  <i />
                  {t}
                </div>
              ))}
            </div>
          </>
        ) : error ? (
          <>
            <div className="rep-top">
              <span
                className="rep-dom"
                style={{ "--c": "#ff5d5d" } as CSSProperties}
              >
                <i />
                {error.dom}
              </span>
              <span className="rep-tag">
                {L("Sikertelen mérés", "Test failed")}
              </span>
            </div>
            <p className="chk-err">{error.text}</p>
            <div>{analysis}</div>
          </>
        ) : rep ? (
          <Duel lang={lang} {...rep} />
        ) : (
          <div className="duel">
            <Lane lang={lang} name={OWN_SPEED.domain} lcp={OWN_SPEED.lcp} own>
              <span className="note">
                {L(
                  `Sebesség ${OWN_SPEED.perf}, akadálymentesség ${OWN_SPEED.acc}, SEO ${OWN_SPEED.seo} a 100-ból. Mérve: ${OWN_SPEED.date.hu}`,
                  `Speed ${OWN_SPEED.perf}, accessibility ${OWN_SPEED.acc}, SEO ${OWN_SPEED.seo} out of 100. Measured on ${OWN_SPEED.date.en}.`,
                )}
              </span>
            </Lane>
            <p className="duel-sum">
              {L(
                "Írd be a címedet, és a te oldalad betöltése is lefut mellette.",
                "Enter your address and your own site will load next to it.",
              )}
            </p>
          </div>
        )}
      </div>
      {rep && (
        <div className="chk-sum">
          <Summary lang={lang} site={rep.site} own={rep.own} />
          {analysis}
        </div>
      )}
      <p className="chk-note">
        {L(
          "Google PageSpeed mobilmérés, lassú 4G emulációval. Az eredmény egy órán át tárolva. A mérés 10–30 másodperc, a biztonságnál csak a HTTPS-kapcsolatot nézi.",
          "Google PageSpeed mobile test with emulated slow 4G. Results are stored for an hour. A test takes 10–30 seconds, and security only checks for HTTPS.",
        )}
      </p>
    </div>
  );
}
