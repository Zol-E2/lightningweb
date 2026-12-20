import Link from "next/link";
import NextSlot from "@/components/interactive/NextSlot";
import Showcase from "@/components/interactive/Showcase";
import { href, type Lang } from "@/lib/i18n";

/** Home page: the promise, the two buttons and the project showcase. */
export default function Hero({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <section className="hero ink">
      <div className="grid-bg" />
      <div className="wrap">
        <div className="hero-copy">
          <NextSlot lang={lang} />
          {hu ? (
            <h1>
              Weboldal, ami ügyfeleket hoz.
            </h1>
          ) : (
            <h1>
              A website that brings customers.
            </h1>
          )}
          {hu ? (
            <p className="lead">
              Legyen virágboltod, gyártó céged vagy üzleted: elkészítem a
              weboldalad, és elérem, hogy{" "}
              <b>megtaláljanak a Google-ön és a közösségi médiában</b>.
              Gyorsan, precízen, érthetően.
            </p>
          ) : (
            <p className="lead">
              Whether you run a flower shop, a factory or a store: I build
              your website and make sure{" "}
              <b>people find you on Google and social media</b>. Fast,
              precise, in plain language.
            </p>
          )}
          <div className="ctas">
            <Link className="btn btn-volt" href={href(lang, "contact")}>
              {hu ? (
                <span>Ingyenes konzultáció</span>
              ) : (
                <span>Free consultation</span>
              )}
            </Link>
            <Link className="btn btn-line" href={href(lang, "work")}>
              {hu ? (
                <span>Nézd meg a munkáimat</span>
              ) : (
                <span>See my work</span>
              )}
            </Link>
          </div>
          <Link
            className="proof"
            href={href(lang, "work")}
            style={{ textDecoration: "none" }}
          >
            <span>
              <b style={{ fontWeight: "600", color: "#eceef0" }}>
                TaskoGrill, Ruen Farm, Oz’s Chili
              </b>
              <br />
              {hu ? (
                <span>gyártók, termelők és webshopok bíznak bennem</span>
              ) : (
                <span>manufacturers, producers and stores trust me</span>
              )}
            </span>
          </Link>
        </div>
        <Showcase lang={lang} />
      </div>
    </section>
  );
}
