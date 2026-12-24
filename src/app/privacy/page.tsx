import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalLayout } from "@/components/LegalLayout";
import {
  buildLegalJsonLd,
  CONTACT_EMAIL,
  LEGAL_LAST_MODIFIED_CS,
  SITE_URL,
} from "@/data/site";

const PAGE_URL = `${SITE_URL}/privacy.html`;
const TITLE = "Zásady ochrany soukromí — Graduately";
const DESCRIPTION =
  "Zásady ochrany osobních údajů pro vzdělávací aplikaci Graduately (iOS, macOS, Android, Windows, Linux).";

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

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildLegalJsonLd({
          path: "/privacy.html",
          name: TITLE,
          breadcrumbName: "Zásady ochrany soukromí",
          description: DESCRIPTION,
        })}
      />
      <LegalLayout active="privacy">
        <span className="legal-kicker">Ochrana soukromí · Privacy Policy</span>
        <h1>Zásady ochrany osobních údajů</h1>
        <p className="legal-updated">
          Poslední aktualizace: {LEGAL_LAST_MODIFIED_CS}
        </p>

        <p>
          Aplikace <strong>Graduately</strong> (pro iOS, macOS, Android, Windows
          a Linux) je vzdělávací aplikace určená k přípravě na maturitu.
          Respektujeme vaše soukromí a zpracováváme pouze minimum údajů
          nezbytných pro chod aplikace.
        </p>

        <h2>1. Jaké údaje zpracováváme</h2>
        <ul>
          <li>
            <strong>Lokální režim (bez přihlášení):</strong> Veškerý postup v
            lekcích, zvolený typ školy a předměty, série, chyby k opakování a
            nastavení zůstávají uložené výhradně lokálně ve vašem zařízení.
          </li>
          <li>
            <strong>Přihlášení přes Apple nebo Google:</strong> Pokud se
            rozhodnete přihlásit kvůli synchronizaci postupu, žebříčku nebo AI
            doučovateli GradAI, obdržíme od poskytovatele (Apple nebo Google)
            pouze základní identifikátor účtu, zobrazované jméno a e-mailovou
            adresu. Hesla nikdy neukládáme.
          </li>
          <li>
            <strong>Studijní postup a žebříček:</strong> Seznam dokončených
            cvičení, přezdívka v žebříčku, XP, série a stav předplatného Premium
            jsou ukládány v databázi Supabase (region EU – Irsko) chráněné
            pravidly Row Level Security (RLS).
          </li>
          <li>
            <strong>GradAI (studijní asistent):</strong> Dotazy odeslané do
            GradAI jsou zpracovány výhradně za účelem vygenerování studijní
            odpovědi a kontroly denního limitu zpráv. Dotazy nejsou prodávány
            třetím stranám ani používány pro reklamu.
          </li>
          <li>
            <strong>Platby a předplatné (Apple App Store a Stripe):</strong> Na
            zařízeních iOS probíhají platby prostřednictvím{" "}
            <strong>Apple App Store</strong> (StoreKit); na ostatních
            platformách (macOS, Windows, Linux, Android) platby zpracovává
            platební brána <strong>Stripe</strong> (Stripe Payments Europe,
            Ltd.). Čísla platebních karet nikdy nevidíme ani neukládáme — v
            databázi Supabase evidujeme pouze stav tarifu, datum jeho platnosti
            a případný identifikátor zákazníka Stripe nebo ověřené oprávnění z
            App Storu pro odemčení Premia napříč zařízeními.
          </li>
        </ul>

        <h2>2. Co s údaji neděláme</h2>
        <ul>
          <li>
            Nezobrazujeme reklamy a neprodáváme žádná uživatelská data třetím
            stranám.
          </li>
          <li>
            Nepoužíváme sledovací reklamní SDK ani cookies třetích stran.
          </li>
          <li>
            Neumožňujeme zakládání neověřených účtů — přihlášení probíhá
            výhradně přes ověřené účty Apple a Google.
          </li>
        </ul>

        <h2>3. Zabezpečení a uchovávání údajů</h2>
        <p>
          Veškerá komunikace mezi aplikací a servery probíhá šifrovaně přes
          HTTPS (TLS). Přihlášení využívá standard OAuth 2.0 s ochranou PKCE.
          Údaje uchováváme pouze po dobu existence vašeho účtu.
        </p>

        <h2>4. Vaše práva a smazání účtu</h2>
        <p>
          Kdykoli můžete požádat o výpis, opravu nebo úplné smazání svého účtu a
          všech synchronizovaných dat zasláním e-mailu na adresu{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Žádost
          vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů.
        </p>

        <hr />

        <span className="legal-kicker">English Summary</span>
        <h2>Privacy Policy Summary</h2>
        <p>
          <strong>Graduately</strong> is an exam-preparation app for iOS, macOS,
          Android, Windows, and Linux. When used offline without an account, all
          progress and school-track preferences stay strictly on your device.
          When you sign in with Apple or Google, we only store your OAuth
          identifier, display name/email, completed lesson IDs,
          streak/leaderboard statistics, and daily GradAI quota in Supabase (EU
          region) protected by Row Level Security. Premium payments are
          processed securely by <strong>Apple (App Store on iOS)</strong> or{" "}
          <strong>Stripe</strong> (other platforms); we never see or store card
          numbers, only your subscription status and entitlement validity to
          unlock Premium across devices. We do not sell data, run ad trackers,
          or store passwords. To request access or full deletion of your account
          and data, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalLayout>
    </>
  );
}
