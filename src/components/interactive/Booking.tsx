"use client";

import { useRef, useState } from "react";
import { BOOKING_URL, loadCal, openBooking } from "@/lib/cal";
import type { Lang } from "@/lib/i18n";

/**
 * Free 20-minute call booking through Cal.com (synced with Google Calendar).
 * The booking widget only loads when the visitor clicks, so it costs nothing
 * on page load; without JavaScript the link opens the booking page itself.
 */
export default function Booking({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const [busy, setBusy] = useState(false);
  const warmed = useRef(false);
  const warm = () => {
    if (warmed.current) return;
    warmed.current = true;
    loadCal();
  };
  const open = (e: React.MouseEvent) => {
    e.preventDefault();
    setBusy(true);
    openBooking();
    // the modal appears when embed.js is ready; clear the spinner after a moment
    setTimeout(() => setBusy(false), 1500);
  };
  return (
    <>
      <ul className="book-facts">
        <li>{hu ? "20 perc, ingyenes" : "20 minutes, free"}</li>
        <li>{hu ? "Videóhívás vagy telefon" : "Video call or phone"}</li>
        <li>
          {hu ? "Válaszd ki, mikor jó neked" : "Pick a time that suits you"}
        </li>
      </ul>
      <div>
        <a
          className="btn btn-volt"
          href={BOOKING_URL}
          target="_blank"
          rel="noopener"
          onPointerEnter={warm}
          onFocus={warm}
          onClick={open}
          aria-busy={busy}
        >
          {busy
            ? hu
              ? "Naptár betöltése…"
              : "Loading calendar…"
            : hu
              ? "Időpont kiválasztása"
              : "Choose a time"}
        </a>
      </div>
    </>
  );
}
