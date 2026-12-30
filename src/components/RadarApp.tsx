"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { Badge, Hash, MasLink, Toast, val } from "@/components/ui";
import { categoryTone } from "@/lib/palette";
import { CAT_NAMES, type PollFile, type PollRecord } from "@/lib/types";

export function RadarApp({ poll }: { poll: PollFile }) {
  const [cat, setCat] = useState("");
  const [bind, setBind] = useState("");
  const [query, setQuery] = useState("");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [inspect, setInspect] = useState<PollRecord | null>(null);
  const [toast, setToast] = useState(false);
  const records = poll.records;

  useEffect(() => {
    if (!inspect) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInspect(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspect]);

  function copyText(text: string) {
    const done = () => {
      setToast(true);
      window.setTimeout(() => setToast(false), 1200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = records.filter((r) => {
      if (cat && r.category !== cat) return false;
      if (bind && r.binding_status !== bind) return false;
      if (q) {
        const hay = [r.title, r.document_id, r.summary, r.url, (r.topics || []).join(" "), (r.relevance || []).join(" ")]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return rows.sort((a, b) => {
      const da = a.date || "";
      const db = b.date || "";
      return sortDir === "desc" ? db.localeCompare(da) : da.localeCompare(db);
    });
  }, [records, cat, bind, query, sortDir]);

  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <div className="n">
            <AnimatedNumber value={poll.poll_metadata.record_count} />
          </div>
          <div className="l">Verified mas.gov.sg records</div>
        </div>
        <div className="kpi">
          <div className="n">
            <AnimatedNumber value={poll.poll_metadata.records_by_document_type.Notices} />
          </div>
          <div className="l">Notices · BINDING</div>
        </div>
        <div className="kpi">
          <div className="n">
            <AnimatedNumber value={poll.poll_metadata.records_by_document_type.Consultations} />
          </div>
          <div className="l">Consultations · NON_BINDING_CONSULTATION</div>
        </div>
        <div className="kpi">
          <div className="n">
            <AnimatedNumber value={poll.poll_metadata.records_by_document_type["Enforcement Actions"]} />
          </div>
          <div className="l">Enforcement Actions</div>
        </div>
      </div>
      <div className="toolbar">
        <label htmlFor="f-cat">Category</label>
        <select id="f-cat" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All categories</option>
          <option value="notices">Notices</option>
          <option value="circulars">Circulars</option>
          <option value="guidelines">Guidelines</option>
          <option value="consultations">Consultations</option>
          <option value="guidance">Guidance</option>
          <option value="enforcement">Enforcement</option>
        </select>
        <label htmlFor="f-bind">Binding status</label>
        <select id="f-bind" value={bind} onChange={(e) => setBind(e.target.value)}>
          <option value="">All binding statuses</option>
          <option value="BINDING">BINDING</option>
          <option value="GUIDANCE">GUIDANCE</option>
          <option value="NON_BINDING_CONSULTATION">NON_BINDING_CONSULTATION</option>
          <option value="ENFORCEMENT_RECORD">ENFORCEMENT_RECORD</option>
        </select>
        <label htmlFor="f-sort">Sort by date</label>
        <select id="f-sort" value={sortDir} onChange={(e) => setSortDir(e.target.value as "desc" | "asc")}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
        <label className="sr-only" htmlFor="f-q">
          Search records
        </label>
        <input
          type="search"
          id="f-q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Keyword search: title, ID, summary, URL…"
        />
        <span className="count">
          {filteredRecords.length} of {records.length} records
        </span>
      </div>
      <div className="card tablewrap desktop-table">
        <table className="radar-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>ID</th>
              <th>Title / Official link</th>
              <th>Binding status</th>
              <th>Date</th>
              <th>Retrieved (SGT)</th>
              <th>source_sha256</th>
              <th>canonical_content_sha256</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={8} className="small">
                  No records match the current filters.
                </td>
              </tr>
            ) : (
              filteredRecords.map((r) => (
                <tr key={`${r.canonical_url}-${r.retrieved_at_sgt}`} className="radar-row" onClick={() => setInspect(r)}>
                  <td>
                    <span className={`cat tone-${categoryTone(r.category)}`}>{CAT_NAMES[r.category] || r.category}</span>
                  </td>
                  <td className="mono">{val(r.document_id)}</td>
                  <td>
                    <MasLink href={r.canonical_url || r.url}>{r.title}</MasLink>
                    {r.summary ? <div className="small summary-clamp">{r.summary}</div> : null}
                  </td>
                  <td>
                    <Badge status={r.binding_status} />
                  </td>
                  <td className="nowrap">
                    {val(r.date)}
                    <div className="small">{r.date_label || ""}</div>
                  </td>
                  <td className="mono small">{val(r.retrieved_at_sgt)}</td>
                  <td>
                    <Hash value={r.source_sha256} onCopy={copyText} />
                  </td>
                  <td>
                    <Hash value={r.canonical_content_sha256} onCopy={copyText} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="mobile-cards">
        {filteredRecords.length === 0 ? (
          <p className="empty-state">No records match the current filters.</p>
        ) : null}
        {filteredRecords.map((r) => (
          <article className="mcard" key={`m-${r.canonical_url}-${r.retrieved_at_sgt}`}>
            <div className="mcard-meta">
              <span className={`cat tone-${categoryTone(r.category)}`}>{CAT_NAMES[r.category] || r.category}</span>
              <Badge status={r.binding_status} />
            </div>
            <MasLink href={r.canonical_url || r.url}>
              <strong>{r.title}</strong>
            </MasLink>
            <div className="small">
              {val(r.document_id)} · {val(r.date)} · {val(r.retrieved_at_sgt)}
            </div>
            {r.summary ? <p className="small">{r.summary}</p> : null}
            <button type="button" className="btn secondary" onClick={() => setInspect(r)}>
              Inspect hash &amp; timestamp
            </button>
          </article>
        ))}
      </div>
      <p className="small note">
        Snapshot generated {poll.poll_metadata.generated_at}. Hashes are truncated for display; click a hash to copy the
        full value, or open a record to inspect the SHA-256 hash and SGT timestamp. Official links open the corresponding
        mas.gov.sg page.
      </p>
      {inspect ? (
        <div className="inspect" onClick={() => setInspect(null)}>
          <aside className="inspect-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="inspect-title">
            <button type="button" className="btn secondary" onClick={() => setInspect(null)}>
              Close
            </button>
            <h2 id="inspect-title">{inspect.title}</h2>
            <Badge status={inspect.binding_status} />
            <div className="meta">
              <div>
                <span className="k">Category</span>
                {CAT_NAMES[inspect.category] || inspect.category}
              </div>
              <div>
                <span className="k">Document ID</span>
                {val(inspect.document_id)}
              </div>
              <div>
                <span className="k">Date</span>
                {val(inspect.date)} · {inspect.date_label || "—"}
              </div>
              <div>
                <span className="k">Retrieved (SGT)</span>
                <span className="mono">{inspect.retrieved_at_sgt}</span>
              </div>
              <div>
                <span className="k">Official source</span>
                <MasLink href={inspect.canonical_url}>{inspect.canonical_url}</MasLink>
              </div>
              <div>
                <span className="k">source_sha256</span>
                <div className="mono">{inspect.source_sha256}</div>
              </div>
              <div>
                <span className="k">canonical_content_sha256</span>
                <div className="mono">{inspect.canonical_content_sha256}</div>
              </div>
            </div>
            {inspect.summary ? <p>{inspect.summary}</p> : null}
            <p className="small">Status: {inspect.status}</p>
          </aside>
        </div>
      ) : null}
      <Toast show={toast} />
    </>
  );
}
