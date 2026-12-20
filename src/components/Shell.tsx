import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT, href, type Lang, type PageKey } from "@/lib/i18n";
import Nav from "@/components/Nav";
import MobileBar from "@/components/interactive/MobileBar";
import PlayOnce from "@/components/interactive/PlayOnce";
import { Bolt } from "@/components/Icon";
import { LOCAL } from "@/lib/local";

/** Page frame: menu, closing call-to-action, footer and the mobile action bar. */
export default function Shell({
  lang,
  page,
  alt,
  children,
}: {
  lang: Lang;
  page: PageKey;
  /** URL of this page in the other language */
  alt: string;
  children: ReactNode;
}) {
  const hu = lang === "hu";
  return (
    <>
      <a className="skip" href="#main">
        {hu ? "Ugrás a tartalomhoz" : "Skip to content"}
      </a>
      <Nav lang={lang} page={page} alt={alt} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <section className="cta ink">
        <div className="wrap">
          {/* a thin outline of the logo's bolt that draws itself once */}
          <svg className="bolt fx" viewBox="0 0 270 660" aria-hidden="true">
            <path
              d="M270 0 170 235h66L0 660l105-330H58z"
              pathLength="1"
            />
          </svg>
          <div>
            {hu ? (
              <h2>
                Legyél te a leggyorsabb a piacodon.
              </h2>
            ) : (
              <h2>
                Be the fastest in your market.
              </h2>
            )}
            <p>
              {hu
                ? "Egy 20 perces ingyenes beszélgetés, és megmutatom, hogyan hozhat több vevőt a weboldalad."
                : "One free 20-minute call and I’ll show you how your website can bring more customers."}
            </p>
          </div>
          <Link className="btn btn-volt" href={href(lang, "contact")}>
            {hu ? "Ingyenes konzultáció" : "Free consultation"}{" "}
            <span className="ar">→</span>
          </Link>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Link
                className="brand"
                href={href(lang, "home")}
                aria-label="LightningWeb"
              >
                <span className="mark">
                  <Bolt />
                </span>
                <span className="wm">
                  Lightning<span>Web</span>
                </span>
              </Link>
            </div>
            <div>
              <h2>{hu ? "Oldalak" : "Pages"}</h2>
              <ul>
                <li>
                  <Link href={href(lang, "services")}>
                    {hu ? "Szolgáltatások" : "Services"}
                  </Link>
                </li>
                <li>
                  <Link href={href(lang, "work")}>
                    {hu ? "Munkáink" : "Work"}
                  </Link>
                </li>
                <li>
                  <Link href={href(lang, "pricing")}>
                    {hu ? "Árak" : "Pricing"}
                  </Link>
                </li>
                <li>
                  <Link href={href(lang, "about")}>
                    {hu ? "Rólunk" : "About"}
                  </Link>
                </li>
                <li>
                  <Link href={href(lang, "blog")}>Blog</Link>
                </li>
                {hu &&
                  LOCAL.map((l) => (
                    <li key={l.slug}>
                      <Link href={`/${l.slug}`}>
                        Weboldal készítés {l.city}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <h2>{hu ? "Kapcsolat" : "Contact"}</h2>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </li>
                <li>
                  <a
                    href={`https://cal.com/${CONTACT.booking}`}
                    target="_blank"
                    rel="noopener"
                  >
                    {hu ? "Időpontfoglalás" : "Book a call"}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Social</h2>
              <ul>
                <li>
                  <a
                    href={CONTACT.social.facebook}
                    target="_blank"
                    rel="noopener"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.social.instagram}
                    target="_blank"
                    rel="noopener"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.social.linkedin}
                    target="_blank"
                    rel="noopener"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="legal note">
            <span>© 2026 LightningWeb</span>
            <span>
              <Link href={href(lang, "privacy")}>
                {hu ? "Adatkezelés és impresszum" : "Privacy & imprint"}
              </Link>
              {" · "}
              <Link href={href(lang, "terms")}>{hu ? "ÁSZF" : "Terms"}</Link>
            </span>
          </div>
        </div>
      </footer>

      <MobileBar lang={lang} hideOnPage={page === "contact"} />
      <PlayOnce />
    </>
  );
}
