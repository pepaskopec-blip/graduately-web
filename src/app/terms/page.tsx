import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalLayout } from "@/components/LegalLayout";
import {
  buildLegalJsonLd,
  CONTACT_EMAIL,
  LEGAL_LAST_MODIFIED_CS,
  SITE_URL,
} from "@/data/site";

const PAGE_URL = `${SITE_URL}/terms.html`;
const TITLE = "Podmínky používání (Terms of Use) — Graduately";
const DESCRIPTION =
  "Podmínky používání (Terms of Use) vzdělávací aplikace a webu Graduately pro iOS, macOS, Android, Windows a Linux.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: {
    canonical: PAGE_URL,
    languages: {
      cs: PAGE_URL,
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Graduately",
    locale: "cs_CZ",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/assets/images/og-image.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/assets/images/og-image.png`],
  },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildLegalJsonLd({
          path: "/terms.html",
          name: TITLE,
          breadcrumbName: "Podmínky používání",
          description: DESCRIPTION,
        })}
      />
      <LegalLayout active="terms">
        <span className="legal-kicker">Podmínky používání · Terms of Use</span>
        <h1>Podmínky používání</h1>
        <p className="legal-updated">
          Poslední aktualizace: {LEGAL_LAST_MODIFIED_CS} ·{" "}
          <a href="#english">English version below</a>
        </p>

        <p>
          Tyto podmínky používání upravují přístup k aplikaci a webu{" "}
          <strong>Graduately</strong> (pro iOS, macOS, Android, Windows a Linux)
          provozovaným pod značkou Graduately (kontakt:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>). Používáním
          aplikace nebo přihlášením k účtu s těmito podmínkami souhlasíte.
          Součástí používání aplikace jsou také{" "}
          <a href="/privacy.html">Zásady ochrany soukromí</a> a{" "}
          <a href="/eula.html">Licenční ujednání (EULA)</a>.
        </p>

        <h2>1. Účet a přihlášení</h2>
        <ul>
          <li>
            Aplikaci lze používat lokálně bez účtu, nebo se přihlásit přes
            ověřený účet <strong>Apple</strong> či <strong>Google</strong>.
          </li>
          <li>
            Účet slouží k obnovení oprávnění Graduately Premium na dalších
            zařízeních, k účasti v žebříčku, k využívání GradAI a (v tarifu
            Premium) k synchronizaci studijního postupu.
          </li>
          <li>
            Jste odpovědní za zabezpečení svého účtu Apple nebo Google. Účet je
            určen výhradně pro osobní použití jedním studentem a nesmí být
            sdílen ani pronajímán.
          </li>
        </ul>

        <h2>2. Free verze a Graduately Premium</h2>
        <ul>
          <li>
            <strong>Free verze (0 Kč):</strong> zpřístupňuje ukázkové lekce z 1.
            ročníku všech 25 předmětů, vybraná interaktivní výuková videa,
            přednastavení 12 typů středních škol, vybrané maturitní knihy, denní
            sérii (streak), žebříček a přihlášení účtu.
          </li>
          <li>
            <strong>Graduately Premium:</strong> odemyká všech 800+ lekcí napříč
            25 předměty a 4 ročníky, všechna interaktivní výuková videa s
            hlasem, 82 maturitních knih, GradAI tutora (s denním limitem zpráv
            pro férové užívání), Maturitu nanečisto, chytré opakování chyb,
            export taháků do PDF, neomezený C# lab a cloudovou synchronizaci.
          </li>
          <li>
            <strong>Tarify a předplatné:</strong> Měsíční (59 Kč / měsíc), Roční
            (349 Kč / rok, s možností 7denní zkušební doby 1× na účet) a
            jednorázový Maturitní pass (590 Kč).
          </li>
          <li>
            Předplatné zakoupené prostřednictvím{" "}
            <strong>Apple App Store</strong> (na iOS) nebo platební brány{" "}
            <strong>Stripe</strong> (na ostatních platformách) se automaticky
            obnovuje na konci zúčtovacího období, pokud jej nezrušíte alespoň 24
            hodin před koncem aktuálního období v nastavení předplatného svého
            Apple účtu (v Nastavení iOS) nebo ve Stripe Customer Portalu v
            nastavení aplikace. Zrušením zastavíte budoucí platby, přičemž
            přístup zůstává aktivní do konce zaplaceného období.
          </li>
          <li>
            Aktivní oprávnění Premium se na jiném zařízení obnoví automaticky po
            přihlášení ke stejnému účtu Apple nebo Google.
          </li>
        </ul>

        <h2>3. Studijní obsah a AI asistent GradAI</h2>
        <ul>
          <li>
            Výklady, cvičení, kvízy, zápisky z maturitní četby i odpovědi
            asistenta <strong>GradAI</strong> slouží jako podpůrný studijní
            materiál.
          </li>
          <li>
            Přestože obsah průběžně kontrolujeme a vylepšujeme, nemůžeme zaručit
            absolutní bezchybnost každé odpovědi ani konkrétní výsledek u
            maturitní zkoušky. Kritické údaje a aktuální zkušební požadavky
            (např. CERMAT či školní seznamy četby) si vždy ověřte podle
            oficiálních podkladů vaší školy.
          </li>
        </ul>

        <h2>4. Pravidla férového používání</h2>
        <p>Při používání aplikace a serverových služeb je zakázáno:</p>
        <ul>
          <li>
            automatizovaně stahovat (scrapovat), kopírovat nebo hromadně
            extrahovat lekce, testy, zápisky či odpovědi GradAI,
          </li>
          <li>
            obcházet denní kvóty GradAI, manipulovat se skóre v žebříčku nebo
            zneužívat API rozhraní,
          </li>
          <li>používat urážlivé či nevhodné přezdívky v žebříčku.</li>
        </ul>
        <p>
          Při závažném porušení těchto pravidel si vyhrazujeme právo omezit nebo
          zablokovat přístup k online funkcím či smazat účet.
        </p>

        <h2>5. Ukončení, změny a rozhodné právo</h2>
        <p>
          Službu můžeme průběžně aktualizovat, rozšiřovat nebo upravovat ceny
          pro nová období (s předchozím oznámením). Svůj účet můžete kdykoli
          zrušit zasláním žádosti na{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Tyto podmínky
          se řídí právním řádem České republiky; povinná práva spotřebitelů
          podle práva ČR a EU tím nejsou dotčena.
        </p>

        <hr id="english" />

        <span className="legal-kicker">English Version</span>
        <h2>Terms of Use</h2>
        <p>
          These Terms of Use govern your use of the <strong>Graduately</strong>{" "}
          application (iOS, macOS, Android, Windows, and Linux) and website
          operated by Graduately (contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>). By using the
          app or signing in, you agree to these Terms, our{" "}
          <a href="/privacy.html">Privacy Policy</a>, and our{" "}
          <a href="/eula.html">End User License Agreement (EULA)</a>.
        </p>
        <ul>
          <li>
            <strong>Accounts:</strong> You may study offline without an account
            or sign in via verified <strong>Apple</strong> or{" "}
            <strong>Google</strong> accounts for single-user personal use.
            Account sharing or resale is prohibited.
          </li>
          <li>
            <strong>Free &amp; Premium Plans:</strong> The Free tier includes
            sample Year-1 lessons across all 25 subjects, sample interactive
            video lessons, 12 school-type presets, sample books, daily streak,
            leaderboard, and sign-in. Graduately Premium (Monthly 59 CZK, Yearly
            349 CZK with a 7-day trial once per account, or one-time Graduation
            Pass 590 CZK) unlocks all 800+ lessons across 25 subjects and 4
            years, all interactive video lessons with voiceover, 82 books,
            GradAI tutor (fair-use daily limit), mock exams, mistake review, PDF
            sheets, unlimited C# lab, and cloud sync.
          </li>
          <li>
            <strong>Auto-Renewal &amp; Cancellation:</strong> Subscriptions
            purchased via the <strong>Apple App Store</strong> (on iOS) or{" "}
            <strong>Stripe</strong> (on other platforms) renew automatically
            unless cancelled at least 24 hours before the end of the current
            period in your Apple Account settings (iOS Settings) or through the
            Stripe Customer Portal (accessible from app Settings). Active
            entitlements restore automatically when signing in with the same
            Apple or Google account on another device.
          </li>
          <li>
            <strong>Educational &amp; AI Disclaimer:</strong> Lessons, quizzes,
            reading notes, and <strong>GradAI</strong> responses are study aids
            only. We do not guarantee exam outcomes or error-free AI outputs;
            always verify official exam requirements with your school or CERMAT.
          </li>
          <li>
            <strong>Fair Use:</strong> Scraping content, circumventing quotas,
            cheating on leaderboards, abusing APIs, or using offensive
            leaderboard nicknames is prohibited and may result in suspension or
            termination.
          </li>
          <li>
            <strong>Governing Law:</strong> Governed by the laws of the Czech
            Republic, without limiting mandatory EU/Czech consumer protection
            rights.
          </li>
        </ul>
      </LegalLayout>
    </>
  );
}
