"use client";

import { isMasUrl } from "@/lib/mas-url";
import { bindingLabel } from "@/lib/labels";

export function MasLink({ href, children }: { href?: string | null; children: React.ReactNode }) {
  if (!isMasUrl(href)) return <span>{children}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Badge({ status }: { status: string }) {
  return (
    <span className={`badge b-${status}`} data-status={status}>
      {bindingLabel(status)}
    </span>
  );
}

export function Hash({ value, onCopy }: { value?: string | null; onCopy: (text: string) => void }) {
  if (!value) return <span className="small">—</span>;
  return (
    <button
      type="button"
      className="hash"
      title={`${value} (click to copy)`}
      onClick={(event) => {
        event.stopPropagation();
        onCopy(value);
      }}
    >
      {value.slice(0, 12)}…
    </button>
  );
}

export function val(v: string | null | undefined) {
  return v === null || v === undefined || v === "" ? "—" : v;
}

export function SignOffBlock() {
  return (
    <div className="signoff">
      <div className="small" style={{ marginBottom: 6 }}>
        Human Sign-Off Block (§3.4, verbatim)
      </div>
      <h3 className="signoff-title">Compliance Officer / MLRO Review &amp; Sign-Off</h3>
      <ul className="signoff-list">
        <li>
          <strong>Reviewer Name &amp; Title:</strong> ___________________________
        </li>
        <li>
          <strong>Review Decision:</strong> [ ] Approved for Policy Update &nbsp;[ ] Revisions Required &nbsp;[ ]
          Rejected / Not Applicable
        </li>
        <li>
          <strong>Verification Notes:</strong> ___________________________
        </li>
        <li>
          <strong>Sign-Off Date (SGT / UTC+8):</strong> ___________________________
        </li>
      </ul>
    </div>
  );
}

export function Toast({ show }: { show: boolean }) {
  return (
    <div className={`toast${show ? " show" : ""}`} role="status" aria-live="polite">
      Copied
    </div>
  );
}
