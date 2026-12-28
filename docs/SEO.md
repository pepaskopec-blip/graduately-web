# SEO & Přidání do vyhledávačů — Graduately

Web **https://graduately.skopec.dev/** je technicky plně připravený pro všechny hlavní klasické i AI vyhledávače (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `assets/images/og-image.png`, Schema.org JSON-LD, WebP optimalizace, IndexNow).

## 1. Automatické odeslání přes IndexNow (Seznam.cz, Bing, DuckDuckGo, Yahoo, Ecosia, Qwant, Yandex, Naver)

Jakmile nasadíš změny na `https://graduately.skopec.dev/`, spusť jediný příkaz:

```bash
./scripts/submit-search-engines.sh
```

Skript ověří, že je klíčový soubor `/4e8b9c2d7a1f6035e9d4b2c8a7105f3e.txt` a `/sitemap.xml` živě dostupný (HTTP 200), a ihned odešle všechny indexovatelné URL do:
- **Seznam.cz** (`search.seznam.cz/indexnow`)
- **Microsoft Bing** (`www.bing.com/indexnow`) — sdílí index s **DuckDuckGo**, **Yahoo**, **Ecosia**, **Qwant** a **ChatGPT Search**
- **IndexNow Global Hub** (`api.indexnow.org/indexnow`)
- **Yandex** (`yandex.com/indexnow`)
- **Naver** (`searchadvisor.naver.com/indexnow`)

## 2. Jednorázové ověření ve vyhledávačích s přihlášením vlastníka (2 minuty)

Některé vyhledávače (hlavně Google) vyžadují jednorázové ověření vlastnictví domény v administraci:

1. **Google Search Console** — https://search.google.com/search-console
   - Přidej službu typu **Doména** (`skopec.dev`) nebo **Předpona URL** (`https://graduately.skopec.dev/`).
   - Protože DNS běží na **Cloudflare**, Google nabídne automatické ověření jedním kliknutím přes Cloudflare DNS.
   - V menu **Soubory Sitemap** odešli: `https://graduately.skopec.dev/sitemap.xml`
   - V horním vyhledávacím poli zkontroluj `https://graduately.skopec.dev/` a klikni na **Požádat o indexování**.

2. **Bing Webmaster Tools** — https://www.bing.com/webmasters
   - Klikni na **Import from Google Search Console** (přidá web i sitemapu za 10 sekund bez ručního ověřování).

3. **Seznam.cz Hledání (SeznamBot)** — https://search.seznam.cz/pridej-stranku
   - IndexNow už Seznam notifikuje automaticky přes skript výše, pro rychlou ruční kontrolu můžeš navíc vložit `https://graduately.skopec.dev/` do formuláře Přidat stránku.

4. **AI vyhledávače (ChatGPT, Perplexity, Claude, Gemini)**
   - `robots.txt` explicitně povoluje `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `ClaudeBot`, `PerplexityBot` i `Google-Extended`.
   - `llms.txt` a `llms-full.txt` na kořeni domény poskytují přesný strukturovaný popis aplikace, všech 25 předmětů, 12 typů škol, 82 knih a bezplatného přístupu.

5. **Apple Spotlight / Siri (`Applebot`)**
   - `robots.txt` povoluje `Applebot`. Až bude aplikace veřejně v Apple App Storu, přidej do `<head>` v `index.html` ještě `<meta name="apple-itunes-app" content="app-id=TVOJE_APP_ID" />` a přímý odkaz na App Store do JSON-LD (`sameAs` / `installUrl`).
