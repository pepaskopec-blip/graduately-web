"use client";

import { useEffect, useState } from "react";
import {
  APP_VERSION,
  DOWNLOAD_PLATFORMS,
  RELEASES_REPO_URL,
} from "@/data/site";

export function DownloadSection() {
  const [available, setAvailable] = useState(() =>
    DOWNLOAD_PLATFORMS.filter(({ href }) => !/\.(dmg|exe)$/.test(href)).map(
      ({ href }) => href
    )
  );

  // The static site can ship before the first signed DMG and Windows installer.
  useEffect(() => {
    const controller = new AbortController();
    for (const { href } of DOWNLOAD_PLATFORMS) {
      if (!/\.(dmg|exe)$/.test(href)) continue;
      fetch(href, { method: "HEAD", signal: controller.signal })
        .then(({ status }) => {
          if (status === 200) setAvailable((prev) => [...prev, href]);
        })
        .catch(() => {}); // Leave unverified packages disabled.
    }
    return () => controller.abort();
  }, []);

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
            Vyber svůj systém a stáhni aplikaci. Při prvním spuštění tě
            nastavením provede krátký průvodce.
          </p>

          <div className="platforms-grid">
            {DOWNLOAD_PLATFORMS.map(({ name, note, href }) => {
              const ready = available.includes(href);
              return (
                <a
                  key={name}
                  href={ready ? href : undefined}
                  aria-disabled={!ready || undefined}
                  className="platform-link"
                >
                  <span>
                    <span className="platform-name">{name}</span>
                    <span className="platform-note">{note}</span>
                    {!ready && <span className="platform-note">Připravujeme</span>}
                  </span>
                  {ready && <span className="platform-arrow" aria-hidden="true">↓</span>}
                </a>
              );
            })}
          </div>

          <p className="download-footnote">
            Na Linuxu povol souboru AppImage spuštění ve vlastnostech souboru.
            Další informace najdeš v{" "}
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
