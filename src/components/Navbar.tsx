import { APP_VERSION } from "@/data/site";

export function Navbar() {
  return (
    <nav className="nav rise" aria-label="Hlavní navigace">
      <a href="#top" className="brand">
        <img
          src="/assets/icons/favicon.svg"
          alt=""
          className="brand-icon"
          width={28}
          height={28}
        />
        <span>Graduately</span>
      </a>
      <div className="nav-actions">
        <a href="#novinky" className="btn-ghost btn-sm nav-hide-sm">
          Novinky {APP_VERSION}
        </a>
        <a href="#funkce" className="btn-ghost btn-sm">
          Co umí
        </a>
        <a href="#cenik" className="btn-ghost btn-sm nav-hide-sm">
          Ceník
        </a>
        <a href="#faq" className="btn-ghost btn-sm nav-hide-sm">
          Časté dotazy
        </a>
        <a href="#stahnout" className="btn-primary btn-sm">
          Stáhnout
        </a>
      </div>
    </nav>
  );
}
