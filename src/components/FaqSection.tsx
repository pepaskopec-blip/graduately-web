import { FAQ_ITEMS } from "@/data/site";

export function FaqSection() {
  return (
    <section id="faq" className="section-faq" aria-labelledby="faq-heading">
      <div className="container">
        <h2 id="faq-heading" className="section-title">
          Časté dotazy k maturitě a Graduately
        </h2>
        <p className="section-lead">
          Vše podstatné o maturitní přípravě, rozborech knih, offline režimu a
          podporovaných zařízeních na jednom místě.
        </p>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="faq-item glass"
              open={item.defaultOpen}
            >
              <summary className="faq-question">{item.question}</summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
