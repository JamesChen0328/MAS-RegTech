"use client";

import dynamic from "next/dynamic";

const SnapshotCharts = dynamic(() => import("@/components/SnapshotCharts").then((mod) => mod.SnapshotCharts), {
  ssr: true,
  loading: () => <p className="chart-note">Loading snapshot charts…</p>,
});

export function LazyCharts(props: {
  categories: { label: string; value: number; tone: string }[];
  months: { label: string; value: number }[];
  total: number;
}) {
  return <SnapshotCharts {...props} />;
}
