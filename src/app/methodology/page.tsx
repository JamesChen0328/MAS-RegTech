import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";

export const metadata: Metadata = {
  title: "Methodology and sources",
  description:
    "Sources, hashes, human MLRO sign-off, and privacy limits for the MAS RegTech demonstration.",
};

export default function MethodologyPage() {
  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>Methodology and sources</h1>
          <p className="lede">Evidence stays attached to the official MAS source.</p>
        </div>
      </header>
      <div className="wrap">
        <FullDisclaimer />
        <section className="trust-band method-trust">
          <div className="trust-grid">
            <article>
              <h2>Official mas.gov.sg pages</h2>
              <p>Radar and memo sources are official mas.gov.sg publications, retained with canonical URLs.</p>
            </article>
            <article>
              <h2>SHA-256 hashed snapshots</h2>
              <p>Each record keeps source and canonical content hashes, plus an SGT retrieval timestamp.</p>
            </article>
            <article>
              <h2>Human MLRO sign-off</h2>
              <p>Mapping rows remain pending MLRO review until a Compliance Officer or MLRO signs off.</p>
            </article>
            <article>
              <h2>No client data retained</h2>
              <p>The unpaid beta form prepares a summary in the browser and does not store submissions on a server.</p>
            </article>
          </div>
        </section>
        <div className="split method-split">
          <div>
            <h2>What this demonstration covers</h2>
            <p>
              The product is a regulatory intelligence and internal workflow aid. It does not provide legal advice, and it
              does not replace review by an MLRO, Compliance Officer, or qualified counsel.
            </p>
          </div>
          <ul className="method-list">
            <li>Canonical links resolve to official mas.gov.sg publications.</li>
            <li>Consultation papers carry a Non-binding consultation badge.</li>
            <li>Memo excerpts are stored as verbatim snippets with source locators.</li>
            <li>Every mapping row remains pending MLRO review until a human reviewer signs off.</li>
            <li>The policy matrix is fictional sample material labelled SYNTHETIC DEMO POLICY.</li>
            <li>Policy mapping on this site is a worked example on synthetic data only.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
