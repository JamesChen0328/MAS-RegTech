import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { MemosApp } from "@/components/MemosApp";
import { loadDemoData } from "@/lib/load-data";

export const metadata: Metadata = {
  title: "2026 Impact Memos",
  description:
    "Verified 2026 MAS impact memos with verbatim source snippets, board summaries, and MLRO sign-off blocks. Informational use only — not legal advice.",
};

export default async function MemosPage() {
  const { memosFile } = await loadDemoData();
  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap">
          <p className="eyebrow">Product</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>2026 Impact Memos</h1>
        </div>
      </header>
      <div className="wrap">
        <FullDisclaimer />
        <MemosApp memosFile={memosFile} />
      </div>
    </main>
  );
}
