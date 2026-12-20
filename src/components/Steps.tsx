import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";

const ICONS: ReactNode[] = [
  <path
    key="talk"
    d="M7 5h4l2 5-2.5 1.5a11 11 0 0 0 5 5L17 14l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 5 7a2 2 0 0 1 2-2z"
  />,
  <path
    key="plan"
    d="M7 4h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 10h8M9 14h8M9 18h5"
  />,
  <path key="build" d="m9 8-5 5 5 5M17 8l5 5-5 5M15 5l-4 16" />,
  <path key="launch" d="M14 3 6 15h6l-1 8 9-12h-6z" />,
];

const STEPS: Record<Lang, [string, string][]> = {
  hu: [
    ["Beszélgetés", "20 perc telefonon. Elmondod, mit csinál a céged, én kérdezek."],
    ["Terv és ajánlat", "Oldaltérkép és fix ár írásban. Addig nem fizetsz semmit."],
    ["Építés", "Munka közben megmutatom, hol tartunk, és bármikor szólhatsz."],
    ["Átadás és utána", "Élesítés, Google-beállítás, betanítás. Utána is engem hívsz."],
  ],
  en: [
    ["A conversation", "20 minutes by phone. You tell me what your business does, I ask questions."],
    ["Plan and quote", "A site map and a fixed price in writing. You pay nothing until then."],
    ["Building", "I show you the progress along the way, and you can speak up any time."],
    ["Handover and after", "Launch, Google setup, a walkthrough. Afterwards you still call me."],
  ],
};

/** The four steps of a project (home page). */
export default function Steps({ lang }: { lang: Lang }) {
  return (
    <ol className="steps fx">
      {STEPS[lang].map(([title, text], i) => (
        <li key={title}>
          <span className="ic">
            <svg
              viewBox="0 0 26 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[i]}
            </svg>
          </span>
          <span className="note mute">
            {lang === "hu" ? `${i + 1}. lépés` : `Step ${i + 1}`}
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
