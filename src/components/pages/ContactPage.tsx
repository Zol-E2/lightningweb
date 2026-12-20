import { CONTACT, type Lang } from "@/lib/i18n";
import ContactForm from "@/components/interactive/ContactForm";
import Booking from "@/components/interactive/Booking";
import NextSlot from "@/components/interactive/NextSlot";
export default function ContactPage({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <>
      <section className="sub ink">
        <div className="grid-bg" />
        <div className="wrap">
          {hu ? (
            <h1>
              Indítsuk el a projektedet.
            </h1>
          ) : (
            <h1>
              Let&apos;s start your project.
            </h1>
          )}
          {hu ? (
            <p className="lead">
              72 órán belül válaszolok.
            </p>
          ) : (
            <p className="lead">
              I reply within 72 hours.
            </p>
          )}
        </div>
      </section>
      <section className="sec ink" style={{ paddingTop: "16px" }}>
        <div className="wrap contact-grid">
          <div style={{ display: "grid", gap: "28px", alignContent: "start" }}>
            <div className="booking">
              {hu ? (
                <h2>Foglalj egy 20 perces ingyenes hívást.</h2>
              ) : (
                <h2>Book a free 20-minute call.</h2>
              )}
              <Booking lang={lang} />
              <NextSlot lang={lang} />
            </div>
            <div>
              <div className="ch">
                <span className="note">E-mail</span>
                <strong>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </strong>
              </div>
              <div className="ch">
                <span className="note">
                  {hu ? <span>Telefon</span> : <span>Phone</span>}
                </span>
                <strong>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </strong>
              </div>
              <div className="ch">
                <span className="note">
                  {hu ? <span>Terület</span> : <span>Area</span>}
                </span>
                <strong>
                  {hu ? (
                    <span>Szabolcs és környező megyék, online országosan</span>
                  ) : (
                    <span>
                      Szabolcs and nearby counties, online nationwide
                    </span>
                  )}
                </strong>
              </div>
            </div>
          </div>
          <div>
            <h2 className="next-title">
              {hu ? "Mi történik ezután?" : "What happens next?"}
            </h2>
            {hu ? (
              <ol className="next">
                <li>
                  <h3>72 órán belül válaszolok.</h3>
                  <p>E-mailben vagy telefonon, ahogy neked kényelmes.</p>
                </li>
                <li>
                  <h3>20 perces ingyenes hívás.</h3>
                  <p>Megnézzük, mire van szükséged, és mire nincs.</p>
                </li>
                <li>
                  <h3>Írásos ajánlat 3 napon belül.</h3>
                  <p>Oldaltérkép, fix ár és határidő.</p>
                </li>
              </ol>
            ) : (
              <ol className="next">
                <li>
                  <h3>I reply within 72 hours.</h3>
                  <p>By email or phone, whichever suits you.</p>
                </li>
                <li>
                  <h3>A free 20-minute call.</h3>
                  <p>We look at what you need, and what you don&apos;t.</p>
                </li>
                <li>
                  <h3>A written quote within 3 days.</h3>
                  <p>Site map, fixed price and deadline.</p>
                </li>
              </ol>
            )}
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
