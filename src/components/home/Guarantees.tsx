import type { Lang } from "@/lib/i18n";

// The client quote stays hidden until a real testimonial replaces the
// placeholder text below (no made-up reviews on the live site).
const SHOW_TESTIMONIAL = false;

/** Home page: what the client can count on. */
export default function Guarantees({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <section className="sec paper">
      <div className="wrap">
        <div className="sec-head">
          {hu ? (
            <h2>
              Nyugodtan rám bízhatod.
            </h2>
          ) : (
            <h2>
              You can rely on me.
            </h2>
          )}
        </div>
        <div className="guar">
          <div className="g">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16M4 12h10M4 17h7" />
              <path d="M17 15l2 2 3-4" />
            </svg>
            {hu ? <b>Fix ár</b> : <b>Fixed price</b>}
            {hu ? (
              <span>
                Amit az ajánlatban leírtam, annyit fizetsz. Plusz kérésre
                előre jóváhagyott ajánlatot adok.
              </span>
            ) : (
              <span>
                You pay what the quote says. Any extras get a separate quote
                you approve first.
              </span>
            )}
          </div>
          <div className="g">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {hu ? <b>Fix határidő</b> : <b>Fixed deadline</b>}
            {hu ? (
              <span>
                Start 3 hét, Business 4 hét, Webshop 4–6 hét, a tartalmak
                beérkezésétől.
              </span>
            ) : (
              <span>
                Start 3 weeks, Business 4, Webshop 4–6, from when I get your
                content.
              </span>
            )}
          </div>
          <div className="g">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="10" width="14" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 018 0v3" />
            </svg>
            {hu ? <b>Az oldal a tiéd</b> : <b>You own the site</b>}
            {hu ? (
              <span>
                Teljes admin hozzáférés, a domain a te nevedre kerül. Semmit
                nem tartok vissza.
              </span>
            ) : (
              <span>
                Full admin access, the domain is in your name. I never hold
                anything back.
              </span>
            )}
          </div>
          <div className="g">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
            </svg>
            {hu ? (
              <b>6 hónap ingyenes hibajavítás</b>
            ) : (
              <b>6 months of free fixes</b>
            )}
            {hu ? (
              <span>
                Ha átadás után valami nem úgy működik, ahogy megbeszéltük,
                ingyen javítom.
              </span>
            ) : (
              <span>
                If something doesn’t work as agreed after launch, I fix it
                free.
              </span>
            )}
          </div>
          <div className="g">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            {hu ? <b>Kockázatmentes start</b> : <b>Risk-free start</b>}
            {hu ? (
              <span>
                Ha az első design két javítási kör után sem tetszik,
                visszaadom az előleget (a domain és a tárhely díja
                kivételével).
              </span>
            ) : (
              <span>
                If you don’t like the first design after two rounds of
                changes, I refund the deposit (minus domain and hosting).
              </span>
            )}
          </div>
        </div>
        {SHOW_TESTIMONIAL && (
          <div
            className="quote"
            style={{ marginTop: "clamp(64px,8vw,110px)" }}
          >
            {hu ? (
              <blockquote>
                Ide kerül egy valódi ügyfélvélemény, ami konkrétan elmondja,
                mi változott az új weboldal után.”
              </blockquote>
            ) : (
              <blockquote>
                A real client testimonial goes here, saying exactly what
                changed after the new website.”
              </blockquote>
            )}
            <div className="person">
              <i />
              <div>
                {hu ? <b>Ügyfél neve</b> : <b>Client name</b>}
                {hu ? (
                  <span>Cégnév, város</span>
                ) : (
                  <span>Company, city</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
