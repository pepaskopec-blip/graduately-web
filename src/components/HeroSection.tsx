import { APP_VERSION, HERO_STATS } from "@/data/site";
import { Navbar } from "./Navbar";

export function HeroSection() {
  return (
    <header className="hero-header">
      <Navbar />

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-badge rise">
            <span className="hero-badge__dot" aria-hidden="true" />
            <span>
              Verze {APP_VERSION} · Nový Profil, studiový hlas videí &amp; 25
              předmětů
            </span>
          </div>
          <h1 className="hero-title rise rise-delay-1">Graduately</h1>
          <p className="hero-subtitle rise rise-delay-2">Maturita? To dáme.</p>
          <p className="hero-text rise rise-delay-3">
            Kompletní příprava k maturitě v jedné aplikaci — 25 předmětů podle
            RVP, 800+ lekcí, interaktivní výuková videa s hlasem, 12
            přednastavených typů středních škol, 82 knih četby, interaktivní
            průvodce, GradAI tutor, Maturita nanečisto, denní streak se
            žebříčkem i cloudová synchronizace mezi všemi tvými zařízeními.
          </p>
          <div className="hero-cta rise rise-delay-4">
            <a href="#stahnout" className="btn-primary">
              Stáhnout zdarma
            </a>
            <a href="#predmety" className="btn-ghost">
              Přehled předmětů
            </a>
          </div>
          <div className="hero-stats rise rise-delay-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="stat-pill">
                <span className="stat-pill__num">{stat.num}</span>
                <span className="stat-pill__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-shot glass rise rise-delay-2">
          <picture>
            <source
              type="image/webp"
              srcSet="/assets/screenshots/welcome-app-1000.webp 1000w, /assets/screenshots/welcome-app.webp 2000w"
              sizes="(min-width: 1024px) 52vw, 94vw"
            />
            <img
              src="/assets/screenshots/welcome-app.png"
              alt="Úvodní obrazovka aplikace Graduately se studijními nástroji a barevnými kartami 25 maturitních předmětů"
              width={2000}
              height={1408}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </header>
  );
}
