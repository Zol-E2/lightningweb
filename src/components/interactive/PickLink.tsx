"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { href, type Lang } from "@/lib/i18n";
import { setDraft } from "@/lib/draft";
import { formatFt, PRICE } from "@/lib/prices";

const FROM: Record<string, number> = {
  Start: PRICE.base.starter[0],
  Business: PRICE.base.business[0],
  Webshop: PRICE.base.shop[0],
};

/** Package button: goes to the contact page with the chosen package pre-filled in the message. */
export default function PickLink({
  lang,
  pick,
  className,
  children,
}: {
  lang: Lang;
  pick: string;
  className: string;
  children: ReactNode;
}) {
  const hu = lang === "hu";
  const msg =
    pick === "Next.js"
      ? hu
        ? "Egyedi (Next.js) weboldal érdekel, kérek ajánlatot."
        : "I’m interested in a custom (Next.js) website, please send a quote."
      : hu
        ? `A ${pick} csomag érdekel (${formatFt(FROM[pick], lang)}-tól).`
        : `I’m interested in the ${pick} package (from ${formatFt(FROM[pick], lang)}).`;
  return (
    <Link
      className={className}
      href={href(lang, "contact")}
      onClick={() => setDraft(msg)}
    >
      {children}
    </Link>
  );
}
