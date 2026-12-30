import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { RadarApp } from "@/components/RadarApp";
import { loadDemoData } from "@/lib/load-data";

export const metadata: Metadata = {
  title: "MAS Radar",
  description:
    "Verified snapshot of official mas.gov.sg Notices, Circulars, Guidelines, Consultations, Guidance, and Enforcement Actions for payment-services review.",
};

export default async function RadarPage() {
  const { poll } = await loadDemoData();
  return (
    <main id="main" className="app-main page-enter">
      <div className="wrap app-wrap">
        <p className="eyebrow">Product</p>
        <h1>MAS Radar</h1>
        <p className="lede">
          Verified snapshot of official mas.gov.sg Notices, Circulars, Guidelines, Consultations, Guidance, and Enforcement
          Actions for payment-services review.
        </p>
        <FullDisclaimer />
        <RadarApp poll={poll} />
      </div>
    </main>
  );
}
