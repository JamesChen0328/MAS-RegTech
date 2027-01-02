import Link from "next/link";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { HeroPreview } from "@/components/HeroPreview";
import { Badge, MasLink } from "@/components/ui";
import { categorySlices } from "@/lib/charts";
import { latestDatedRecords, snapshotDayLabel } from "@/lib/latest";
import { loadDemoData } from "@/lib/load-data";
import { categoryTone } from "@/lib/palette";

export default async function HomePage() {
  const { poll } = await loadDemoData();
  const latest = latestDatedRecords(poll.records, 3);
  const snapshotLabel = snapshotDayLabel(poll.poll_metadata.generated_at);
  const categories = categorySlices(poll.records);

  return (
    <main id="main" className="page-enter">
      <section className="hero">
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-sheen" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy-block">
            <p className="eyebrow">Payment Services Act · MPI / SPI</p>
            <div className="gold-rule" aria-hidden="true" />
            <h1>
              Citation-grounded <span className="hero-accent">MAS monitoring</span>.
            </h1>
            <p className="hero-copy">
              For licensed payment institutions and the practices that advise them. Binding Notices stay distinct from
              non-binding consultations, with official sources and human MLRO sign-off.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/radar">
                Open MAS Radar
              </Link>
              <Link className="btn secondary" href="/beta">
                Request unpaid beta access
              </Link>
            </div>
          </div>
          <HeroPreview record={latest[0]} categories={categories} snapshotLabel={snapshotLabel} />
        </div>
      </section>

      <section className="section notice-section">
        <div className="wrap">
          <FullDisclaimer />
        </div>
      </section>

      <section className="section" id="latest">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Snapshot feed</p>
              <h2>Latest MAS updates (snapshot {snapshotLabel})</h2>
            </div>
            <Link className="text-link" href="/radar">
              View all {poll.poll_metadata.record_count} records
            </Link>
          </div>
          <div className="article-grid latest-grid">
            {latest.map((record) => (
              <article className={`article-card tone-${categoryTone(record.category)}`} key={`${record.canonical_url}-${record.retrieved_at_sgt}`}>
                <div className="article-band" />
                <div className="article-meta">
                  <Badge status={record.binding_status} />
                  <time dateTime={record.date || undefined}>{record.date}</time>
                </div>
                <h3>
                  <MasLink href={record.canonical_url || record.url}>{record.title}</MasLink>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow">Unpaid design-partner beta</p>
            <h2>Review the workflow with an MPI or SPI compliance team.</h2>
            <p>S$0 fees, zero invoicing, and zero commercial obligation. Request a 14-day beta pilot.</p>
          </div>
          <Link className="btn" href="/beta">
            Request 14-Day Beta Pilot
          </Link>
        </div>
      </section>
    </main>
  );
}
