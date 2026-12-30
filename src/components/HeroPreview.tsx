"use client";

import { Badge } from "@/components/ui";
import { categoryTone } from "@/lib/palette";
import { CAT_NAMES, type PollRecord } from "@/lib/types";

export function HeroPreview({
  records,
  categories,
}: {
  records: PollRecord[];
  categories: { label: string; value: number; tone: string }[];
}) {
  const max = Math.max(...categories.map((item) => item.value), 1);
  const [lead, ...rest] = records;

  return (
    <div className="hero-stack" aria-label="Snapshot preview from verified mas.gov.sg records">
      <div className="stack-card glass-card">
        <p className="eyebrow">Category mix</p>
        <div className="mini-bars">
          {categories.map((item) => (
            <div className="mini-bar" key={item.label}>
              <span>{item.label}</span>
              <i className={`tone-${item.tone}`} style={{ width: `${(item.value / max) * 100}%` }} />
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>
      {lead ? (
        <article className="stack-card glass-card stack-lead">
          <div className="article-meta">
            <span className={`cat tone-${categoryTone(lead.category)}`}>
              {CAT_NAMES[lead.category] || lead.category}
              {lead.binding_status === "NON_BINDING_CONSULTATION" || lead.category === "consultations" ? " · Non-binding" : ""}
            </span>
            <time dateTime={lead.date || undefined}>{lead.date}</time>
          </div>
          <h2>{lead.title}</h2>
          <Badge status={lead.binding_status} />
        </article>
      ) : null}
      <div className="stack-mini">
        {rest.slice(0, 2).map((record) => (
          <article className="stack-card glass-card" key={`${record.canonical_url}-${record.retrieved_at_sgt}`}>
            <span className={`cat tone-${categoryTone(record.category)}`}>
              {CAT_NAMES[record.category] || record.category}
              {record.binding_status === "NON_BINDING_CONSULTATION" || record.category === "consultations" ? " · Non-binding" : ""}
            </span>
            <p>{record.title}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
