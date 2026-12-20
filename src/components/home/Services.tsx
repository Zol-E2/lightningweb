import Link from "next/link";
import {
  AdsArt,
  CareArt,
  SearchArt,
  ShopArt,
  SiteArt,
  SocialArt,
} from "@/components/ServiceArt";
import { href, type Lang } from "@/lib/i18n";

/** Home page: the six services as illustrated tiles. */
export default function Services({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <section className="sec paper">
      <div className="wrap">
        <div className="sec-head">
          {hu ? (
            <h2>
              Minden, hogy online is
              megtaláljanak.
            </h2>
          ) : (
            <h2>
              Everything you need to be{" "}
              found online.
            </h2>
          )}
          {hu ? (
            <p>
              Nem kell értened a technikához. Elmondod, mivel foglalkozol, a
              többit én intézem, és mindig érthetően elmondom, mi történik.
            </p>
          ) : (
            <p>
              You don&apos;t need to understand the tech. Tell me what you do;
              I handle the rest and always explain it in plain words.
            </p>
          )}
        </div>
        <div className="bento">
          <Link className="tile b-a" href={href(lang, "services")}>
            <div className="tt">
              {hu ? (
                <h3>Weboldal, ami bemutat és elad</h3>
              ) : (
                <h3>A website that presents and sells</h3>
              )}
              {hu ? (
                <p>
                  Modern, gyors oldal, ami telefonon is tökéletes. A látogató
                  első ránézésre megérti, mit kínálsz, és könnyen fel tud
                  hívni.
                </p>
              ) : (
                <p>
                  A modern, fast site that&apos;s perfect on phones. Visitors
                  see at a glance what you offer and can easily call you.
                </p>
              )}
            </div>
            <div className="ill">
              <SiteArt />
            </div>
          </Link>
          <Link className="tile b-b" href={href(lang, "services")}>
            <div className="tt">
              {hu ? (
                <h3>Webshop, ami éjjel is árul</h3>
              ) : (
                <h3>A store that sells overnight</h3>
              )}
              {hu ? (
                <p>Online fizetés, számla és szállítás automatikusan.</p>
              ) : (
                <p>Online payment, invoicing and shipping on autopilot.</p>
              )}
            </div>
            <div className="ill">
              <ShopArt lang={lang} />
            </div>
          </Link>
          <Link className="tile b-c" href={href(lang, "services")}>
            <div className="tt">
              {hu ? (
                <h3>Megtalálnak a Google-ön</h3>
              ) : (
                <h3>Get found on Google</h3>
              )}
              {hu ? (
                <p>
                  Feljebb kerülsz a helyi keresésekben, amikor valaki a
                  szolgáltatásodat keresi a környéken. Ezt hívják{" "}
                  <span className="nw">SEO-nak.</span>
                </p>
              ) : (
                <p>
                  You move up in local results when someone searches for your
                  service nearby. That&apos;s what SEO means.
                </p>
              )}
            </div>
            <div className="ill">
              <SearchArt lang={lang} />
            </div>
          </Link>
          <Link className="tile b-d dark" href={href(lang, "services")}>
            <div className="tt">
              {hu ? (
                <h3>Hirdetések, amik hívást hoznak</h3>
              ) : (
                <h3>Ads that make the phone ring</h3>
              )}
              {hu ? (
                <p>
                  Google és Facebook hirdetések pont azoknak, akik most
                  keresnek. Minden forintról látod, mit hozott.
                </p>
              ) : (
                <p>
                  Google and Facebook ads for people searching right now. You
                  see what every forint brought in.
                </p>
              )}
            </div>
            <div className="ill">
              <AdsArt lang={lang} />
            </div>
          </Link>
          <Link className="tile b-e dark" href={href(lang, "services")}>
            <div className="tt">
              {hu ? <h3>Közösségi média</h3> : <h3>Social media</h3>}
              {hu ? (
                <p>Rendszeres, szép posztok, amik bizalmat építenek.</p>
              ) : (
                <p>Regular, beautiful posts that build trust.</p>
              )}
            </div>
            <div className="ill">
              <SocialArt />
            </div>
          </Link>
          <Link className="tile b-f dark" href={href(lang, "services")}>
            <div className="tt">
              {hu ? (
                <h3>Vigyázok az oldaladra</h3>
              ) : (
                <h3>I look after your site</h3>
              )}
              {hu ? (
                <p>
                  Rendszeres mentés és frissítés, csomagtól függően havonta,
                  hetente vagy naponta. Neked csak az üzlettel kell
                  foglalkoznod.
                </p>
              ) : (
                <p>
                  Regular backups and updates: monthly, weekly or daily,
                  depending on your plan. You just focus on the business.
                </p>
              )}
            </div>
            <div className="ill">
              <CareArt lang={lang} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
