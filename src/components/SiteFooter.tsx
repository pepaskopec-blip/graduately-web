import { APP_VERSION, RELEASES_REPO_URL } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner glass">
        <p className="footer-brand">Graduately</p>
        <p className="footer-meta">
          Vzdělávací aplikace k přípravě na maturitu · Verze {APP_VERSION} · ©
          2026 Graduately · <a href="#faq">Časté dotazy</a> ·{" "}
          <a href={RELEASES_REPO_URL} target="_blank" rel="noopener noreferrer">
            Releases
          </a>{" "}
          · <a href="/privacy.html">Ochrana soukromí</a> ·{" "}
          <a href="/terms.html">Podmínky používání</a> ·{" "}
          <a href="/eula.html">EULA</a>
        </p>
      </div>
    </footer>
  );
}
