"use client";

import { FormEvent, useState } from "react";
import { COMPACT_DISCLAIMER } from "@/lib/copy";
import { Toast } from "@/components/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type PilotRequest = {
  name: string;
  firm: string;
  licence_type: string;
  work_email: string;
  note: string;
};

function cleanField(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function validatePilotRequest(form: PilotRequest): { ok: true; value: PilotRequest } | { ok: false; error: string } {
  const value: PilotRequest = {
    name: cleanField(form.name, 120),
    firm: cleanField(form.firm, 160),
    licence_type: cleanField(form.licence_type, 120),
    work_email: cleanField(form.work_email, 160).toLowerCase(),
    note: form.note.trim().slice(0, 2000),
  };
  if (!value.name || !value.firm || !value.licence_type || !value.work_email) {
    return { ok: false, error: "Name, Firm / Consultancy, Licence Type or Role, and Work Email are required." };
  }
  if (!EMAIL_RE.test(value.work_email)) {
    return { ok: false, error: "Enter a valid work email address." };
  }
  return { ok: true, value };
}

function pilotSummary(request: PilotRequest): string {
  return [
    "MAS RegTech & Policy-Mapping — Unpaid 14-Day Design-Partner Beta Request",
    "Commercial terms: S$0 fees, zero invoicing, zero commercial obligation.",
    "",
    `Name: ${request.name}`,
    `Firm / Consultancy: ${request.firm}`,
    `Licence Type or Role: ${request.licence_type}`,
    `Work Email: ${request.work_email}`,
    `Optional Note: ${request.note || "—"}`,
    "",
    COMPACT_DISCLAIMER,
  ].join("\n");
}

export function BetaForm() {
  const [form, setForm] = useState<PilotRequest>({
    name: "",
    firm: "",
    licence_type: "",
    work_email: "",
    note: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<PilotRequest | null>(null);
  const [toast, setToast] = useState(false);

  function copyText(text: string) {
    const done = () => {
      setToast(true);
      window.setTimeout(() => setToast(false), 1200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    const result = validatePilotRequest(form);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    setSubmitted(result.value);
    setForm({ name: "", firm: "", licence_type: "", work_email: "", note: "" });
  }

  function downloadSummary(request: PilotRequest) {
    const blob = new Blob([pilotSummary(request)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "unpaid-beta-pilot-request.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function mailtoHref(request: PilotRequest): string {
    const subject = encodeURIComponent("Unpaid 14-Day Design-Partner Beta Request");
    const body = encodeURIComponent(pilotSummary(request));
    return `mailto:?subject=${subject}&body=${body}`;
  }

  return (
    <div className="form-card">
      <h2>Request 14-Day Beta Pilot</h2>
      <p className="small">
        Unpaid design-partner beta interest form. This site prepares a request summary in your browser for copy, download,
        or email. No form details are stored on a server.
      </p>
      {submitted ? (
        <div className="confirm" role="status">
          <p>
            Your unpaid design-partner beta request summary is ready. This is an unpaid technical evaluation with S$0
            fees, zero invoicing, and zero commercial obligation.
          </p>
          <pre className="summary-pre">{pilotSummary(submitted)}</pre>
          <div className="summary-actions">
            <button type="button" className="btn" onClick={() => copyText(pilotSummary(submitted))}>
              Copy summary
            </button>
            <button type="button" className="btn secondary" onClick={() => downloadSummary(submitted)}>
              Download summary
            </button>
            <a className="btn secondary" href={mailtoHref(submitted)}>
              Open email draft
            </a>
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setSubmitted(null);
                setFormError(null);
              }}
            >
              Prepare another request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="name">Name</label>
          <input id="name" required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <label htmlFor="firm">Firm / Consultancy</label>
          <input id="firm" required maxLength={160} value={form.firm} onChange={(e) => setForm({ ...form, firm: e.target.value })} />
          <label htmlFor="licence">Licence Type or Role</label>
          <input
            id="licence"
            required
            maxLength={120}
            value={form.licence_type}
            onChange={(e) => setForm({ ...form, licence_type: e.target.value })}
          />
          <label htmlFor="email">Work Email</label>
          <input
            id="email"
            type="email"
            required
            maxLength={160}
            value={form.work_email}
            onChange={(e) => setForm({ ...form, work_email: e.target.value })}
          />
          <label htmlFor="note">Optional Note</label>
          <textarea id="note" maxLength={2000} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          <div className="form-actions">
            <button className="btn" type="submit">
              Request 14-Day Beta Pilot
            </button>
          </div>
          {formError ? <div className="error">{formError}</div> : null}
        </form>
      )}
      <Toast show={toast} />
    </div>
  );
}
