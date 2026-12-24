import type { Metadata } from "next";
import { AmbientBackground } from "@/components/AmbientBackground";
import { BillingReturnCard } from "@/components/BillingReturnCard";
import "@/styles/billing-return.css";

export const metadata: Metadata = {
  title: "Zpět do aplikace — Graduately",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BillingReturnPage() {
  return (
    <div className="billing-page">
      <AmbientBackground />
      <BillingReturnCard />
    </div>
  );
}
