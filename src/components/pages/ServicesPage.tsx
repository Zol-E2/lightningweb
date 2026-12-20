import PageMeter from "@/components/interactive/PageMeter";
import type { Lang } from "@/lib/i18n";
import {
  AdsArt,
  CareArt,
  SearchArt,
  ShopArt,
  SiteArt,
  SocialArt,
} from "@/components/ServiceArt";

export default function ServicesPage({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <>
      <section className="sub ink">
        <div className="grid-bg" />
        <div className="wrap">
          {hu ? (
            <h1>
              Minden, ami több vevőt hoz.
            </h1>
          ) : (
            <h1>
              Everything that brings more customers.
            </h1>
          )}
          {hu ? (
            <p className="lead">
              Választhatsz egy szolgáltatást, vagy összerakok egy csomagot a
              céged méretéhez és céljaihoz.
            </p>
          ) : (
            <p className="lead">
              Pick one service or let me build a package around your size and
              goals.
            </p>
          )}
        </div>
      </section>
      <section className="sec paper" style={{ paddingTop: "24px" }}>
        <div className="wrap">
          <div className="sd">
            <div>
              {hu ? <h2>Weboldal készítés</h2> : <h2>Websites</h2>}
              {hu ? (
                <p className="for">
                  Egy oldal, amiből első ránézésre kiderül, mit kínálsz, és
                  ahol a látogató könnyen felhívhat vagy ajánlatot kérhet.
                </p>
              ) : (
                <p className="for">
                  A site that shows at a glance what you offer and makes it easy
                  to call or request a quote.
                </p>
              )}
              <PageMeter lang={lang} />
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Egyedi, modern dizájn a cégedre szabva</li>
                  <li>Telefonon és számítógépen is tökéletes</li>
                  <li>A szövegeket is én írom</li>
                  <li>Google beállítás, hogy megtaláljanak</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Custom modern design for your business</li>
                  <li>Perfect on phone and desktop</li>
                  <li>I write the copy too</li>
                  <li>Google setup so you&apos;re found</li>
                </ul>
              )}
            </div>
            <div className="ill">
              <SiteArt />
            </div>
          </div>
          <div className="sd" id="webshop">
            <div>
              <h2>Webshop</h2>
              {hu ? (
                <p className="for">
                  Online bolt, ahol a vevő éjjel-nappal vásárolhat, te pedig
                  csak csomagolsz.
                </p>
              ) : (
                <p className="for">
                  An online store where customers buy day and night; you just
                  pack.
                </p>
              )}
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Bankkártyás fizetés</li>
                  <li>Automatikus számla</li>
                  <li>Futárszolgálat bekötése</li>
                  <li>Termékek feltöltése</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Card payments</li>
                  <li>Automatic invoices</li>
                  <li>Courier integration</li>
                  <li>Product upload</li>
                </ul>
              )}
            </div>
            <div className="ill">
              <ShopArt lang={lang} />
            </div>
          </div>
          <div className="sd" id="seo">
            <div>
              {hu ? (
                <h2>
                  <span className="nw">Google-keresés</span> (SEO)
                </h2>
              ) : (
                <h2>Google search (SEO)</h2>
              )}
              {hu ? (
                <p className="for">
                  Feljebb kerülsz a keresésekben, amikor valaki azt keresi, amit
                  árulsz, a Google Térképen is.
                </p>
              ) : (
                <p className="for">
                  You move up in the results when someone searches for what you
                  sell, on Google Maps too.
                </p>
              )}
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Google Cégprofil beállítása</li>
                  <li>Kulcsszavak, amikre a vevőid keresnek</li>
                  <li>Rendszeres blogcikkek</li>
                  <li>Havi helyezés-riport</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Google Business Profile setup</li>
                  <li>The keywords your customers use</li>
                  <li>Regular blog posts</li>
                  <li>Monthly ranking report</li>
                </ul>
              )}
            </div>
            <div className="ill">
              <SearchArt lang={lang} />
            </div>
          </div>
          <div className="sd">
            <div>
              {hu ? <h2>Hirdetések</h2> : <h2>Ads</h2>}
              {hu ? (
                <p className="for">
                  Google és Facebook hirdetések azoknak, akik most keresnek.
                  Pontosan látod, mennyi hívást és vásárlást hozott.
                </p>
              ) : (
                <p className="for">
                  Google and Facebook ads for people searching now. You see
                  exactly how many calls and sales they brought.
                </p>
              )}
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Kampány beállítása és kezelése</li>
                  <li>Hirdetésszövegek és képek</li>
                  <li>Folyamatos javítás</li>
                  <li>Érthető havi riport</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Campaign setup and management</li>
                  <li>Ad copy and images</li>
                  <li>Ongoing improvement</li>
                  <li>Plain monthly report</li>
                </ul>
              )}
            </div>
            <div className="ill ill-dark">
              <AdsArt lang={lang} />
            </div>
          </div>
          <div className="sd">
            <div>
              {hu ? <h2>Közösségi média</h2> : <h2>Social media</h2>}
              {hu ? (
                <p className="for">
                  Rendszeres, szép posztok a Facebookon és Instagramon, hogy a
                  vevők lássák: élő, megbízható cég vagy.
                </p>
              ) : (
                <p className="for">
                  Regular, beautiful posts on Facebook and Instagram so
                  customers see you&apos;re active and reliable.
                </p>
              )}
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Havi tartalomterv</li>
                  <li>Grafikák és szövegek</li>
                  <li>Kommentek és üzenetek kezelése</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Monthly content plan</li>
                  <li>Graphics and captions</li>
                  <li>Comment and message handling</li>
                </ul>
              )}
            </div>
            <div className="ill ill-dark">
              <SocialArt />
            </div>
          </div>
          <div className="sd">
            <div>
              {hu ? <h2>Karbantartás</h2> : <h2>Maintenance</h2>}
              {hu ? (
                <p className="for">
                  Egy weboldal frissítés nélkül lassul és sebezhető lesz. Én
                  rendszeresen karbantartom, a csomagodnak megfelelően. A
                  karbantartási kéréseket 72 órán belül elvégzem.
                </p>
              ) : (
                <p className="for">
                  Without updates a site slows down and becomes vulnerable. I
                  maintain it regularly, according to your plan. Maintenance
                  requests are completed within 72 hours.
                </p>
              )}
            </div>
            <div>
              {hu ? <h3>Mit kapsz</h3> : <h3>What you get</h3>}
              {hu ? (
                <ul className="ticks">
                  <li>Biztonsági mentés havonta, hetente vagy naponta</li>
                  <li>Frissítések</li>
                  <li>Folyamatos felügyelet</li>
                  <li>Kisebb módosítások havonta</li>
                </ul>
              ) : (
                <ul className="ticks">
                  <li>Monthly, weekly or daily backups</li>
                  <li>Updates</li>
                  <li>Constant monitoring</li>
                  <li>Small monthly edits</li>
                </ul>
              )}
            </div>
            <div className="ill ill-dark">
              <CareArt lang={lang} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
