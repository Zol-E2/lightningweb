import Steps from "@/components/Steps";
import type { Lang } from "@/lib/i18n";

/** Home page: how a project goes, step by step. */
export default function Process({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  return (
    <section className="sec paper">
      <div className="wrap">
        <div className="sec-head">
          {hu ? (
            <h2>Neked csak két dolgod van: elmondani és jóváhagyni.</h2>
          ) : (
            <h2>You only have two things to do: tell me and approve.</h2>
          )}
          {hu ? (
            <p>A többi az én dolgom. Minden lépésnél tudod, hol tartunk.</p>
          ) : (
            <p>
              The rest is my job. At every step you know where we are.
            </p>
          )}
        </div>
        <Steps lang={lang} />
      </div>
    </section>
  );
}
