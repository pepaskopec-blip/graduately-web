import { SCHOOL_PRESETS, SUBJECT_GROUPS } from "@/data/site";

export function SubjectsSection() {
  return (
    <section
      id="predmety"
      className="section-subjects"
      aria-labelledby="predmety-heading"
    >
      <div className="container">
        <h2 id="predmety-heading" className="section-title">
          Dvacet pět kompletních předmětů
        </h2>
        <p className="section-lead">
          Všechny předměty jsou rozdělené do čtyř ročníků podle RVP — s
          přednastavením pro 12 typů středních škol, vlastním výběrem rozvrhu a
          rozhraním v češtině i angličtině.
        </p>

        <div className="subjects-grid">
          {SUBJECT_GROUPS.map((group) => (
            <div key={group.name} className="subject-card glass">
              <h3 className="subject-name">{group.name}</h3>
              <p className="subject-detail">{group.detail}</p>
              <ul className="subject-pills">
                {group.pills.map((pill) => (
                  <li key={pill.code} className="subject-pill">
                    <span className="subject-pill__code">{pill.code}</span>
                    <span>{pill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="schools-bar glass-strong">
          <div className="schools-bar__head">
            <h3 className="schools-bar__title">
              Přednastavené profily středních škol
            </h3>
            <p className="schools-bar__note">
              Zobraz si jen předměty ze svého oboru — tvůj postup se nikdy
              nesmaže.
            </p>
          </div>
          <ul className="schools-pills">
            {SCHOOL_PRESETS.map((school) => (
              <li key={school} className="school-pill">
                {school}
              </li>
            ))}
            <li className="school-pill school-pill--accent">+ Vlastní výběr</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
