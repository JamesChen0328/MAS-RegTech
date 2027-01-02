import type { Metadata } from "next";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { LazyCharts } from "@/components/LazyCharts";
import { categorySlices, monthlyPublicationCounts } from "@/lib/charts";
import { snapshotDayLabel } from "@/lib/latest";
import { loadDemoData } from "@/lib/load-data";

export const metadata: Metadata = {
  title: "Snapshot charts",
  description:
    "Category and monthly publication counts from the verified mas.gov.sg snapshot. This static demonstration does not refresh.",
};

export default async function InsightsPage() {
  const { poll } = await loadDemoData();
  const snapshotLabel = snapshotDayLabel(poll.poll_metadata.generated_at);
  const categories = categorySlices(poll.records);
  const months = monthlyPublicationCounts(poll.records);

  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap">
          <p className="eyebrow">Insights</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>Snapshot charts</h1>
          <p className="lede">
            Counts from the {poll.poll_metadata.record_count} verified mas.gov.sg records in the {snapshotLabel} snapshot.
            This static demonstration does not refresh.
          </p>
        </div>
      </header>
      <div className="wrap">
        <FullDisclaimer />
      </div>
      <section className="section section-dark">
        <div className="wrap">
          <LazyCharts categories={categories} months={months} total={poll.poll_metadata.record_count} />
        </div>
      </section>
    </main>
  );
}
