import { FEATURE_SHOWCASES } from "@/data/site";

export function FeaturesSection() {
  return (
    <section
      id="funkce"
      className="section-features"
      aria-labelledby="funkce-heading"
    >
      <div className="container">
        <h2 id="funkce-heading" className="section-title">
          Jak to vypadá uvnitř
        </h2>
        <p className="section-lead">
          Čistý papírový design ve světlém i tmavém režimu, nativní macOS Liquid
          Glass rozhraní, interaktivní průvodce, okamžité hledání (Cmd/Ctrl+K) a
          přepínač čeština / angličtina.
        </p>

        <div className="features-list">
          {FEATURE_SHOWCASES.map((feature) => (
            <article
              key={feature.title}
              className={`feature-card${feature.reverse ? " feature-card--reverse" : ""} glass-strong`}
            >
              <div className="feature-body">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-text">{feature.text}</p>
              </div>
              <div className="feature-media">
                <picture>
                  <source type="image/webp" srcSet={feature.image.webp} />
                  <img
                    src={feature.image.png}
                    alt={feature.image.alt}
                    width={feature.image.width}
                    height={feature.image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
