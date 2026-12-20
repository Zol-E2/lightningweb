import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CONTACT, href, type Lang } from "@/lib/i18n";
import { formatFt, PRICE } from "@/lib/prices";

/** Home page: frequent questions, then a longer introduction. */
export default function Questions({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const services = href(lang, "services");
  return (
    <section className="sec ink">
      <div className="wrap faq-sec">
        <div>
          <h2>{hu ? "Gyakori kérdések" : "Frequently asked questions"}</h2>
          <p>
            {hu ? "Ha valami kimaradt: " : "If something is missing: "}
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </p>
        </div>
        <div className="faq">
          <details open>
            <summary>
              {hu ? (
                <span>Mennyibe kerül egy weboldal?</span>
              ) : (
                <span>How much does a website cost?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Egy bemutatkozó oldal {formatFt(PRICE.base.starter[0])}-tól, egy
                céges oldal {formatFt(PRICE.base.business[0])}-tól, egy webshop{" "}
                {formatFt(PRICE.base.shop[0])}-tól indul. Az árak véglegesek,
                áfa nem kerül rájuk. A pontos, fix árat egy ingyenes
                beszélgetés után mondom meg, rejtett költségek nélkül.
              </p>
            ) : (
              <p>
                A starter site begins at {formatFt(PRICE.base.starter[0], lang)}, a
                business site at {formatFt(PRICE.base.business[0], lang)} and an
                online store at {formatFt(PRICE.base.shop[0], lang)}. Prices are
                final, with no VAT added. I give an exact, fixed price after
                a free call, with no hidden costs.
              </p>
            )}
          </details>
          <details>
            <summary>
              {hu ? (
                <span>Nekem kell megírnom a szövegeket?</span>
              ) : (
                <span>Do I have to write the text?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Nem. Elég, ha elmondod, mivel foglalkozol. A szövegeket én
                írom meg úgy, hogy a vevőid és a Google is értse.
              </p>
            ) : (
              <p>
                No. Just tell me what you do. I write the copy so both
                customers and Google understand it.
              </p>
            )}
          </details>
          <details>
            <summary>
              {hu ? (
                <span>Tudom majd én is módosítani az oldalt?</span>
              ) : (
                <span>Can I edit the site myself?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Igen. Kapsz egy egyszerű felületet, ahol a szövegeket,
                képeket, árakat magad is átírhatod. Ha nem szeretnéd,
                megcsinálom helyetted. A karbantartási kéréseket 72 órán
                belül elvégzem.
              </p>
            ) : (
              <p>
                Yes. You get a simple panel to change text, images and prices.
                If you&apos;d rather not, I&apos;ll do it for you. Maintenance
                requests are completed within 72 hours.
              </p>
            )}
          </details>
          <details>
            <summary>
              {hu ? (
                <span>Mi az a SEO, egyszerűen?</span>
              ) : (
                <span>What is SEO, simply?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Az a munka, amitől a Google előrébb sorolja az oldaladat,
                amikor valaki rákeres arra, amit árulsz. Minél előrébb vagy,
                annál több vevő talál meg.
              </p>
            ) : (
              <p>
                It&apos;s the work that makes Google rank your site higher
                when someone searches for what you sell. The higher you are,
                the more customers find you.
              </p>
            )}
          </details>
          <details>
            <summary>
              {hu ? (
                <span>Mennyi idő alatt készül el?</span>
              ) : (
                <span>How long does it take?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Start 3 hét, Business 4 hét, Webshop 4–6 hét, a tartalmak
                beérkezésétől.
              </p>
            ) : (
              <p>
                Starter 3 weeks, Business 4 weeks, online store 4–6 weeks, from
                when I get your content.
              </p>
            )}
          </details>
          <details>
            <summary>
              {hu ? (
                <span>Van hűségidő a havi szolgáltatásoknál?</span>
              ) : (
                <span>Is there a lock-in for monthly services?</span>
              )}
            </summary>
            {hu ? (
              <p>
                Nincs hűségidő. A havi szolgáltatásokat 30 napos felmondással,
                a hónap végére mondhatod le. Ha éves előfizetést választasz, 1
                hónap ingyen jár, és év közben is lemondhatod.
              </p>
            ) : (
              <p>
                No lock-in. Monthly services can be cancelled with 30
                days&apos; notice, effective at the end of the month. If you pay
                yearly, you get 1 month free, and you can still cancel during
                the year.
              </p>
            )}
          </details>
        </div>
      </div>
      <div className="wrap">
        <div className="about-text">
          <div className="about-lead">
            {hu ? (
              <h2>Weboldal készítés, webshop és online marketing egy helyen.</h2>
            ) : (
              <h2>Web design, online stores and marketing in one place.</h2>
            )}
            {hu ? (
              <p>
                A LightningWeb helyi vállalkozásoknak, kisvállalkozásoknak és{" "}
                <Link href={`${services}#webshop`}>webshopoknak</Link> készít weboldalt.
                Legyen szó gyártó cégről, kereskedésről, virágboltról,
                étteremről vagy szolgáltatóról, olyan oldalt építek, ami
                érthetően bemutatja, mit kínálsz, és amiből érdeklődő, hívás
                vagy vásárlás lesz.
              </p>
            ) : (
              <p>
                LightningWeb builds websites for local businesses, small
                companies and{" "}
                <Link href={`${services}#webshop`}>online stores</Link>. Whether you
                run a manufacturing company, a shop, a florist, a restaurant or
                a service, I build a site that clearly explains what you offer
                and turns visitors into enquiries, calls and sales.
              </p>
            )}
          </div>
          <details className="more">
            <summary>
              <span className="closed">{hu ? "Bővebben" : "Read more"}</span>
              <span className="opened">{hu ? "Kevesebb" : "Show less"}</span>
            </summary>
            {hu ? (
              <div className="topics">
                <div className="topic">
                  <Icon id="i-bolt" />
                  <div>
                    <h3>Gyors és biztonságos weboldalak</h3>
                    <p>
                      Az egyedi weboldalakat modern technológiával (Next.js) építem,
                      ezért gyorsabbak és biztonságosabbak a hagyományos
                      megoldásoknál. Ha egyszerűbb, könnyen szerkeszthető oldalra van
                      szükséged, WordPress alapon is dolgozom.
                    </p>
                  </div>
                </div>
                <div className="topic">
                  <Icon id="i-search" />
                  <div>
                    <h3>Hogy meg is találjanak</h3>
                    <p>
                      A jó weboldal csak az első lépés.{" "}
                      <Link href={`${services}#seo`}>Keresőoptimalizálással (SEO)</Link>,{" "}
                      <Link href={`${services}#seo`}>Google Cégprofillal</Link>, Google és
                      Facebook hirdetésekkel, valamint közösségi média kezeléssel
                      segítek, hogy a környékeden keresők könnyebben rád találjanak.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="topics">
                <div className="topic">
                  <Icon id="i-bolt" />
                  <div>
                    <h3>Fast, secure websites</h3>
                    <p>
                      I build custom sites with modern technology (Next.js), so
                      they&apos;re faster and more secure than traditional setups. If
                      you need a simpler, easy-to-edit site, I also work with
                      WordPress.
                    </p>
                  </div>
                </div>
                <div className="topic">
                  <Icon id="i-search" />
                  <div>
                    <h3>So people actually find you</h3>
                    <p>
                      A good website is just the first step. With{" "}
                      <Link href={`${services}#seo`}>SEO</Link>,{" "}
                      <Link href={`${services}#seo`}>Google Business Profile</Link>, Google and
                      Facebook ads and social media management, I help local searchers
                      find you more easily.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </details>
        </div>
      </div>
    </section>
  );
}
