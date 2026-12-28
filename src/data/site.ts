export const SITE_URL = "https://graduately.skopec.dev";
export const APP_VERSION = "1.8";
export const LAST_MODIFIED = "2026-12-28";
export const LEGAL_LAST_MODIFIED = "2026-12-28";
export const LEGAL_LAST_MODIFIED_CS = "28. prosince 2026";
export const CONTACT_EMAIL = "pepa.skopec@gmail.com";
export const RELEASES_REPO_URL =
  "https://github.com/pepaskopec-blip/Graduately-releases";

export interface StatItem {
  num: string;
  label: string;
}

export interface HighlightItem {
  kicker: string;
  title: string;
  text: string;
}

export interface SubjectPill {
  code: string;
  name: string;
}

export interface SubjectGroup {
  name: string;
  detail: string;
  pills: SubjectPill[];
}

export interface FeatureShowcase {
  title: string;
  text: string;
  reverse?: boolean;
  image: {
    webp: string;
    png: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface DownloadPlatform {
  name: string;
  note: string;
  href: string;
}

export const HERO_STATS: StatItem[] = [
  { num: "25", label: "předmětů" },
  { num: "800+", label: "lekcí & kvízů" },
  { num: "82", label: "maturitních knih" },
  { num: "5", label: "platforem" },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    kicker: "Přehlednější navigace",
    title: "Nová záložka Profil",
    text: "Účet i celé Nastavení najdeš na jednom místě v záložce Profil na iOS, macOS, Androidu, Windows i Linuxu — včetně rychlejšího vyhledávání na iOS.",
  },
  {
    kicker: "Videa & poslech",
    title: "Studiový hlas ElevenLabs",
    text: "Interaktivní výuková videa ke všem lekcím i maturitním knihám a poslechová cvičení znějí s předgenerovaným studiovým dabingem ElevenLabs mnohem přirozeněji.",
  },
  {
    kicker: "Vše zdarma",
    title: "Vyber si, čím začneš",
    text: "Můžeš rovnou otevřít kteroukoli lekci, projít si všech 82 knih nebo si vyzkoušet maturitu nanečisto. Nepotřebuješ kartu ani účet.",
  },
  {
    kicker: "Tým & čitelnost",
    title: "Tvůrci OpenSide & menší displeje",
    text: "V Nastavení přibyla sekce tvůrců Graduately a OpenSide s kontakty a přepínače jazyka i vzhledu se na kompaktních iPhonech přehledně zalamují.",
  },
];

export const SUBJECT_GROUPS: SubjectGroup[] = [
  {
    name: "Jazyky a literatura",
    detail:
      "82 knih maturitní četby (zápisky, kvíz i řazení děje), mluvnice, německé učebnice i poslech a psaní od A1 k maturitě.",
    pills: [
      { code: "ČJ", name: "Český jazyk a literatura" },
      { code: "NJ", name: "Deutsch" },
      { code: "AJ", name: "Angličtina" },
    ],
  },
  {
    name: "IT, sítě a programování",
    detail:
      "Adresace, VLAN, směrování a firewall, stavba PC a serverů, živý C# editor přímo vedle výkladu, Windows, Office i databáze.",
    pills: [
      { code: "PS", name: "Správa počítačových sítí" },
      { code: "HW", name: "Technické vybavení" },
      { code: "PRG", name: "Programování" },
      { code: "PV", name: "Programové vybavení" },
    ],
  },
  {
    name: "Matematika, příroda a zdraví",
    detail:
      "Příklady a rýsování na mřížku, středoškolská fyzika, chemie s biologií, anatomie, ošetřovatelství i základy farmakologie.",
    pills: [
      { code: "MAT", name: "Matematika" },
      { code: "FYZ", name: "Fyzika" },
      { code: "ZPV", name: "Základy přírodních věd" },
      { code: "ZDR", name: "Zdravotnictví a somatologie" },
    ],
  },
  {
    name: "Technika, elektro a stavba",
    detail:
      "Elektrické obvody a PLC, materiály, CNC a hydraulika, pozemní stavby, BIM i 2D a 3D výkresy v AutoCADu.",
    pills: [
      { code: "ELK", name: "Elektrotechnika" },
      { code: "STR", name: "Strojírenství" },
      { code: "STV", name: "Stavebnictví" },
      { code: "TG", name: "Technická grafika" },
    ],
  },
  {
    name: "Společnost, ekonomika a právo",
    detail:
      "Od pravěku po rok 1989, kartografie a ČR, filozofie, mikro i makroekonomie, podvojné účetnictví, ústava i trestní právo.",
    pills: [
      { code: "DĚJ", name: "Dějepis" },
      { code: "ZEM", name: "Zeměpis" },
      { code: "ON", name: "Občanská nauka" },
      { code: "EKO", name: "Ekonomika" },
      { code: "ÚČT", name: "Účetnictví" },
      { code: "PRÁ", name: "Právo" },
    ],
  },
  {
    name: "Umění, pedagogika a gastro",
    detail:
      "Photoshop, Premiere Pro, Illustrator a After Effects, dějiny umění a designu, psychologie, inkluze, výživa, HACCP i hotely.",
    pills: [
      { code: "PG", name: "Prezentační grafika" },
      { code: "DĚU", name: "Dějiny umění" },
      { code: "PED", name: "Pedagogika a psychologie" },
      { code: "GAS", name: "Gastronomie a hotelnictví" },
    ],
  },
];

export const SCHOOL_PRESETS: string[] = [
  "Gymnázium",
  "IT škola",
  "Strojírenství / Technická",
  "Elektrotechnická",
  "Stavební",
  "Umělecká a designová",
  "Ekonomická / Obchodní",
  "Zdravotnická / Přírodovědná",
  "Pedagogická a sociální",
  "Gastronomie a hotelnictví",
  "Veřejná správa a právo",
  "Všechny předměty",
];

export const FEATURE_SHOWCASES: FeatureShowcase[] = [
  {
    title: "GradAI tutor přímo u látky i četby",
    text: "Nerozumíš zadání, potřebuješ shrnout knihu k maturitě nebo si procvičit konkrétní téma z kteréhokoli z 25 předmětů? GradAI odpovídá česky i anglicky přímo v aplikaci a vede tě krok za krokem.",
    image: {
      webp: "/assets/screenshots/gradai-app.webp",
      png: "/assets/screenshots/gradai-app.png",
      alt: "GradAI tutor vysvětlující hlavní myšlenku a motivy Proměny od Franze Kafky v Graduately",
      width: 2000,
      height: 1400,
    },
  },
  {
    title: "Maturita nanečisto, opakování chyb i PDF taháky",
    text: "Spusť si časovaný test se známkou 1–5 z předmětů svého oboru nebo vlastního mixu. Všechny chyby se automaticky ukládají do Opakování chyb, u každé otázky máš offline chytré vysvětlení z látky a z každé lekce i knihy si vyexportuješ přehledný tahák do PDF.",
    reverse: true,
    image: {
      webp: "/assets/screenshots/exam-app.webp",
      png: "/assets/screenshots/exam-app.png",
      alt: "Maturita nanečisto — výběr předmětů k mixování a délky zkoušky v Graduately",
      width: 2000,
      height: 1400,
    },
  },
  {
    title: "Denní série, XP a žebříček studentů",
    text: "Za každé dokončené cvičení získáváš XP a udržuješ svou denní sérii se Streak Freeze. V žebříčku se můžeš porovnávat s ostatními podle bodů XP, délky série i počtu splněných cvičení.",
    image: {
      webp: "/assets/screenshots/leaderboard-app.webp",
      png: "/assets/screenshots/leaderboard-app.png",
      alt: "Žebříček studentů podle XP, série a splněných cvičení v Graduately",
      width: 2000,
      height: 1400,
    },
  },
  {
    title: "82 knih maturitní četby a 25 předmětů",
    text: "Každá z 82 maturitních knih má přehledné zápisky, kvíz i řazení děje. Všech 25 předmětů má vlastní barvu a jasně rozdělené ročníky — včetně německých učebnic Neue Freunde, Aus aller Welt a Bei uns zu Hause.",
    reverse: true,
    image: {
      webp: "/assets/screenshots/books-app.webp",
      png: "/assets/screenshots/books-app.png",
      alt: "Přehled 82 knih maturitní četby v aplikaci Graduately",
      width: 2000,
      height: 1400,
    },
  },
  {
    title: "Cvičení, poslech i živý kód",
    text: "Výklad, poslech, čtení, psaní, doplňování, kvízy a vokabeltraining. V programování se navíc píše a spouští C# přímo vedle výkladu a u geometrie lze rýsovat na mřížku.",
    image: {
      webp: "/assets/screenshots/german-app.webp",
      png: "/assets/screenshots/german-app.png",
      alt: "Německá učební cesta Neue Freunde v Graduately",
      width: 2000,
      height: 1611,
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Pro jaké střední školy a obory je aplikace Graduately určená?",
    answer:
      "Graduately pokrývá státní i profilovou maturitu podle RVP a obsahuje 12 přednastavených profilů středních škol — gymnázium, IT škola, strojírenství, elektrotechnika, stavebnictví, umění a design, ekonomika a obchodní akademie, zdravotnictví, pedagogika, gastronomie i veřejná správa a právo. Kdykoli si navíc můžeš poskládat vlastní výběr z 25 předmětů.",
    defaultOpen: true,
  },
  {
    question: "Co obsahují rozbory 82 knih k ústní maturitě z českého jazyka?",
    answer:
      "U každé z 82 maturitních knih najdeš přehledné studijní zápisky, kontext autora a díla, kvíz, procvičování řazení děje, interaktivní výukové video s hlasem, možnost doptat se AI tutora GradAI i export přehledného taháku do PDF.",
  },
  {
    question: "Je příprava na maturitu v Graduately zdarma?",
    answer:
      "Ano. Všechny lekce, videa, knihy, testy i export do PDF jsou zdarma. Pro synchronizaci a GradAI se přihlas přes Apple nebo Google. GradAI ti odpoví až na 25 zpráv denně.",
  },
  {
    question: "Funguje aplikace i offline bez připojení k internetu?",
    answer:
      "Ano. Výklady, cvičení, kvízy, zápisky k maturitní četbě, Maturita nanečisto i chytré vysvětlení chyb fungují offline bez internetu. Připojení potřebuješ pouze pro AI tutora GradAI, online žebříček a cloudovou synchronizaci postupu.",
  },
  {
    question: "Na jakých zařízeních si mohu Graduately nainstalovat?",
    answer:
      "Graduately si stáhneš pro Android (APK), Windows (x64) a Linux (AppImage). Verzi pro macOS připravujeme pro Apple Silicon. Verzi pro iPhone budeme distribuovat výhradně přes App Store. Po přihlášení přes Apple nebo Google se tvůj postup automaticky synchronizuje na všech zařízeních.",
  },
  {
    question:
      "Pomůže mi Graduately se státní maturitou (CERMAT) i školní ústní zkouškou?",
    answer:
      "Ano. Aplikace kombinuje přípravu na společnou státní část (český jazyk, literatura, matematika, angličtina, němčina) s odbornými profilovými předměty od programování v C# a počítačových sítí až po ekonomiku, účetnictví, právo, elektrotechniku, strojírenství nebo somatologii.",
  },
];

const builds = "https://raw.githubusercontent.com/pepaskopec-blip/Graduately-releases/builds";

export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    name: "macOS",
    note: "26+ · Apple Silicon · .dmg",
    href: `${builds}/graduately-macos-arm64.dmg`,
  },
  {
    name: "Windows",
    note: "x64 · .exe",
    href: `${builds}/graduately-windows-x64.exe`,
  },
  {
    name: "Linux",
    note: "x86_64 · .AppImage",
    href: `${builds}/graduately-linux-x86_64.AppImage`,
  },
  {
    name: "Android",
    note: "8+ · .apk",
    href: `${builds}/graduately-android.apk`,
  },
];

