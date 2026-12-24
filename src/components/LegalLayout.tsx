import Link from "next/link";
import type { ReactNode } from "react";
import { AmbientBackground } from "./AmbientBackground";
import "@/styles/legal.css";

interface LegalLayoutProps {
  active: "privacy" | "terms" | "eula";
  children: ReactNode;
}

export function LegalLayout({ active, children }: LegalLayoutProps) {
  return (
    <div className="legal-page">
      <AmbientBackground />
      <main className="legal-container">
        <header className="legal-topbar">
          <Link className="legal-brand" href="/">
            <img
              src="/assets/icons/favicon.svg"
              alt=""
              className="brand-icon"
              width={28}
              height={28}
            />
            <span>Graduately</span>
          </Link>
          <nav className="legal-nav-pills" aria-label="Právní dokumenty">
            <a
              className={`legal-back-link${active === "privacy" ? " legal-back-link--active" : ""}`}
              href="/privacy.html"
            >
              Soukromí
            </a>
            <a
              className={`legal-back-link${active === "terms" ? " legal-back-link--active" : ""}`}
              href="/terms.html"
            >
              Podmínky
            </a>
            <a
              className={`legal-back-link${active === "eula" ? " legal-back-link--active" : ""}`}
              href="/eula.html"
            >
              EULA
            </a>
            <Link className="legal-back-link" href="/">
              ← Web
            </Link>
          </nav>
        </header>

        <article className="legal-card">{children}</article>

        <footer className="legal-footer">
          © 2026 Graduately · <Link href="/">graduately.skopec.dev</Link> ·{" "}
          <a href="/privacy.html">Soukromí</a> ·{" "}
          <a href="/terms.html">Podmínky</a> · <a href="/eula.html">EULA</a>
        </footer>
      </main>
    </div>
  );
}
