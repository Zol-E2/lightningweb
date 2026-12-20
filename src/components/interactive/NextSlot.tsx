"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { CONTACT, type Lang } from "@/lib/i18n";

const ZONE = "Europe/Budapest";
const DAY = 86_400_000;

/** "holnap, 12:00", "hétfő, 12:00"; from a week on the date: "dec. 30., 12:00". */
function when(iso: string, lang: Lang) {
  const d = new Date(iso);
  const locale = lang === "hu" ? "hu-HU" : "en-GB";
  const key = (x: Date) => x.toLocaleDateString("en-CA", { timeZone: ZONE });
  const days = Math.round(
    (Date.parse(key(d)) - Date.parse(key(new Date()))) / DAY,
  );
  const time = d.toLocaleTimeString(locale, {
    timeZone: ZONE,
    hour: "2-digit",
    minute: "2-digit",
  });
  if (days === 0) return `${lang === "hu" ? "ma" : "today"}, ${time}`;
  if (days === 1) return `${lang === "hu" ? "holnap" : "tomorrow"}, ${time}`;
  const date = d.toLocaleDateString(locale, {
    timeZone: ZONE,
    ...(days > 6 ? { month: "short", day: "numeric" } : { weekday: "long" }),
  });
  return `${date}, ${time}`;
}

/**
 * The next free slot from the booking calendar; a click opens the booking.
 * Its place is reserved, and stays empty if there is no slot to show.
 */
export default function NextSlot({ lang }: { lang: Lang }) {
  const [next, setNext] = useState<string | null>(null);
  useEffect(() => {
    const stop = new AbortController();
    fetch("/api/availability", { signal: stop.signal })
      .then((r) => r.json())
      .then((d: { next?: string | null }) => {
        if (d.next && Date.parse(d.next) > Date.now()) setNext(d.next);
      })
      .catch(() => {});
    return () => stop.abort();
  }, []);

  const open = async (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const { openBooking } = await import("@/lib/cal");
    openBooking();
  };

  return (
    <div className="slot">
      {next && (
        <a
          href={`https://cal.com/${CONTACT.booking}`}
          target="_blank"
          rel="noopener"
          onClick={open}
        >
          {lang === "hu" ? "Legközelebbi szabad időpont: " : "Next free slot: "}
          {when(next, lang)}
        </a>
      )}
    </div>
  );
}
