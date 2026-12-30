"use client";

import { CAT_NAMES, type PollRecord } from "@/lib/types";

export function LatestTicker({
  records,
  snapshotLabel,
}: {
  records: PollRecord[];
  snapshotLabel: string;
}) {
  const items = records.map((record) => ({
    key: `${record.canonical_url}-${record.retrieved_at_sgt}`,
    date: record.date || "—",
    category: CAT_NAMES[record.category] || record.category,
    title: record.title,
    href: record.canonical_url || record.url,
  }));
  const loop = [...items, ...items];

  return (
    <div className="ticker" aria-label={`Latest MAS updates (snapshot ${snapshotLabel})`}>
      <div className="ticker-label">Latest MAS updates (snapshot {snapshotLabel})</div>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {loop.map((item, index) => (
            <a
              key={`${item.key}-${index}`}
              className="ticker-item"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ticker-date">{item.date}</span>
              <span className="ticker-cat">{item.category}</span>
              <span className="ticker-title">{item.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
