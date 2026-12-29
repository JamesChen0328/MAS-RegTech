import { FullDisclaimer } from "@/components/FullDisclaimer";
import { MemosApp } from "@/components/MemosApp";
import { loadDemoData } from "@/lib/load-data";

export default async function MemosPage() {
  const { memosFile } = await loadDemoData();
  return (
    <main id="main" className="app-main">
      <div className="wrap">
        <p className="eyebrow">Product</p>
        <h1>2026 Impact Memos</h1>
        <FullDisclaimer />
        <MemosApp memosFile={memosFile} />
      </div>
    </main>
  );
}
