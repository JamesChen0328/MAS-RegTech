import Link from "next/link";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { Reveal } from "@/components/Reveal";
import { HeroPreview } from "@/components/HeroPreview";
import { LazyCharts } from "@/components/LazyCharts";
import { Badge, MasLink } from "@/components/ui";
import { categorySlices, monthlyPublicationCounts } from "@/lib/charts";
import { formatSnapshotSgt } from "@/lib/format";
import { latestDatedRecords, snapshotDayLabel } from "@/lib/latest";
import { loadDemoData } from "@/lib/load-data";
import { categoryTone, documentTone } from "@/lib/palette";
import { CAT_NAMES } from "@/lib/types";

export default async function HomePage() {
  const { poll, memosFile, mapping } = await loadDemoData();
  const snippetCount = memosFile.memos.reduce((n, memo) => n + memo.evidence.length, 0);
  const latest = latestDatedRecords(poll.records, 6);
  const [lead, ...rest] = latest;
  const snapshotLabel = snapshotDayLabel(poll.poll_metadata.generated_at);
  const categories = categorySlices(poll.records);
  const months = monthlyPublicationCounts(poll.records);

  return (
    <main id="main" className="page-enter">
      <section className="hero">
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-sheen" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Payment Services Act · MPI / SPI compliance intelligence</p>
            <div className="gold-rule" aria-hidden="true" />
            <h1>
              Citation-grounded <span className="hero-accent">MAS monitoring</span>.
            </h1>
            <p className="hero-copy">
              For licensed payment institutions and the practices that advise them. MAS RegTech &amp; Policy-Mapping helps
              Major Payment Institutions, Standard Payment Institutions, and boutique Singapore compliance consultancies
              separate binding Notices from non-binding consultations, inspect official mas.gov.sg sources, and prepare
              board material that remains subject to human MLRO sign-off.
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
          <div className="hero-side">
            <HeroPreview records={latest} categories={categories} />
            <aside className="hero-panel glass-card" aria-label="Verified snapshot figures">
              <p className="eyebrow">Verified snapshot</p>
              <p className="snapshot-date">{formatSnapshotSgt(poll.poll_metadata.generated_at)}</p>
              <p className="mono snapshot-stamp">{poll.poll_metadata.generated_at}</p>
              <dl>
                <div className="stat-tile">
                  <dt>
                    <AnimatedNumber value={poll.poll_metadata.record_count} />
                  </dt>
                  <dd>mas.gov.sg records</dd>
                </div>
                <div className="stat-tile">
                  <dt>
                    <AnimatedNumber value={memosFile.memos.length} />
                  </dt>
                  <dd>2026 impact memos</dd>
                </div>
                <div className="stat-tile">
                  <dt>
                    <AnimatedNumber value={snippetCount} />
                  </dt>
                  <dd>verbatim MAS snippets</dd>
                </div>
                <div className="stat-tile">
                  <dt>
                    <AnimatedNumber value={mapping.mappings.length} />
                  </dt>
                  <dd>SYNTHETIC DEMO POLICY rows</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section notice-section">
        <div className="wrap">
          <FullDisclaimer />
        </div>
      </section>

      <section className="section section-dark" id="snapshot-charts">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Verified snapshot</p>
            <h2>Records by category and publication month.</h2>
            <p className="section-copy">
              Figures below are counted from the {poll.poll_metadata.record_count} verified mas.gov.sg records in the{" "}
              {snapshotLabel} snapshot. This static demonstration does not refresh.
            </p>
          </Reveal>
          <LazyCharts categories={categories} months={months} total={poll.poll_metadata.record_count} />
        </div>
      </section>

      <section className="section" id="latest">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Snapshot feed</p>
                <h2>Latest MAS updates (snapshot {snapshotLabel})</h2>
              </div>
              <Link className="text-link" href="/radar">
                View all {poll.poll_metadata.record_count} records
              </Link>
            </div>
            <p className="section-copy">
              Dated items from the verified mas.gov.sg snapshot, ordered by publication, revision, or issue date. This
              static demonstration does not refresh.
            </p>
          </Reveal>
          {lead ? (
            <Reveal>
              <article className={`article-card lead-story tone-${categoryTone(lead.category)}`}>
                <div className="article-band" />
                <div className="article-meta">
                  <span className={`cat tone-${categoryTone(lead.category)}`}>
                    {CAT_NAMES[lead.category] || lead.category}
                  </span>
                  <Badge status={lead.binding_status} />
                  <time dateTime={lead.date || undefined}>{lead.date}</time>
                </div>
                <h3>
                  <MasLink href={lead.canonical_url || lead.url}>{lead.title}</MasLink>
                </h3>
                {lead.summary ? <p>{lead.summary}</p> : null}
                <p className="article-foot">
                  {lead.document_id ? <span className="mono">{lead.document_id}</span> : <span>Official source</span>}
                  <span>{lead.date_label || "Date"}</span>
                </p>
              </article>
            </Reveal>
          ) : null}
          <div className="article-grid">
            {rest.map((record, index) => (
              <Reveal key={`${record.canonical_url}-${record.retrieved_at_sgt}`} delay={index * 60}>
                <article className={`article-card tone-${categoryTone(record.category)}`}>
                  <div className="article-band" />
                  <div className="article-meta">
                    <span className={`cat tone-${categoryTone(record.category)}`}>
                      {CAT_NAMES[record.category] || record.category}
                    </span>
                    <Badge status={record.binding_status} />
                    <time dateTime={record.date || undefined}>{record.date}</time>
                  </div>
                  <h3>
                    <MasLink href={record.canonical_url || record.url}>{record.title}</MasLink>
                  </h3>
                  {record.summary ? <p>{record.summary}</p> : null}
                  <p className="article-foot">
                    {record.document_id ? <span className="mono">{record.document_id}</span> : <span>Official source</span>}
                    <span>{record.date_label || "Date"}</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="memos-preview">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Impact memos</p>
                <h2>Board material grounded in verbatim MAS excerpts.</h2>
              </div>
              <Link className="text-link" href="/memos">
                Open Impact Memos
              </Link>
            </div>
          </Reveal>
          <div className="memo-preview-grid">
            {memosFile.memos.map((memo, index) => (
              <Reveal key={memo.memo_id} delay={index * 50}>
                <article className={`article-card memo-preview glass-card tone-${documentTone(memo.document_type)}`}>
                  <div className="article-band" />
                  <div className="article-meta">
                    <span className="mono">{memo.memo_id}</span>
                    <Badge status={memo.binding_status} />
                    <span className={`cat tone-${documentTone(memo.document_type)}`}>{memo.document_type}</span>
                  </div>
                  <h3>
                    <Link href="/memos">{memo.title}</Link>
                  </h3>
                  <p className="article-foot">
                    <span>{memo.publication_date || memo.last_revised_date || "See memo"}</span>
                    <span>{memo.evidence.length} verbatim snippets</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2>A review workflow built around official sources and human sign-off.</h2>
          </Reveal>
          <ol className="steps">
            <li>
              <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
                <rect x="6" y="5" width="20" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M11 12h10M11 16h10M11 20h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>01</span>
              <h3>Collect official publications</h3>
              <p>Records are drawn from mas.gov.sg and retained with canonical URLs, SHA-256 hashes, and SGT retrieval timestamps.</p>
            </li>
            <li>
              <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16 10v6l4 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>02</span>
              <h3>Classify binding status</h3>
              <p>Each item is tagged BINDING, GUIDANCE, NON_BINDING_CONSULTATION, or ENFORCEMENT_RECORD so consultations are never presented as active obligations.</p>
            </li>
            <li>
              <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M8 22V10l8-4 8 4v12l-8 4-8-4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16 6v20" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span>03</span>
              <h3>Cite verbatim text</h3>
              <p>Impact memos keep MAS source excerpts visually separate from analytical commentary, with locators a reviewer can check.</p>
            </li>
            <li>
              <svg className="step-icon" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M8 17l5 5 11-12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span>04</span>
              <h3>Hold for MLRO review</h3>
              <p>Policy-mapping rows remain pending human review and close with the Compliance Officer / MLRO sign-off block.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section-dark" id="capabilities">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Product capabilities</p>
            <h2>Three working views for regulatory review.</h2>
          </Reveal>
          <div className="capability-grid">
            <article className="glass-card">
              <p className="cap-kicker">01 · Radar</p>
              <h3>MAS Radar</h3>
              <p>
                Search and filter {poll.poll_metadata.record_count} verified records by category and binding status, sort by
                date, and inspect hashes, timestamps, and official source links.
              </p>
              <Link href="/radar">Open MAS Radar</Link>
            </article>
            <article className="glass-card">
              <p className="cap-kicker">02 · Memos</p>
              <h3>Impact Memos</h3>
              <p>
                Review {memosFile.memos.length} 2026 PSA, AML/CFT, and TRM memos with board summaries, action checklists,
                and {snippetCount} verbatim source snippets.
              </p>
              <Link href="/memos">Open Impact Memos</Link>
            </article>
            <article className="glass-card">
              <p className="cap-kicker">03 · Mapping</p>
              <h3>Policy-Mapping</h3>
              <p>
                Inspect a {mapping.mappings.length}-row matrix labelled SYNTHETIC DEMO POLICY, filter by gap status, and
                export the current view as CSV.
              </p>
              <Link href="/mapping">Open Policy-Mapping</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="trust-band" id="trust">
        <div className="wrap trust-grid">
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
            <p>Mapping rows remain PENDING_MLRO_REVIEW until a Compliance Officer or MLRO signs off.</p>
          </article>
          <article>
            <h2>No client data retained</h2>
            <p>The unpaid beta form prepares a summary in the browser and does not store submissions on a server.</p>
          </article>
        </div>
      </section>

      <section className="section" id="methodology">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Trust and methodology</p>
            <h2>Evidence stays attached to the official MAS source.</h2>
            <p>
              The product is a regulatory intelligence and internal workflow aid. It does not provide legal advice, and it
              does not replace review by an MLRO, Compliance Officer, or qualified counsel.
            </p>
          </Reveal>
          <ul className="method-list">
            <li>Canonical links resolve to official mas.gov.sg publications.</li>
            <li>Consultation papers carry a distinct NON_BINDING_CONSULTATION badge.</li>
            <li>Memo excerpts are stored as verbatim snippets with source locators.</li>
            <li>Every mapping row remains PENDING_MLRO_REVIEW until a human reviewer signs off.</li>
          </ul>
        </div>
      </section>

      <section className="section section-alt" id="privacy">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Data and privacy</p>
            <h2>Public regulatory texts, labelled synthetic policy samples, and no stored beta submissions.</h2>
          </Reveal>
          <ul className="method-list">
            <li>The radar and memos use public mas.gov.sg publications only.</li>
            <li>The policy matrix is fictional sample material and is labelled SYNTHETIC DEMO POLICY.</li>
            <li>Customer KYC files, transaction logs, and live client policies are outside this hosted demonstration.</li>
            <li>The unpaid beta form prepares a summary in the browser and does not store submissions on a server.</li>
          </ul>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow">Unpaid design-partner beta</p>
            <h2>Evaluate the workflow with an MPI / SPI compliance team or a Singapore consultancy.</h2>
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
