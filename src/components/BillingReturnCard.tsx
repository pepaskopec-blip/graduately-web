import { CONTACT_EMAIL } from "@/data/site";

// Historical redirects must never be treated as proof of payment.
export function BillingReturnCard() {
  return (
    <main className="billing-card">
      <h1 className="billing-title">Graduately je zdarma</h1>
      <p className="billing-lead">
        Stáhni si aktuální verzi a otevři libovolnou lekci bez placení.
        Pokud máš dotaz k dřívější platbě, napiš nám.
      </p>
      <a className="billing-btn" href="/#stahnout">Stáhnout zdarma</a>
      <p className="billing-hint" lang="en">
        Graduately is free. For questions about an earlier payment, contact us.
      </p>
      <a className="billing-home-link" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
      </a>
    </main>
  );
}
