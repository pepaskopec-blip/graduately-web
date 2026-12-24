import { PRICING_PLANS } from "@/data/site";

export function PricingSection() {
  return (
    <section
      id="cenik"
      className="section-pricing"
      aria-labelledby="cenik-heading"
    >
      <div className="container">
        <h2 id="cenik-heading" className="section-title">
          Začni zdarma, odemkni vše s Premiem
        </h2>
        <p className="section-lead">
          Vyzkoušej si aplikaci ve Free verzi a jakmile budeš chtít kompletní
          přípravu bez limitů, vyber si tarif, který ti sedí nejlépe.
        </p>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`plan-card${plan.featured ? " plan-card--featured glass-strong" : " glass"}`}
            >
              <div className="plan-head">
                <h3 className="plan-name">{plan.name}</h3>
                {plan.badge && <span className="plan-badge">{plan.badge}</span>}
              </div>
              <p className="plan-price">{plan.price}</p>
              <p className="plan-note">{plan.note}</p>
              <ul className="plan-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span className="plan-check">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="pricing-footnote">
          Bezpečné platby přes Apple App Store (na iOS) a přes Stripe se
          samoobslužnou správou předplatného a faktur (na macOS, Windows, Linuxu
          a Androidu). Jedno Premium platí po přihlášení přes Apple nebo Google
          na všech tvých zařízeních.
        </p>
      </div>
    </section>
  );
}