export function buildHomeJsonLd() {
  const allSubjects = SUBJECT_GROUPS.flatMap((group) =>
    group.pills.map((pill) =>
      pill.code === "NJ" ? "Deutsch (Němčina)" : pill.name
    )
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Graduately",
        url: `${SITE_URL}/`,
        email: CONTACT_EMAIL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/icons/icon-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: [RELEASES_REPO_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Graduately",
        description:
          "Kompletní aplikace k přípravě na maturitu pro české střední školy.",
        inLanguage: "cs-CZ",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "Graduately — Aplikace na přípravu k maturitě, četba a testy",
        description:
          "Aplikace na přípravu k maturitě: 25 předmětů RVP, 800+ lekcí, výuková videa, 82 knih četby, testy nanečisto a AI tutor. Pro iOS, Android, Mac, Windows i Linux.",
        inLanguage: "cs-CZ",
        dateModified: LAST_MODIFIED,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#app`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/images/og-image.png`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "Graduately",
        alternateName: "Graduately — příprava na maturitu",
        description:
          "Vzdělávací aplikace k přípravě na státní i profilovou maturitu. Obsahuje 25 předmětů podle RVP, 800+ lekcí, interaktivní výuková videa s hlasem, 12 typů středních škol, 82 knih maturitní četby, AI tutora GradAI, testy Maturita nanečisto, PDF taháky a živý C# editor.",
        url: `${SITE_URL}/`,
        downloadUrl: `${SITE_URL}/#stahnout`,
        applicationCategory: "EducationalApplication",
        applicationSubCategory: "Příprava na maturitu",
        operatingSystem: "iOS, Android, macOS, Windows, Linux",
        softwareVersion: APP_VERSION,
        inLanguage: ["cs", "en"],
        isAccessibleForFree: true,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        image: `${SITE_URL}/assets/images/og-image.png`,
        screenshot: [
          `${SITE_URL}/assets/screenshots/welcome-app.png`,
          `${SITE_URL}/assets/screenshots/gradai-app.png`,
          `${SITE_URL}/assets/screenshots/exam-app.png`,
          `${SITE_URL}/assets/screenshots/leaderboard-app.png`,
          `${SITE_URL}/assets/screenshots/books-app.png`,
          `${SITE_URL}/assets/screenshots/german-app.png`,
        ],
        featureList: [
          "25 čtyřletých předmětů podle RVP a 800+ lekcí s kvízy",
          "Interaktivní výuková videa se studiovým hlasem ElevenLabs a titulky ke všem lekcím i knihám",
          "12 přednastavených profilů středních škol + vlastní rozvrh",
          "82 rozborů knih maturitní četby se zápisky, kvízem a řazením děje",
          "GradAI tutor v češtině i angličtině přímo u látky",
          "Maturita nanečisto se známkou 1–5, opakování chyb a export PDF taháků",
          "Živý C# editor kódu a rýsování na mřížku",
          "Denní série (streak), body XP, žebříček studentů, záložka Profil a cloudová synchronizace",
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "CZK",
          price: "0",
          url: `${SITE_URL}/#stahnout`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#predmety-list`,
        name: "25 maturitních předmětů v aplikaci Graduately",
        numberOfItems: allSubjects.length,
        itemListElement: allSubjects.map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq-schema`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildLegalJsonLd(params: {
  path: string;
  name: string;
  breadcrumbName: string;
  description: string;
}) {
  const url = `${SITE_URL}${params.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        url,
        name: params.name,
        description: params.description,
        inLanguage: ["cs", "en"],
        dateModified: LEGAL_LAST_MODIFIED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Graduately",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: params.breadcrumbName,
            item: url,
          },
        ],
      },
    ],
  };
}
