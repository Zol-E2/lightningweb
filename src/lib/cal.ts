import { CONTACT } from "@/lib/i18n";

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, unknown>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

/** Official Cal.com embed loader (queues calls until embed.js has loaded). */
export function loadCal(): CalFn {
  const w = window;
  if (!w.Cal) {
    const push = (a: { q: unknown[] }, args: unknown) => a.q.push(args);
    const cal = function (...args: unknown[]) {
      const c = w.Cal as CalFn & { q: unknown[] };
      if (!c.loaded) {
        c.ns = {};
        c.q = c.q || [];
        const s = document.createElement("script");
        s.src = "https://app.cal.com/embed/embed.js";
        s.async = true;
        document.head.appendChild(s);
        c.loaded = true;
      }
      push(c, args);
    } as CalFn;
    w.Cal = cal;
    cal("init", { origin: "https://cal.com" });
    cal("ui", {
      theme: "dark",
      cssVarsPerTheme: { dark: { "cal-brand": "#2fd0f5" } },
      layout: "month_view",
    });
  }
  return w.Cal;
}

/** The booking page itself, for when the pop-up cannot open. */
export const BOOKING_URL = `https://cal.com/${CONTACT.booking}`;

/** Opens the booking calendar in a pop-up over the page. */
export function openBooking() {
  loadCal()("modal", {
    calLink: CONTACT.booking,
    config: { layout: "month_view", theme: "dark" },
  });
}
