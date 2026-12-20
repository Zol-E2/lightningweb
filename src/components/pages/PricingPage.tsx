import type { Lang } from "@/lib/i18n";
import Calculator from "@/components/interactive/Calculator";
import PickLink from "@/components/interactive/PickLink";
import { formatFt, PRICE, thousands } from "@/lib/prices";
export default function PricingPage({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <>
      <section className="sub ink">
        <div className="grid-bg" />
        <div className="wrap">
          {hu ? (
            <h1>Mennyibe kerülne a te oldalad?</h1>
          ) : (
            <h1>What would your website cost?</h1>
          )}
          {hu ? (
            <p className="lead">
              Irányárak, hogy tudd, mire számíts. A pontos, fix árat egy
              ingyenes beszélgetés után kapod, és ahhoz tartom magam.
            </p>
          ) : (
            <p className="lead">
              Guide prices so you know what to expect. You get an exact, fixed
              price after a free call, and I stick to it.
            </p>
          )}
        </div>
      </section>
      <section className="sec paper">
        <div className="wrap">
          <div className="sec-head">
            {hu ? (
              <h2>Válaszd ki az indulást.</h2>
            ) : (
              <h2>Choose your start.</h2>
            )}
            {hu ? (
              <p>Egyszeri díjak, a weboldal elkészítéséért.</p>
            ) : (
              <p>One-off prices for building the website.</p>
            )}
          </div>
          <div className="plans four">
            <div className="plan">
              <h3>Start</h3>
              <div className="price">
                {formatFt(PRICE.base.starter[0], lang)} {hu ? <small>-tól</small> : <small>from</small>}
              </div>
              {hu ? (
                <p>Ha most indulsz, vagy egy egyszerű, profi oldal kell.</p>
              ) : (
                <p>
                  If you’re starting out or need a simple, professional site.
                </p>
              )}
              {hu ? (
                <ul className="ticks">
                  <li>1–5 aloldal</li>
                  <li>Telefonra optimalizálva</li>
                  <li>Kapcsolati űrlap</li>
                  <li>Alap SEO és Google Cégprofil</li>
                  <li>Elkészül 3 hét alatt</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>1–5 pages</li>
                  <li>Phone-optimised</li>
                  <li>Contact form</li>
                  <li>Basic SEO &amp; Google Business Profile</li>
                  <li>Ready in 3 weeks</li>
                </ul>
              )}
              <PickLink lang={lang} pick="Start" className="btn btn-line">
                {hu ? <span>Ezt választom</span> : <span>I’ll take this</span>}
              </PickLink>
            </div>
            <div className="plan pop">
              {hu ? (
                <span className="pillb">Legnépszerűbb</span>
              ) : (
                <span className="pillb">Most popular</span>
              )}
              <h3>Business</h3>
              <div className="price">
                {formatFt(PRICE.base.business[0], lang)} {hu ? <small>-tól</small> : <small>from</small>}
              </div>
              {hu ? (
                <p>
                  Teljes céges oldal, ami folyamatosan hozza az érdeklődőket.
                </p>
              ) : (
                <p>A full business site that keeps enquiries coming.</p>
              )}
              {hu ? (
                <ul className="ticks">
                  <li>Max. 10 aloldal</li>
                  <li>Blog és ajánlatkérő űrlap</li>
                  <li>Bővített SEO, Google Analytics</li>
                  <li>Két nyelv opcionálisan</li>
                  <li>Elkészül 4 hét alatt</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Up to 10 pages</li>
                  <li>Blog and quote form</li>
                  <li>Extended SEO, Google Analytics</li>
                  <li>Optional second language</li>
                  <li>Ready in 4 weeks</li>
                </ul>
              )}
              <PickLink lang={lang} pick="Business" className="btn btn-dark">
                {hu ? <span>Ezt választom</span> : <span>I’ll take this</span>}
              </PickLink>
            </div>
            <div className="plan">
              <h3>Webshop</h3>
              <div className="price">
                {formatFt(PRICE.base.shop[0], lang)} {hu ? <small>-tól</small> : <small>from</small>}
              </div>
              {hu ? (
                <p>Ha online szeretnél eladni.</p>
              ) : (
                <p>If you want to sell online.</p>
              )}
              {hu ? (
                <ul className="ticks">
                  <li>Bankkártyás fizetés (Barion)</li>
                  <li>Számlázó és futár bekötése</li>
                  <li>30 termék feltöltése</li>
                  <li>Szállítási módok</li>
                  <li>Elkészül 4–6 hét alatt</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Card payments (Barion)</li>
                  <li>Invoicing &amp; courier set-up</li>
                  <li>30 products uploaded</li>
                  <li>Shipping options</li>
                  <li>Ready in 4–6 weeks</li>
                </ul>
              )}
              <PickLink lang={lang} pick="Webshop" className="btn btn-line">
                {hu ? <span>Ezt választom</span> : <span>I’ll take this</span>}
              </PickLink>
            </div>
            <div className="plan nx">
              <span className="nx-glow" aria-hidden="true" />
              {hu ? (
                <span className="pillb">Prémium</span>
              ) : (
                <span className="pillb">Premium</span>
              )}
              <span className="nx-mark">
                <svg viewBox="0 0 270 660" aria-hidden="true">
                  <use href="#bolt" />
                </svg>
              </span>
              {hu ? <h3>Egyedi oldal</h3> : <h3>Custom site</h3>}
              <span className="nx-tag note">Next.js</span>
              {hu ? (
                <p className="nx-line">
                  Mérhetően villámgyors, egyedi
                  weboldal.
                </p>
              ) : (
                <p className="nx-line">
                  A measurably lightning-fast,
                  one-of-a-kind website.
                </p>
              )}
              {hu ? (
                <p>
                  Ha a sablon már kevés: egyedi design, egyedi funkciók, a
                  leggyorsabb technológiával.
                </p>
              ) : (
                <p>
                  When a template isn’t enough: custom design and features on
                  the fastest tech.
                </p>
              )}
              {hu ? (
                <ul className="ticks">
                  <li>Sebességgarancia: mobil PageSpeed 90+</li>
                  <li>Egyedi funkciók, webalkalmazás</li>
                  <li>Biztonságosabb, mint a WordPress</li>
                  <li>Határidő a szerződés szerint</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Speed guarantee: mobile PageSpeed 90+</li>
                  <li>Custom features, web app</li>
                  <li>More secure than WordPress</li>
                  <li>Deadline set in the contract</li>
                </ul>
              )}
              <PickLink lang={lang} pick="Next.js" className="btn btn-volt">
                {hu ? <span>Kérj ajánlatot</span> : <span>Get a quote</span>}
              </PickLink>
            </div>
          </div>
          <div className="pnote">
            {hu ? (
              <span>
                <b>Végleges árak, áfa nem kerül rájuk.</b> 50% előleg, amely a
                domaint és a tárhelyet is fedezi. A határidők a tartalmak
                beérkezésétől számítanak.
              </span>
            ) : (
              <span>
                <b>Final prices, no VAT added.</b> 50% deposit, which also
                covers the domain and hosting. Deadlines run from when I
                receive your content.
              </span>
            )}
          </div>
        </div>
      </section>
      <section className="sec ink" id="calc-sec">
        <div className="wrap">
          <div className="sec-head">
            {hu ? (
              <h2>
                Számold ki pár kattintással.
              </h2>
            ) : (
              <h2>
                Work it out in a few clicks.
              </h2>
            )}
            {hu ? (
              <p>
                Válaszd ki, mire van szükséged, és azonnal látod az irányárat.
                Az összesítést egy gombnyomással elküldheted nekem.
              </p>
            ) : (
              <p>
                Pick what you need and see a guide price instantly. Send me the
                summary with one click.
              </p>
            )}
          </div>
          <Calculator lang={lang} />
        </div>
      </section>
      <section className="sec ink">
        <div className="wrap">
          <div className="sec-head">
            {hu ? (
              <h2>
                Növekedés havonta.
              </h2>
            ) : (
              <h2>
                Growth, monthly.
              </h2>
            )}
            {hu ? (
              <p>
                Karbantartás, hogy az oldalad mindig biztonságos és gyors
                legyen, és marketing, hogy vevőket is hozzon.
              </p>
            ) : (
              <p>
                Maintenance to keep your site safe and fast, and marketing to
                bring in customers.
              </p>
            )}
          </div>
          <div className="pgroup">
            <div className="pg-head">
              <span className="pg-ic">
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
              </span>
              <div>
                <h3>
                  {hu ? <span>Karbantartás</span> : <span>Maintenance</span>}
                </h3>
                {hu ? (
                  <p>
                    Hogy az oldalad mindig biztonságos, gyors és naprakész
                    legyen. A karbantartási kéréseket 72 órán belül elvégzem.
                  </p>
                ) : (
                  <p>
                    Keeps your site safe, fast and up to date. Maintenance
                    requests are completed within 72 hours.
                  </p>
                )}
              </div>
            </div>
            <div className="plans three">
              <div className="plan">
                {hu ? <h3>Alap</h3> : <h3>Basic</h3>}
                <div className="price">
                  {thousands(PRICE.care.starter, lang)}{" "}
                  {hu ? <small>Ft / hó</small> : <small>HUF / mo</small>}
                </div>
                {hu ? (
                  <ul className="ticks">
                    <li>Tárhely</li>
                    <li>Frissítések</li>
                    <li>Havi mentés</li>
                    <li>Biztonsági figyelés</li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>Hosting</li>
                    <li>Updates</li>
                    <li>Monthly backup</li>
                    <li>Security monitoring</li>
                  </ul>
                )}
              </div>
              <div className="plan hi">
                {hu ? (
                  <span className="pillb">Ajánlott</span>
                ) : (
                  <span className="pillb">Recommended</span>
                )}
                <h3>Pro</h3>
                <div className="price">
                  {thousands(PRICE.care.business, lang)}{" "}
                  {hu ? <small>Ft / hó</small> : <small>HUF / mo</small>}
                </div>
                {hu ? (
                  <ul className="ticks">
                    <li>Az Alap tartalma</li>
                    <li>Heti mentés, tesztelt frissítés</li>
                    <li>Havi 30 perc módosítás</li>
                    <li>Havi jelentés</li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>Everything in Basic</li>
                    <li>Weekly backup, tested updates</li>
                    <li>30 minutes of edits a month</li>
                    <li>Monthly report</li>
                  </ul>
                )}
              </div>
              <div className="plan">
                <h3>Webshop</h3>
                <div className="price">
                  {thousands(PRICE.care.shop, lang)}{" "}
                  {hu ? <small>Ft / hó</small> : <small>HUF / mo</small>}
                </div>
                {hu ? (
                  <ul className="ticks">
                    <li>A Pro tartalma</li>
                    <li>Napi mentés</li>
                    <li>Havi 1 óra módosítás</li>
                    <li>Webshop-figyelés, javítás 72 órán belül</li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>Everything in Pro</li>
                    <li>Daily backup</li>
                    <li>1 hour of edits a month</li>
                    <li>Store monitoring, fixes within 72 hours</li>
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="pg-join" aria-hidden="true">
            <span>+</span>
          </div>
          <div className="pgroup mk">
            <div className="pg-head">
              <span className="pg-ic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19h16" />
                  <path d="M6 15l4-4 3 3 5-6" />
                  <path d="M15 8h3v3" />
                </svg>
              </span>
              <div>
                <h3>Marketing</h3>
                {hu ? (
                  <p>
                    Hogy az oldalad ne csak szép legyen, hanem vevőket is
                    hozzon.
                  </p>
                ) : (
                  <p>
                    So your site doesn’t just look good, it brings in customers.
                  </p>
                )}
              </div>
            </div>
            <div className="plans three">
              <div className="plan">
                <h3>Google / SEO</h3>
                <div className="price">
                  {thousands(PRICE.monthly.seo, lang)}{" "}
                  {hu ? <small>Ft / hó</small> : <small>HUF / mo</small>}{" "}
                  {hu ? <small>-tól</small> : <small>from</small>}
                </div>
                {hu ? (
                  <p>
                    A Google-helyezés javulása általában néhány hónap alatt
                    látszik.
                  </p>
                ) : (
                  <p>
                    Improvements in Google rankings usually show within a few
                    months.
                  </p>
                )}
                {hu ? (
                  <ul className="ticks">
                    <li>Havi 2 cikk</li>
                    <li>Helyezések követése</li>
                    <li>Havi jelentés</li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>2 articles a month</li>
                    <li>Ranking tracking</li>
                    <li>Monthly report</li>
                  </ul>
                )}
              </div>
              <div className="plan">
                <h3>Social media</h3>
                <div className="price">
                  {thousands(PRICE.monthly.social, lang)}{" "}
                  {hu ? <small>Ft / hó</small> : <small>HUF / mo</small>}{" "}
                  {hu ? <small>-tól</small> : <small>from</small>}
                </div>
                {hu ? (
                  <ul className="ticks">
                    <li>Facebook és Instagram</li>
                    <li>Havi 8–12 poszt</li>
                    <li>Grafikákkal</li>
                    <li>Havi jelentés</li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>Facebook and Instagram</li>
                    <li>8–12 posts a month</li>
                    <li>With graphics</li>
                    <li>Monthly report</li>
                  </ul>
                )}
              </div>
              <div className="plan">
                {hu ? <h3>Hirdetéskezelés</h3> : <h3>Ad management</h3>}
                <div className="price">
                  15%{" "}
                  {hu ? (
                    <small>a hirdetési költésből</small>
                  ) : (
                    <small>of ad spend</small>
                  )}
                </div>
                {hu ? (
                  <ul className="ticks">
                    <li>Google és Meta (Facebook, Instagram)</li>
                    <li>Minimum {formatFt(PRICE.monthly.ads)} / hó</li>
                    <li>Egyszeri beállítás {formatFt(PRICE.adSetup)}</li>
                    <li>
                      <span>
                        Kötöttség nélküli első hónap
                        <small>
                          Az első hónap végéig felmondási idő nélkül
                          lemondhatod.
                        </small>
                      </span>
                    </li>
                  </ul>
                ) : (
                  <ul className="ticks">
                    <li>Google and Meta (Facebook, Instagram)</li>
                    <li>Minimum {formatFt(PRICE.monthly.ads, lang)} / mo</li>
                    <li>One-off set-up {formatFt(PRICE.adSetup, lang)}</li>
                    <li>
                      <span>
                        First month with no commitment
                        <small>
                          Cancel any time during the first month, no notice
                          period.
                        </small>
                      </span>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="pnote">
            {hu ? (
              <span>
                <b>Éves előfizetésnél 1 hónap ingyen:</b> 12 hónapot 11 havi
                díjért kapsz, egy összegben előre fizetve. A karbantartásra, a
                Google / SEO-ra és a közösségi médiára vonatkozik. A hirdetésre szánt
                összeget közvetlenül a Google-nek és a Meta-nak fizeted, én csak
                a kezelési díjat számlázom.
              </span>
            ) : (
              <span>
                <b>Pay yearly, get 1 month free:</b> 12 months for the price of
                11, paid upfront. Applies to maintenance, Google / SEO and
                social media. Your ad budget is paid
                directly to Google and Meta; I only bill the management fee.
              </span>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
