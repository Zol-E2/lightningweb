import BusinessJsonLd from "@/components/home/BusinessJsonLd";
import ClientLogos from "@/components/home/ClientLogos";
import Guarantees from "@/components/home/Guarantees";
import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import Questions from "@/components/home/Questions";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Checker from "@/components/interactive/Checker";
import type { Lang } from "@/lib/i18n";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <BusinessJsonLd lang={lang} />
      <Hero lang={lang} />
      <ClientLogos lang={lang} />
      <Services lang={lang} />
      <Work lang={lang} />
      <section className="sec ink" id="checker">
        <Checker lang={lang} />
      </section>
      <Process lang={lang} />
      <Guarantees lang={lang} />
      <Questions lang={lang} />
    </>
  );
}
