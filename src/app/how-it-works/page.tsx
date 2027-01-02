import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How MAS RegTech collects official publications, classifies binding status, cites verbatim text, and holds mapping rows for MLRO review.",
};

export default function HowItWorksPage() {
  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap">
          <p className="eyebrow">Insights</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>How it works</h1>
          <p className="lede">A review workflow built around official sources and human sign-off.</p>
        </div>
      </header>
      <div className="wrap">
        <FullDisclaimer />
        <ol className="steps">
          <li>
            <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="6" y="5" width="20" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M11 12h10M11 16h10M11 20h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>01</span>
            <h2>Collect official publications</h2>
            <p>Records come from mas.gov.sg and keep canonical URLs, SHA-256 hashes, and SGT retrieval timestamps.</p>
          </li>
          <li>
            <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 10v6l4 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>02</span>
            <h2>Classify binding status</h2>
            <p>Each item is marked Binding, Guidance, Non-binding consultation, or Enforcement record.</p>
          </li>
          <li>
            <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M8 22V10l8-4 8 4v12l-8 4-8-4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 6v20" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <span>03</span>
            <h2>Cite verbatim text</h2>
            <p>Impact memos keep MAS excerpts separate from commentary, with locators a reviewer can check.</p>
          </li>
          <li>
            <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M8 17l5 5 11-12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <span>04</span>
            <h2>Hold for MLRO review</h2>
            <p>Policy-mapping rows stay pending until a Compliance Officer or MLRO signs off.</p>
          </li>
        </ol>
      </div>
    </main>
  );
}
