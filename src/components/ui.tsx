"use client";

import { SIGN_OFF_MARKDOWN } from "@/lib/copy";
import { isMasUrl } from "@/lib/mas-url";

export function MasLink({ href, children }: { href?: string | null; children: React.ReactNode }) {
  if (!isMasUrl(href)) return <span>{children}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Badge({ status }: { status: string }) {
  return <span className={`badge b-${status}`}>{status}</span>;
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
      <pre>{SIGN_OFF_MARKDOWN}</pre>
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
