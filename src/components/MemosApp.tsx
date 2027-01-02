"use client";

import { useState } from "react";
import { Badge, Hash, MasLink, SignOffBlock, Toast, val } from "@/components/ui";
import { documentTone } from "@/lib/palette";
import type { Memo, MemosFile } from "@/lib/types";

function renderUnknown(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item, i) => (
          <li key={i}>{typeof item === "object" ? renderUnknown(item) : String(item)}</li>
        ))}
      </ul>
    );
  }
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).map(([key, nested]) => (
      <div className="kv" key={key}>
        <strong>{key.replace(/_/g, " ")}</strong>
        {Array.isArray(nested) || (nested && typeof nested === "object") ? (
          renderUnknown(nested)
        ) : (
          <p>{String(nested)}</p>
        )}
      </div>
    ));
  }
  return <p>{String(value)}</p>;
}

function sourceUrl(memo: Memo, sourceFile: string): string {
  return memo.source_files.find((s) => s.path === sourceFile)?.url || memo.official_url;
}

export function MemosApp({ memosFile }: { memosFile: MemosFile }) {
  const [toast, setToast] = useState(false);
  const memos = memosFile.memos;
  const snippetCount = memos.reduce((n, m) => n + (m.evidence?.length ?? 0), 0);

  function copyText(text: string) {
    const done = () => {
      setToast(true);
      window.setTimeout(() => setToast(false), 1200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }

  return (
    <>
      <p className="lede">
        {memos.length} verified 2026 impact memos with {snippetCount} verbatim MAS source snippets. Each memo closes with
        the human MLRO / Compliance Officer sign-off block.
      </p>
      {memos.map((m) => (
        <details className="memo" key={m.memo_id}>
          <summary>
            <span className="mono">{m.memo_id}</span>
            <span className="mtitle">{m.title}</span>
            <Badge status={m.binding_status} />
            <span className={`cat tone-${documentTone(m.document_type)}`}>{m.document_type}</span>
          </summary>
          <div className="body">
            <div className="meta">
              <div>
                <span className="k">Official source</span>
                <MasLink href={m.official_url}>{m.official_url}</MasLink>
              </div>
              {m.document_file_url ? (
                <div>
                  <span className="k">Document file</span>
                  <MasLink href={m.document_file_url}>{m.document_file_url}</MasLink>
                </div>
              ) : null}
              <div>
                <span className="k">Document ID</span>
                {val(m.document_id)}
                {m.document_id_note ? <div className="small">{m.document_id_note}</div> : null}
              </div>
              <div>
                <span className="k">Publication date</span>
                {val(m.publication_date)}
              </div>
              <div>
                <span className="k">Last revised</span>
                {val(m.last_revised_date)}
              </div>
              <div>
                <span className="k">Effective date</span>
                {val(m.effective_date)}
                {m.effective_date_note ? <div className="small">{m.effective_date_note}</div> : null}
              </div>
              <div>
                <span className="k">Applies to</span>
                {(m.applies_to || []).join(", ")}
              </div>
              <div>
                <span className="k">Themes</span>
                {(m.themes || []).join(", ")}
              </div>
            </div>
            <details className="record-detail">
              <summary>Record details</summary>
              <div className="meta">
                <div>
                  <span className="k">Retrieved (SGT)</span>
                  <span className="mono">{val(m.retrieved_at_sgt)}</span>
                </div>
                <div>
                  <span className="k">source_sha256</span>
                  <Hash value={m.source_sha256} onCopy={copyText} />
                </div>
              </div>
            </details>
            <h3>Change summary</h3>
            {renderUnknown(m.change_summary)}
            <h3>Board / Risk Committee Impact Memo</h3>
            {renderUnknown(m.board_impact_memo)}
            <h3>MLRO Action Checklist</h3>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Action</th>
                    <th>Owner</th>
                    <th>Priority</th>
                    <th>Evidence artifact</th>
                    <th>Related evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {(m.mlro_action_checklist || []).map((a, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{a.action}</td>
                      <td>{a.owner}</td>
                      <td>{a.priority}</td>
                      <td>{a.evidence_artifact}</td>
                      <td className="mono">{(a.related_evidence || []).join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>Verbatim MAS source evidence ({m.evidence.length} snippets)</h3>
            {m.evidence.map((e) => (
              <div className="ev" key={`${m.memo_id}/${e.snippet_id}`}>
                <blockquote>“{e.verbatim_text}”</blockquote>
                <div className="small">
                  <strong>
                    {m.memo_id}/{e.snippet_id}
                  </strong>{" "}
                  · {e.reference || e.source_locator} ·{" "}
                  <MasLink href={sourceUrl(m, e.source_file)}>official mas.gov.sg source</MasLink> ·{" "}
                  <span className="mono">{e.source_file}</span>
                </div>
              </div>
            ))}
            <SignOffBlock />
          </div>
        </details>
      ))}
      <Toast show={toast} />
    </>
  );
}
