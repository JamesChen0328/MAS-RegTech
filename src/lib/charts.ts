import { CAT_NAMES, type PollRecord } from "@/lib/types";
import { categoryTone } from "@/lib/palette";

export function categorySlices(records: PollRecord[]) {
  const order = ["notices", "consultations", "guidelines", "circulars", "guidance", "enforcement"];
  return order.map((category) => ({
    label: CAT_NAMES[category] || category,
    value: records.filter((record) => record.category === category).length,
    tone: categoryTone(category),
  }));
}

export function monthlyPublicationCounts(records: PollRecord[], end = "2026-12") {
  const counts = new Map<string, number>();
  for (const record of records) {
    const month = record.date?.slice(0, 7);
    if (!month) continue;
    counts.set(month, (counts.get(month) || 0) + 1);
  }

  const dated = [...counts.keys()].sort();
  const start = dated[0] || end;
  const months: { label: string; value: number }[] = [];
  let [year, month] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  while (year < endYear || (year === endYear && month <= endMonth)) {
    const key = `${year}-${String(month).padStart(2, "0")}`;
    months.push({ label: key, value: counts.get(key) || 0 });
    month += 1;
    if (month === 13) {
      month = 1;
      year += 1;
    }
  }
  return months;
}
