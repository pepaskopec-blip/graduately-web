# Graduately Web

**English** · [Česky](#česky)

Promotional website and legal pages for **Graduately** (v1.8) — built with **Next.js (App Router + TypeScript)** and configured for **static export** (`output: "export"` → `out/`).

- **Live site:** [graduately.skopec.dev](https://graduately.skopec.dev)
- **Installers & Releases:** [Graduately-releases](https://github.com/pepaskopec-blip/Graduately-releases)
- **Legal pages:** [Privacy Policy](https://graduately.skopec.dev/privacy.html) · [Terms of Use](https://graduately.skopec.dev/terms.html) · [EULA](https://graduately.skopec.dev/eula.html)

## Development & Build

```bash
npm install
npm run dev        # Local dev server (http://localhost:3000)
npm run typecheck  # TypeScript check
npm run build      # Static export to ./out/
```

The production build generates pure static HTML/CSS/JS in `out/`, preserving exact `.html` routes (`index.html`, `privacy.html`, `terms.html`, `eula.html`, `billing-return.html`) required by the native Graduately apps and Stripe return URLs, along with all SEO/crawler files from `public/`.

## Structure

- `src/app/layout.tsx` — root layout with self-hosted Google Fonts (`Fraunces` + `Sora` via `next/font/google`), icons, manifest, and webmaster verification meta tags
- `src/app/page.tsx` — landing page showcasing Graduately 1.8 (25 subjects, 800+ lessons, interactive video lessons & listening with ElevenLabs voiceover, unified Profile tab, 12 school-type presets, 82 reading-list books, GradAI tutor, daily streak, leaderboard, App Store & Stripe pricing, FAQ, downloads, and JSON-LD)
- `src/app/privacy/page.tsx` — bilingual Privacy Policy (exports to `out/privacy.html`)
- `src/app/terms/page.tsx` — bilingual Terms of Use (exports to `out/terms.html`)
- `src/app/eula/page.tsx` — bilingual End User License Agreement (exports to `out/eula.html`)
- `src/app/billing-return/page.tsx` — bilingual Stripe Checkout & Customer Portal deep-link return page (exports to `out/billing-return.html`)
- `src/data/site.ts` — single source of truth for version, highlights, subjects, school presets, features, pricing, FAQ, downloads, and Schema.org JSON-LD
- `src/components/` — modular React components (`HeroSection`, `HighlightsSection`, `SubjectsSection`, `FeaturesSection`, `PricingSection`, `FaqSection`, `DownloadSection`, `LegalLayout`, `BillingReturnCard`, etc.)
- `src/styles/` — scoped CSS (`globals.css`, `legal.css`, `billing-return.css`)
- `public/` — static assets (`assets/screenshots/`, `assets/icons/`, `assets/images/og-image.png`, `assets/site.webmanifest`) and root SEO/AI files (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `BingSiteAuth.xml`, `4e8b9c2d7a1f6035e9d4b2c8a7105f3e.txt`)
- `docs/SEO.md` & `scripts/submit-search-engines.sh` — SEO guide and IndexNow multi-search-engine submission script

---

## Česky

[Back to English](#graduately-web)

Propagační web a právní stránky pro aplikaci **Graduately** (v1.8) — postavené v **Next.js (App Router + TypeScript)** se **statickým exportem** (`output: "export"` → `out/`).

- **Živá verze:** [graduately.skopec.dev](https://graduately.skopec.dev)
- **Instalátory a aktualizace:** [Graduately-releases](https://github.com/pepaskopec-blip/Graduately-releases)
- **Právní dokumenty:** [Ochrana soukromí](https://graduately.skopec.dev/privacy.html) · [Podmínky používání](https://graduately.skopec.dev/terms.html) · [EULA](https://graduately.skopec.dev/eula.html)

### Vývoj a nasazení

```bash
npm install
npm run dev        # Lokální vývojový server (http://localhost:3000)
npm run typecheck  # Kontrola TypeScriptu
npm run build      # Statický export do složky ./out/
```

Produkční build vygeneruje čistě statický web ve složce `out/` při zachování přesných `.html` adres (`index.html`, `privacy.html`, `terms.html`, `eula.html`, `billing-return.html`), na které odkazují nativní aplikace Graduately a návrat ze Stripe. Stačí nasadit obsah složky `out/` (Nginx, Caddy, Cloudflare Pages apod.).

### Struktura

- `src/app/layout.tsx` — kořenový layout s lokálně zabalenými fonty (`Fraunces` + `Sora` přes `next/font/google`), ikonami, manifestem a ověřením pro vyhledávače
- `src/app/page.tsx` — úvodní stránka Graduately 1.8 (25 předmětů, 800+ lekcí, výuková videa a poslech s hlasem ElevenLabs, záložka Profil, 12 profilů škol, 82 knih četby, GradAI tutor, denní série, žebříček, ceník, FAQ, stahování a JSON-LD)
- `src/app/privacy/page.tsx` — dvojjazyčné Zásady ochrany osobních údajů (`out/privacy.html`)
- `src/app/terms/page.tsx` — dvojjazyčné Podmínky používání (`out/terms.html`)
- `src/app/eula/page.tsx` — dvojjazyčné Licenční ujednání (`out/eula.html`)
- `src/app/billing-return/page.tsx` — dvojjazyčná návratová stránka po platbě ve Stripe (`out/billing-return.html`)
- `src/data/site.ts` — centralizovaná data pro verzi, novinky, předměty, profily škol, funkce, ceník, FAQ, stahování a Schema.org JSON-LD
- `src/components/` — modulární React komponenty
- `src/styles/` — oddělené CSS styly (`globals.css`, `legal.css`, `billing-return.css`)
- `public/` — statické assety (`assets/`) a kořenové SEO/AI soubory (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `BingSiteAuth.xml`, `4e8b9c2d7a1f6035e9d4b2c8a7105f3e.txt`)
- `docs/SEO.md` a `scripts/submit-search-engines.sh` — SEO dokumentace a skript pro hromadné odesílání přes IndexNow

---

© 2026 Graduately. All rights reserved. / Všechna práva vyhrazena.
