"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";

type Result = {
  /** milliseconds; "reload" when this page view has no reliable value */
  lcp: number | "reload" | "unsupported";
  bytes: number;
  files: number;
  noAlt: number;
  /** the visitor came from another page of the site, whose files count too */
  inSite: boolean;
};

/** Last Largest Contentful Paint of this page load, if the browser recorded one. */
const readLcp = () =>
  new Promise<number | null>((resolve) => {
    const po = new PerformanceObserver((list) => {
      po.disconnect();
      resolve(list.getEntries().at(-1)?.startTime ?? null);
    });
    po.observe({ type: "largest-contentful-paint", buffered: true });
    setTimeout(() => {
      po.disconnect();
      resolve(null);
    }, 1500);
  });

async function measure(): Promise<Result> {
  const [nav] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  const own = (
    performance.getEntriesByType("resource") as PerformanceResourceTiming[]
  ).filter((r) => new URL(r.name).origin === location.origin);
  const inSite = !nav || new URL(nav.name).pathname !== location.pathname;

  const types = PerformanceObserver.supportedEntryTypes ?? [];
  let lcp: Result["lcp"] = "unsupported";
  if (
    types.includes("largest-contentful-paint") &&
    types.includes("visibility-state")
  ) {
    // a page opened in the background paints only when it is first looked at
    const [first] = performance.getEntriesByType("visibility-state");
    const visible = first?.name === "visible" && first.startTime === 0;
    lcp = (!inSite && visible && (await readLcp())) || "reload";
  }
  return {
    lcp,
    // encodedBodySize, because transferSize is 0 for files from the cache
    bytes: own.reduce((a, r) => a + r.encodedBodySize, nav?.encodedBodySize ?? 0),
    files: own.length + 1,
    noAlt: document.querySelectorAll("img:not([alt])").length,
    inSite,
  };
}

/** Measures the open page in the visitor's own browser, only after a click. */
export default function PageMeter({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const L = (h: string, e: string) => (hu ? h : e);
  const [r, setR] = useState<Result | null>(null);
  const num = (n: number, digits = 0) =>
    n.toLocaleString(hu ? "hu-HU" : "en-GB", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  return (
    <div className="meter">
      <button
        className="btn btn-dark"
        type="button"
        onClick={async () => setR(await measure())}
      >
        {L("Mérd meg ezt az oldalt", "Measure this page")}
      </button>
      <div aria-live="polite">
        {r && (
          <>
            <dl>
              <div>
                <dt>{L("Megjelenési idő", "Time to appear")}</dt>
                <dd>
                  {typeof r.lcp === "number" ? (
                    `${num(r.lcp / 1000, 2)} s`
                  ) : r.lcp === "reload" ? (
                    <small>
                      {L(
                        "A pontos méréshez töltsd újra az oldalt.",
                        "Reload the page for an exact result.",
                      )}{" "}
                      <button type="button" onClick={() => location.reload()}>
                        {L("Újratöltés", "Reload")}
                      </button>
                    </small>
                  ) : (
                    <small>
                      {L(
                        "Ez a böngésző nem méri.",
                        "This browser doesn’t measure it.",
                      )}
                    </small>
                  )}
                </dd>
              </div>
              <div>
                <dt>{L("Teljes méret", "Total size")}</dt>
                <dd>{num(r.bytes / 1000)} KB</dd>
              </div>
              <div>
                <dt>{L("Betöltött fájlok", "Files loaded")}</dt>
                <dd>{num(r.files)}</dd>
              </div>
              <div>
                <dt>
                  {L("Képek leírás (alt) nélkül", "Images without alt text")}
                </dt>
                <dd>{num(r.noAlt)}</dd>
              </div>
            </dl>
            <p>
              {r.inSite &&
                L(
                  "A méret és a fájlok száma az előzőleg megnyitott oldalakat is tartalmazza. ",
                  "Size and files include the pages you opened before this one. ",
                )}
              {/* a 12-megapixel phone photo is well over 1 MB */}
              {r.bytes < 1_000_000 &&
                L(
                  "Az egész kisebb, mint egy átlagos telefonos fotó.",
                  "All of it is smaller than an average phone photo.",
                )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
