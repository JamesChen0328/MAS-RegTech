import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { MappingApp } from "@/components/MappingApp";
import { loadDemoData } from "@/lib/load-data";

export const metadata: Metadata = {
  title: "Policy-Mapping Matrix",
  description:
    "Clearly labelled SYNTHETIC DEMO POLICY matrix showing how MAS publications can be mapped to internal policy clauses for human review.",
};

export default async function MappingPage() {
  const { mapping, memosFile } = await loadDemoData();
  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap app-wrap">
          <p className="eyebrow">Product</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>Policy-Mapping Matrix</h1>
          <p className="lede">
            A clearly labelled synthetic MPI sample showing how MAS publications can be mapped to internal policy clauses
            for human review.
          </p>
        </div>
      </header>
      <div className="wrap app-wrap">
        <FullDisclaimer />
        <MappingApp mapping={mapping} memosFile={memosFile} />
      </div>
    </main>
  );
}
