"use client";

import { useState } from "react";
import { categoryTone } from "@/lib/palette";
import { CAT_NAMES, type PollRecord } from "@/lib/types";

function tickerCategory(record: PollRecord): string {
  const category = CAT_NAMES[record.category] || record.category;
  if (record.binding_status === "NON_BINDING_CONSULTATION" || record.category === "consultations") {
    return `${category} · Non-binding`;
  }
  return category;
}

function TickerItems({
  records,
  duplicate = false,
}: {
  records: PollRecord[];
  duplicate?: boolean;
}) {
  return (
    <ul className={`ticker-list${duplicate ? " ticker-list-duplicate" : ""}`} aria-hidden={duplicate || undefined}>
      {records.map((record) => (
        <li key={`${duplicate ? "dup-" : ""}${record.canonical_url}-${record.retrieved_at_sgt}`}>
          <a
            className={`ticker-item tone-${categoryTone(record.category)}`}
            href={record.canonical_url || record.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
          >
            <span className="ticker-date">{record.date || "—"}</span>
            <span className="ticker-cat">{tickerCategory(record)}</span>
            <span className="ticker-title">{record.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LatestTicker({
  records,
  snapshotLabel,
}: {
  records: PollRecord[];
  snapshotLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const label = `Latest MAS updates (snapshot ${snapshotLabel})`;

  return (
    <div className={`ticker${paused ? " is-paused" : ""}`} role="region" aria-label={label}>
      <div className="ticker-label">{label}</div>
      <button
        type="button"
        className="ticker-pause"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play updates" : "Pause updates"}
      </button>
      <div className="ticker-viewport">
        <div className="ticker-track">
          <TickerItems records={records} />
          <TickerItems records={records} duplicate />
        </div>
      </div>
    </div>
  );
}
