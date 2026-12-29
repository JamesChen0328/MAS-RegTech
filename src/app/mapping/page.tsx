import { FullDisclaimer } from "@/components/FullDisclaimer";
import { MappingApp } from "@/components/MappingApp";
import { loadDemoData } from "@/lib/load-data";

export default async function MappingPage() {
  const { mapping, memosFile } = await loadDemoData();
  return (
    <main id="main" className="app-main">
      <div className="wrap app-wrap">
        <p className="eyebrow">Product</p>
        <h1>Policy-Mapping Matrix</h1>
        <p className="lede">
          A clearly labelled synthetic MPI sample showing how MAS publications can be mapped to internal policy clauses
          for human review.
        </p>
        <FullDisclaimer />
        <MappingApp mapping={mapping} memosFile={memosFile} />
      </div>
    </main>
  );
}
