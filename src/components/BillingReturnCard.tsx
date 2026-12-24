"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type BillingStatus = "success" | "cancel" | "portal";

interface BillingCopy {
  badge: string;
  ok: boolean;
  title: string;
  lead: string;
  btn: string;
  hint: string;
  deepLink: string;
}

function getBillingCopy(status: BillingStatus, en: boolean): BillingCopy {
  if (status === "cancel") {
    return en
      ? {
          badge: "←",
          ok: false,
          title: "Checkout canceled",
          lead: "No payment was made. Returning you to Graduately…",
          btn: "Return to Graduately",
          hint: "If the app doesn’t open automatically, just switch back to your Graduately window and close this tab.",
          deepLink: "graduately://checkout-cancel",
        }
      : {
          badge: "←",
          ok: false,
          title: "Platba zrušena",
          lead: "Nic nebylo strženo. Vracíme tě zpět do aplikace Graduately…",
          btn: "Zpět do aplikace Graduately",
          hint: "Pokud se aplikace neotevře sama (nebo používáš Windows / Linux), jednoduše se přepni zpět do okna Graduately a tuto záložku zavři.",
          deepLink: "graduately://checkout-cancel",
        };
  }

  if (status === "portal") {
    return en
      ? {
          badge: "✓",
          ok: true,
          title: "Subscription updated",
          lead: "Returning you to Graduately and syncing your account…",
          btn: "Open Graduately",
          hint: "If the app doesn’t open automatically, just switch back to your Graduately window and close this tab.",
          deepLink: "graduately://portal-return",
        }
      : {
          badge: "✓",
          ok: true,
          title: "Nastavení předplatného uloženo",
          lead: "Vracíme tě zpět do aplikace Graduately a aktualizujeme tvůj účet…",
          btn: "Otevřít aplikaci Graduately",
          hint: "Pokud se aplikace neotevře sama (nebo používáš Windows / Linux), jednoduše se přepni zpět do okna Graduately a tuto záložku zavři.",
          deepLink: "graduately://portal-return",
        };
  }

  return en
    ? {
        badge: "✓",
        ok: true,
        title: "Payment complete",
        lead: "Opening Graduately and unlocking Premium right now…",
        btn: "Open Graduately",
        hint: "If the app doesn’t open automatically (or on Windows / Linux), just switch back to your Graduately window and close this tab.",
        deepLink: "graduately://checkout-success",
      }
    : {
        badge: "✓",
        ok: true,
        title: "Platba dokončena",
        lead: "Otevíráme aplikaci Graduately a odemykáme tvé Premium…",
        btn: "Otevřít aplikaci Graduately",
        hint: "Pokud se aplikace neotevře sama (nebo používáš Windows / Linux), jednoduše se přepni zpět do okna Graduately a tuto záložku zavři.",
        deepLink: "graduately://checkout-success",
      };
}

export function BillingReturnCard() {
  const [copy, setCopy] = useState<BillingCopy>(() =>
    getBillingCopy("success", false)
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawStatus = params.get("status");
    const status: BillingStatus =
      rawStatus === "cancel" || rawStatus === "portal" ? rawStatus : "success";
    const rawLang =
      params.get("lang") || (navigator.language || "cs").slice(0, 2);
    const en = rawLang === "en";

    document.documentElement.lang = en ? "en" : "cs";
    const resolved = getBillingCopy(status, en);
    setCopy(resolved);
    document.title = `${resolved.title} — Graduately`;

    const timer = window.setTimeout(() => {
      window.location.href = resolved.deepLink;
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="billing-card">
      <div className={`billing-badge${copy.ok ? " billing-badge--ok" : ""}`}>
        {copy.badge}
      </div>
      <h1 className="billing-title">{copy.title}</h1>
      <p className="billing-lead">{copy.lead}</p>
      <a className="billing-btn" href={copy.deepLink}>
        {copy.btn}
      </a>
      <p className="billing-hint">{copy.hint}</p>
      <Link className="billing-home-link" href="/">
        graduately.skopec.dev
      </Link>
    </main>
  );
}
