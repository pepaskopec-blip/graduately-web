import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalLayout } from "@/components/LegalLayout";
import {
  buildLegalJsonLd,
  CONTACT_EMAIL,
  LEGAL_LAST_MODIFIED_CS,
  SITE_URL,
} from "@/data/site";

const PAGE_URL = `${SITE_URL}/eula.html`;
const TITLE = "Licenční ujednání (EULA) — Graduately";
const DESCRIPTION =
  "Licenční ujednání koncového uživatele (End User License Agreement — EULA) pro aplikaci Graduately.";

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

export default function EulaPage() {
  return (
    <>
      <JsonLd
        data={buildLegalJsonLd({
          path: "/eula.html",
          name: TITLE,
          breadcrumbName: "Licenční ujednání (EULA)",
          description: DESCRIPTION,
        })}
      />
      <LegalLayout active="eula">
        <span className="legal-kicker">
          Licenční ujednání · End User License Agreement (EULA)
        </span>
        <h1>Licenční ujednání koncového uživatele (EULA)</h1>
        <p className="legal-updated">
          Poslední aktualizace: {LEGAL_LAST_MODIFIED_CS} ·{" "}
          <a href="#english">English version below</a>
        </p>

        <p>
          Toto licenční ujednání koncového uživatele („<strong>EULA</strong>“) je
          právní dohodou mezi vámi a poskytovatelem aplikace{" "}
          <strong>Graduately</strong> (kontakt:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>) ohledně
          stažení, instalace a používání softwaru Graduately na platformách iOS,
          macOS, Android, Windows a Linux.
        </p>

        <h2>1. Udělení licence</h2>
        <p>
          Aplikace Graduately se neprodává, ale licencuje. Udělujeme vám
          omezenou, nevýhradní, nepřenosnou a odvolatelnou licenci k instalaci a
          používání aplikace Graduately výhradně pro vaši osobní, nekomerční
          přípravu ke studiu a maturitě na zařízeních, která vlastníte nebo
          ovládáte.
        </p>

        <h2>2. Duševní vlastnictví a omezení</h2>
        <ul>
          <li>
            Veškerá práva k aplikaci Graduately, jejímu zdrojovému kódu,
            designu, 800+ lekcím ve 25 předmětech, interaktivním výukovým
            videím, cvičením a 82 studijním zápiskům k maturitní četbě náleží
            provozovateli Graduately.
          </li>
          <li>
            Nesmíte aplikaci ani její obsah kopírovat za účelem další
            distribuce, prodávat, pronajímat, sublicencovat, dekompilovat ani
            provádět zpětné inženýrství (nad rámec zákonných výjimek stanovených
            právem EU a ČR).
          </li>
          <li>
            Exportované PDF taháky jsou určeny pouze pro vaši vlastní osobní
            studijní potřebu.
          </li>
        </ul>

        <h2>3. Komponenty třetích stran (Open Source)</h2>
        <p>
          Aplikace využívá otevřené knihovny a písma podle jejich příslušných
          licencí:
        </p>
        <ul>
          <li>
            <strong>Phosphor Icons</strong> — licence MIT
          </li>
          <li>
            <strong>Playfair Display &amp; Sora</strong> — SIL Open Font License
            (OFL)
          </li>
          <li>
            <strong>OpenPDF</strong> — LGPL / MPL (generování PDF taháků na
            Androidu a desktopu)
          </li>
        </ul>

        <h2>4. Ustanovení pro zařízení Apple (iOS / macOS)</h2>
        <p>
          Používáte-li aplikaci Graduately na zařízení Apple (iPhone, iPad,
          Mac), berete na vědomí, že tato smlouva je uzavřena výhradně mezi vámi
          a poskytovatelem Graduately, nikoli se společností Apple Inc.
          Společnost Apple nenese žádnou odpovědnost za aplikaci, její obsah,
          údržbu, podporu ani za nároky třetích stran. Společnost Apple a její
          dceřiné společnosti jsou oprávněnými třetími stranami této EULA a mají
          právo ji vůči vám vymáhat.
        </p>

        <h2>5. Záruka a odpovědnost</h2>
        <p>
          Aplikace je poskytována „tak, jak stojí a leží“ („as is“). V
          maximálním rozsahu povoleném právními předpisy neneseme odpovědnost za
          nepřímé nebo následné škody vzniklé používáním aplikace. Tím nejsou
          dotčena kogentní práva spotřebitelů podle právního řádu České
          republiky a Evropské unie.
        </p>

        <hr id="english" />

        <span className="legal-kicker">English Version</span>
        <h2>End User License Agreement (EULA)</h2>
        <p>
          This End User License Agreement (“<strong>EULA</strong>”) is a legal
          agreement between you and <strong>Graduately</strong> (
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>) governing
          your installation and use of the Graduately software on iOS, macOS,
          Android, Windows, and Linux.
        </p>
        <ul>
          <li>
            <strong>License Grant:</strong> Graduately is licensed, not sold.
            You are granted a limited, non-exclusive, non-transferable,
            revocable license to install and use Graduately strictly for
            personal, non-commercial educational purposes on devices you own or
            control.
          </li>
          <li>
            <strong>Ownership &amp; Restrictions:</strong> All copyrights and
            intellectual property rights in the app, code, UI, 800+ lessons
            across 25 subjects, interactive video lessons, quizzes, and 82
            reading notes remain with Graduately. You may not redistribute,
            resell, sublicense, scrape, or reverse engineer the software except
            as permitted by mandatory applicable law. Exported PDF study sheets
            are for personal study use only.
          </li>
          <li>
            <strong>Open-Source Notices:</strong> Graduately incorporates
            Phosphor Icons (MIT), Playfair Display &amp; Sora fonts (SIL OFL),
            and OpenPDF (LGPL/MPL).
          </li>
          <li>
            <strong>Apple Platform Terms:</strong> If you use Graduately on an
            Apple device (iOS or macOS), you acknowledge that this EULA is solely
            between you and Graduately, not Apple Inc. Apple has no obligation
            to provide maintenance, support, or warranty services for the app,
            and Apple and its subsidiaries are third-party beneficiaries of this
            EULA with the right to enforce it against you.
          </li>
          <li>
            <strong>Disclaimer &amp; Liability:</strong> The software is
            provided “as is” without warranties beyond those required by
            mandatory Czech and EU consumer law.
          </li>
        </ul>
      </LegalLayout>
    </>
  );
}
