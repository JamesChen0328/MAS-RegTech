"use client";

import { useEffect, useState } from "react";

type Slice = { label: string; value: number; tone: string };
type Point = { label: string; value: number };

const TONE_COLOR: Record<string, string> = {
  emerald: "#1fbf8a",
  sapphire: "#8cbcff",
  gold: "#e0b84d",
  amethyst: "#b48cff",
  ruby: "#ff9aa6",
};

export function SnapshotCharts({
  categories,
  months,
  total,
}: {
  categories: Slice[];
  months: Point[];
  total: number;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const maxMonth = Math.max(...months.map((point) => point.value), 1);
  const width = 520;
  const height = 148;
  const padX = 18;
  const padY = 18;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const points = months.map((point, index) => {
    const x = padX + (months.length === 1 ? innerW / 2 : (index / (months.length - 1)) * innerW);
    const y = padY + innerH - (point.value / maxMonth) * innerH;
    return { ...point, x, y };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <div className="chart-grid">
      <article className="chart-card glass-card">
        <p className="eyebrow">Records by category</p>
        <h3>Snapshot composition</h3>
        <div className="donut-wrap">
          <svg className="donut" viewBox="0 0 140 140" role="img" aria-label={`Donut chart of ${total} snapshot records by category`}>
            <circle cx="70" cy="70" r={radius} className="donut-track" />
            {categories.map((slice) => {
              const length = (slice.value / total) * circumference;
              const dash = `${ready ? length : 0} ${circumference}`;
              const circle = (
                <circle
                  key={slice.label}
                  cx="70"
                  cy="70"
                  r={radius}
                  className="donut-slice"
                  stroke={TONE_COLOR[slice.tone]}
                  strokeDasharray={dash}
                  strokeDashoffset={-offset}
                />
              );
              offset += length;
              return circle;
            })}
            <text x="70" y="66" textAnchor="middle" className="donut-total">
              {total}
            </text>
            <text x="70" y="84" textAnchor="middle" className="donut-caption">
              records
            </text>
          </svg>
          <ul className="chart-legend">
            {categories.map((slice) => (
              <li key={slice.label}>
                <span className={`legend-swatch tone-${slice.tone}`} />
                <span>{slice.label}</span>
                <strong>{slice.value}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="bar-list" aria-hidden="true">
          {categories.map((slice) => (
            <div className="bar-row" key={`bar-${slice.label}`}>
              <span>{slice.label}</span>
              <div className="bar-track">
                <div
                  className={`bar-fill tone-${slice.tone}`}
                  style={{ width: ready ? `${(slice.value / total) * 100}%` : "0%" }}
                />
              </div>
              <strong>{slice.value}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="chart-card glass-card">
        <p className="eyebrow">Publications by month</p>
        <h3>Snapshot timeline by month</h3>
        <p className="chart-note">
          Monthly counts use each record’s publication, revision, or issue date from the 27 Dec 2026 snapshot.
        </p>
        <svg className="sparkline" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sparkline of snapshot publications by month">
          <polyline className="spark-line" points={line} />
          {points.map((point) => (
            <circle key={point.label} className="spark-dot" cx={point.x} cy={point.y} r={point.value > 0 ? 3.2 : 1.6} />
          ))}
        </svg>
        <ol className="spark-table">
          {months
            .filter((point) => point.value > 0)
            .map((point) => (
              <li key={point.label}>
                <span>{point.label}</span>
                <strong>{point.value}</strong>
              </li>
            ))}
        </ol>
      </article>
    </div>
  );
}
