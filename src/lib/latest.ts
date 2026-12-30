import type { PollRecord } from "@/lib/types";

export function latestDatedRecords(records: PollRecord[], limit = 8): PollRecord[] {
  return [...records]
    .filter((record) => Boolean(record.date))
    .sort((a, b) => {
      const byDate = (b.date || "").localeCompare(a.date || "");
      if (byDate !== 0) return byDate;
      return (b.retrieved_at_sgt || "").localeCompare(a.retrieved_at_sgt || "");
    })
    .slice(0, limit);
}

export function snapshotDayLabel(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = months[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}
