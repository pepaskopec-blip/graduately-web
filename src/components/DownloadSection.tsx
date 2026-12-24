import {
  APP_VERSION,
  DOWNLOAD_PLATFORMS,
  RELEASES_REPO_URL,
} from "@/data/site";

export function DownloadSection() {
  return (
    <section
      id="stahnout"
      className="section-download"
      aria-labelledby="stahnout-heading"
    >
      <div className="container">
        <div className="download-panel glass-strong">
          <h2 id="stahnout-heading" className="section-title">
            Stáhni Graduately {APP_VERSION}
          </h2>
          <p className="section-lead">
            Stáhni instalátor pro své zařízení, rozbal ZIP a otevři ho — žádný
            Terminál. Při prvním spuštění tě provede krátký interaktivní
            průvodce, aplikace se pak udržuje aktuální sama a přes účet Apple
            nebo Google si přeneseš postup na další zařízení.
          </p>

          <div className="platforms-grid">
            {DOWNLOAD_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                className="platform-link"
              >
                <span>
                  <span className="platform-name">{platform.name}</span>
                  <span className="platform-note">{platform.note}</span>
                </span>
                <span className="platform-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            ))}
          </div>

          <p className="download-footnote">
            Všechny přímé balíčky i anglický/český návod najdeš v repozitáři{" "}
            <a
              href={RELEASES_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Graduately Releases
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
