import { APP_VERSION, HIGHLIGHTS } from "@/data/site";

export function HighlightsSection() {
  return (
    <section
      id="novinky"
      className="section-highlights"
      aria-labelledby="novinky-heading"
    >
      <div className="container">
        <h2 id="novinky-heading" className="section-title">
          Nově ve verzi {APP_VERSION}
        </h2>
        <p className="section-lead">
          Graduately {APP_VERSION} přináší novou záložku Profil se sjednoceným
          Nastavením, studiový hlas ElevenLabs pro videa i poslech, platby přímo
          v aplikaci a doladěné rozhraní napříč všemi platformami.
        </p>

        <div className="highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="highlight-card glass-strong">
              <span className="highlight-kicker">{item.kicker}</span>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
