"use client";

import Link from "next/link";
import { Badge } from "@/components/ui";
import type { PollRecord } from "@/lib/types";

export function HeroPreview({
  record,
  categories,
  snapshotLabel,
}: {
  record: PollRecord | undefined;
  categories: { label: string; value: number; tone: string }[];
  snapshotLabel: string;
}) {
  const max = Math.max(...categories.map((item) => item.value), 1);

  return (
    <aside className="hero-preview glass-card" aria-label="Snapshot preview from verified mas.gov.sg records">
      <p className="eyebrow">Snapshot {snapshotLabel}</p>
      <div className="mini-bars">
        {categories.map((item) => (
          <div className="mini-bar" key={item.label}>
            <span>{item.label}</span>
            <i className={`tone-${item.tone}`} style={{ width: `${(item.value / max) * 100}%` }} />
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      {record ? (
        <article className="hero-preview-lead">
          <div className="article-meta">
            <Badge status={record.binding_status} />
            <time dateTime={record.date || undefined}>{record.date}</time>
          </div>
          <h2>{record.title}</h2>
        </article>
      ) : null}
      <Link className="text-link" href="/radar">
        Open the full radar
      </Link>
    </aside>
  );
}
