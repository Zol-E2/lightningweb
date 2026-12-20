import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT, href, type Lang, type PageKey } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";
import Nav from "@/components/Nav";
import MobileBar from "@/components/interactive/MobileBar";
import NextSlot from "@/components/interactive/NextSlot";
import PlayOnce from "@/components/interactive/PlayOnce";
import { Bolt } from "@/components/Icon";
import { COMPANY } from "@/lib/legal";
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

        {/* the contact page has its own booking card */}
        {page !== "contact" && (
          <section className="closing ink">
            <div className="wrap">
              <div className="panel">
                {/* the logo's bolt in the corner, as a faint background; its outline draws itself once */}
                <svg className="bolt fx" viewBox="0 0 270 660" aria-hidden="true">
                  <path
                    d="M270 0 170 235h66L0 660l105-330H58z"
                    pathLength="1"
                  />
                </svg>
                {hu ? (
                  <h2>Beszéljünk a weboldaladról.</h2>
                ) : (
                  <h2>Let’s talk about your website.</h2>
                )}
                <p>
                  {hu
                    ? "Foglalj egy 20 perces ingyenes hívást, és megmondom, mit tenne jobbá az oldalad."
                    : "Book a free 20-minute call and I’ll tell you what would make your site better."}
                </p>
                <div className="acts">
                  <Link className="btn btn-volt" href={href(lang, "contact")}>
                    {hu ? "Ingyenes konzultáció" : "Free consultation"}
                  </Link>
                  <a className="btn btn-line" href={CONTACT.phoneHref}>
                    {CONTACT.phone}
                  </a>
                </div>
                <NextSlot lang={lang} />
              </div>
            </div>
          </section>
        )}
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div className="foot-about">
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
              <p>
                {hu
                  ? "Weboldal, webshop és online marketing kisvállalkozásoknak, Szabolcsban, Hajdú-Biharban és online országosan."
                  : "Websites, online shops and marketing for small businesses in eastern Hungary and nationwide."}
              </p>
              <address>
                {COMPANY.name}
                <br />
                {hu ? "Székhely: " : "Registered office: "}
                {COMPANY.seat}
                {!hu && ", Hungary"}
                <br />
                {hu ? "Adószám: " : "Tax number: "}
                {COMPANY.tax}
              </address>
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
              <h2>{hu ? "Közösségi média" : "Social"}</h2>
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
                {hu ? "Adatkezelés" : "Privacy"}
              </Link>
              <Link href={href(lang, "terms")}>{hu ? "ÁSZF" : "Terms"}</Link>
            </span>
            <LangSwitch lang={lang} alt={alt} />
          </div>
        </div>
      </footer>

      <MobileBar lang={lang} hideOnPage={page === "contact"} />
      <PlayOnce />
    </>
  );
}
