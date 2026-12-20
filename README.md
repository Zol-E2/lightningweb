# LightningWeb – weboldal

A lightningweb.hu forráskódja: Next.js 16 (App Router, TypeScript), Cloudflare Workers-en futtatva az OpenNext adapterrel.

## Indítás a saját gépeden

```bash
npm install
npm run dev          # fejlesztői szerver: http://localhost:3000
npm run preview      # Cloudflare-környezetben futtatja a kész buildet (wrangler)
```

A helyi titkos kulcsokat a `.dev.vars` fájlba írd (minta: `.dev.vars.example`). Ez a fájl nem kerül fel a GitHubra.

Ellenőrzés minden módosítás után:

```bash
npx tsc --noEmit
npx eslint src
npm test             # Vitest: kapcsolati űrlap, sebességmérés, oldalcímek és leírások hossza
```

## Felépítés

| Hol | Mi van ott |
| --- | --- |
| `src/app/(hu)/…` | Magyar oldalak (`/`, `/szolgaltatasok`, `/munkaink`, `/arak`, `/rolunk`, `/blog`, `/kapcsolat`, `/adatkezeles`, ÁSZF, városi oldalak) |
| `src/app/(en)/en/…` | Angol oldalak (`/en`, `/en/services`, …) |
| `src/app/api/contact` | Az ajánlatkérő űrlap: Turnstile-ellenőrzés után e-mailt küld a Resenden keresztül, és visszaigazolja az érdeklődőnek |
| `src/app/api/pagespeed` | A sebességpárbaj: a Google PageSpeed mérését futtatja, az eredményt egy óráig megjegyzi |
| `src/app/api/availability` | A legközelebbi szabad időpont a Cal.com naptárból |
| `src/components/pages/` | Az oldalak tartalma. A magyar és az angol szöveg egymás mellett van: `{hu ? "magyar" : "English"}` |
| `src/components/home/` | A főoldal szekciói |
| `src/components/interactive/` | Az interaktív részek (projektváltó, kalkulátor, sebességpárbaj, űrlap, foglalás, szűrők…) |
| `src/components/ServiceArt.tsx`, `Wireframe.tsx` | A szolgáltatások rajzai és a kalkulátor drótváza |
| `src/lib/refs.ts` | A referenciák (TaskoGrill, Ruen Farm, Oz’s Chili, eNvolve) adatai, szövegei és a mért eredmények |
| `src/lib/prices.ts` | Az összes ár; a blogcikkek, a városi oldalak és a kereső leírásai is innen veszik |
| `src/lib/legal.ts` | Cégadatok (`COMPANY`), adatkezelési tájékoztató, ÁSZF. Módosításkor a `LEGAL_UPDATED` dátumot is írd át |
| `src/lib/speed.ts` | A saját oldal mért sebessége (`OWN_SPEED`). Új mérés után a számot és a dátumot együtt frissítsd |
| `src/lib/local.ts`, `posts.ts` | Városi oldalak és blogcikkek |
| `src/lib/i18n.ts` | Az útvonalak mindkét nyelven, és az elérhetőségek |
| `src/lib/seo.ts` | Oldalcímek (legfeljebb 60 karakter) és leírások (120–160 karakter) a Google-nek |
| `src/styles/` | A stílusok részenként külön fájlban, a `src/app/globals.css` fogja össze őket. A színek és a betűk változói: `tokens.css` |
| `public/img/` | Képernyőképek és a portré (két méretben) |
| `public/_headers` | A képek és más statikus fájlok fejlécei. A képek 30 napig a böngészőben maradnak, ezért a lecserélt kép új nevet kapjon |

## Védelem és mérés

- **Turnstile:** a robotellenőrzés az űrlapon. A nyilvános kulcs a `src/lib/turnstile.ts` fájlban van, az engedélyezett címek a `wrangler.jsonc` `TURNSTILE_HOSTNAMES` változójában.
- **Kéréskorlát:** IP-címenként percenként 3 elküldött üzenet és 3 új sebességmérés (`wrangler.jsonc` → `ratelimits`).
- **Biztonsági fejlécek és CSP:** a `next.config.ts` fájlban. Új külső szolgáltatást (script, iframe, kép) előbb ott kell felvenni, különben a böngésző letiltja.
- **Cloudflare Web Analytics:** látogatottság süti nélkül. A mérőkódot a Cloudflare teszi be, a kódban nincs nyoma.
- **Időpontfoglalás:** a Cal.com felugró ablaka (`src/lib/cal.ts`), csak kattintásra töltődik be.

## Élesítés a Cloudflare-en

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **GitHub** → válaszd ki ezt a repót.
   - Projekt neve: `lightningweb` (egyeznie kell a `wrangler.jsonc` nevével)
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
   - Ezután minden `main` ágra feltöltött módosítás automatikusan élesedik.
2. A Worker **Settings → Variables and Secrets** oldalán add meg titkosként (Secret):
   - `RESEND_API_KEY`: a resend.com fiókból (ezzel küld e-mailt az űrlap)
   - `PAGESPEED_API_KEY`: Google Cloud Console → PageSpeed Insights API kulcs (kulcs nélkül a Google gyakran elutasítja a mérést)
   - `TURNSTILE_SECRET_KEY`: Cloudflare dashboard → Turnstile → a widget titkos kulcsa (nélküle az űrlap nem küld levelet). A hozzá tartozó nyilvános site key a `src/lib/turnstile.ts` fájlba kerül.
   - A `CONTACT_TO` és `CONTACT_FROM` a `wrangler.jsonc` fájlban van, ott módosítható.
3. Resend: a `lightningweb.hu` domaint igazold a Resendben (DNS-rekordok a Cloudflare DNS-be), hogy az `urlap@lightningweb.hu` címről küldhessen.
4. Domain: a lightningweb.hu névszervereit állítsd át a Cloudflare által megadottakra, majd a Worker **Settings → Domains & Routes** oldalán add hozzá a `lightningweb.hu` és `www.lightningweb.hu` címet.
