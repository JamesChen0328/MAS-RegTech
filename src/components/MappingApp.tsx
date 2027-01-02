"use client";

import { useMemo, useState } from "react";
import { Badge, MasLink, SignOffBlock, val } from "@/components/ui";
import { SYNTHETIC_DEMO_POLICY_TAG } from "@/lib/copy";
import { gapLabel, signOffLabel } from "@/lib/labels";
import type { MappingFile, MemosFile } from "@/lib/types";

function csvEscape(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function sourceUrl(memo: MemosFile["memos"][number], sourceFile: string): string {
  return memo.source_files.find((s) => s.path === sourceFile)?.url || memo.official_url;
}

export function MappingApp({ mapping, memosFile }: { mapping: MappingFile; memosFile: MemosFile }) {
  const [gap, setGap] = useState("");
  const [memoFilter, setMemoFilter] = useState("");
  const maps = mapping.mappings;

  const filteredMaps = useMemo(() => {
    return maps.filter((r) => (!gap || r.gap_status === gap) && (!memoFilter || r.mas_memo_id === memoFilter));
  }, [maps, gap, memoFilter]);

  const checklist = useMemo(() => {
    const index: Record<string, MappingFile["synthetic_internal_policy_checklist"][number]> = {};
    for (const row of mapping.synthetic_internal_policy_checklist ?? []) index[row.clause_ref] = row;
    return index;
  }, [mapping]);

  const evidenceIndex = useMemo(() => {
    const index: Record<string, { e: MemosFile["memos"][number]["evidence"][number]; m: MemosFile["memos"][number] }> = {};
    for (const memo of memosFile.memos) {
      for (const e of memo.evidence || []) index[`${memo.memo_id}/${e.snippet_id}`] = { e, m: memo };
    }
    return index;
  }, [memosFile]);

  function exportCsv() {
    const header = [
      "mapping_id",
      "gap_status",
      "binding_status",
      "synthetic_policy_id",
      "synthetic_clause_ref",
      "mas_memo_id",
      "mas_document_id",
      "mas_reference",
      "gap_rationale",
      "recommended_policy_update",
      "canonical_url",
      "source_sha256",
      "retrieved_at_sgt",
      "sign_off_status",
      "synthetic_label",
    ];
    const lines = [
      header.join(","),
      ...filteredMaps.map((r) =>
        [
          r.mapping_id,
          r.gap_status,
          r.binding_status,
          r.synthetic_policy_id,
          r.synthetic_clause_ref,
          r.mas_memo_id,
          r.mas_document_id,
          r.mas_reference,
          r.gap_rationale,
          r.recommended_policy_update,
          r.canonical_url,
          r.source_sha256,
          r.retrieved_at_sgt,
          r.audit_log?.sign_off_status,
          SYNTHETIC_DEMO_POLICY_TAG,
        ]
          .map(csvEscape)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "synthetic-demo-policy-mapping.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="banner">
        <strong className="tag">{SYNTHETIC_DEMO_POLICY_TAG}</strong>
        <span>{mapping.synthetic_policy_label}</span>
      </div>
      <div className="toolbar">
        <label htmlFor="m-gap">Gap status</label>
        <select id="m-gap" value={gap} onChange={(e) => setGap(e.target.value)}>
          <option value="">All gap statuses</option>
          {[...new Set(maps.map((r) => r.gap_status))].sort().map((status) => (
            <option key={status} value={status}>
              {gapLabel(status)}
            </option>
          ))}
        </select>
        <label htmlFor="m-memo">Memo</label>
        <select id="m-memo" value={memoFilter} onChange={(e) => setMemoFilter(e.target.value)}>
          <option value="">All memos</option>
          {[...new Set(maps.map((r) => r.mas_memo_id))].sort().map((id) => (
            <option key={id} value={id}>
              {id}
            </option>
          ))}
        </select>
        <button type="button" className="btn" onClick={exportCsv}>
          Export CSV
        </button>
        <span className="count">
          {filteredMaps.length} of {maps.length} rows
        </span>
      </div>
      <div className="mapping-list">
        {filteredMaps.length === 0 ? <p className="empty-state">No rows match the current filters.</p> : null}
        {filteredMaps.map((r) => {
          const c = checklist[r.synthetic_clause_ref];
          const a = r.audit_log || {};
          return (
            <article className="mapping-row" key={r.mapping_id}>
              <div className="mapping-row-head">
                <span className="mono">{r.mapping_id}</span>
                <span className={`badge g-${r.gap_status}`} data-gap={r.gap_status}>
                  {gapLabel(r.gap_status)}
                </span>
                <Badge status={r.binding_status} />
                <span className="badge">{signOffLabel(a.sign_off_status || "")}</span>
              </div>
              <h2>{r.synthetic_clause_ref}</h2>
              <p className="small">
                {r.synthetic_policy_id} · {SYNTHETIC_DEMO_POLICY_TAG}
              </p>
              {c ? <p>{c.current_control_text}</p> : null}
              <p className="small">
                {r.mas_memo_id} · {val(r.mas_document_id)} · {r.mas_reference}
              </p>
              <p>{r.gap_rationale}</p>
              <details className="record-detail">
                <summary>Evidence, recommendation, and record details</summary>
                <p>{r.recommended_policy_update}</p>
                {(r.evidence_snippet_ids || []).map((id) => {
                  const x = evidenceIndex[`${r.mas_memo_id}/${id}`];
                  if (!x) {
                    return (
                      <div className="small" key={id}>
                        {r.mas_memo_id}/{id}
                      </div>
                    );
                  }
                  return (
                    <div className="ev" key={id}>
                      <blockquote>“{x.e.verbatim_text}”</blockquote>
                      <div className="small">
                        <strong>
                          {r.mas_memo_id}/{id}
                        </strong>{" "}
                        · {x.e.reference} · <MasLink href={sourceUrl(x.m, x.e.source_file)}>official source</MasLink>
                      </div>
                    </div>
                  );
                })}
                <div className="meta">
                  <div>
                    <span className="k">Reviewer</span>
                    {a.mlro_reviewer || "unassigned"}
                  </div>
                  <div>
                    <span className="k">Signed off</span>
                    {a.signed_off_at || "—"}
                  </div>
                  <div>
                    <span className="k">Audit trail</span>
                    <span className="mono">{a.audit_trail_id || "—"}</span>
                  </div>
                  <div>
                    <span className="k">Retrieved (SGT)</span>
                    <span className="mono">{r.retrieved_at_sgt}</span>
                  </div>
                  <div>
                    <span className="k">source_sha256</span>
                    <span className="mono">{r.source_sha256}</span>
                  </div>
                  <div>
                    <span className="k">Official source</span>
                    <MasLink href={r.canonical_url}>official mas.gov.sg source</MasLink>
                  </div>
                </div>
                {a.evidence_notes ? <p className="small">{a.evidence_notes}</p> : null}
              </details>
            </article>
          );
        })}
      </div>
      <SignOffBlock />
    </>
  );
}
