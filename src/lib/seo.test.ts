import type { Metadata } from "next";
import { expect, test } from "vitest";
import { LANGS, ROUTES, type PageKey } from "./i18n";
import { LOCAL } from "./local";
import { POSTS } from "./posts";
import { REF_KEYS } from "./refs";
import { caseMetadata, pageMetadata, postMetadata } from "./seo";

// every page that Google may list, with the title as it appears in the browser
const full = (m: Metadata) => {
  const t = m.title as string | { absolute: string };
  return {
    title: typeof t === "string" ? `${t} | LightningWeb` : t.absolute,
    description: m.description ?? "",
  };
};
const pages = [
  ...LANGS.flatMap((lang) => [
    ...(Object.keys(ROUTES) as PageKey[])
      .filter((k) => k !== "privacy" && k !== "terms")
      .map((k) => full(pageMetadata(lang, k))),
    ...REF_KEYS.map((k) => full(caseMetadata(lang, k))),
    ...POSTS.map((p) => full(postMetadata(lang, p))),
  ]),
  ...LOCAL,
];

test.each(pages)("fits in Google's results: $title", (p) => {
  expect(p.title.length).toBeLessThanOrEqual(60);
  expect(p.title).not.toMatch(/\. \|/);
  expect(p.description.length).toBeGreaterThanOrEqual(120);
  expect(p.description.length).toBeLessThanOrEqual(160);
});
