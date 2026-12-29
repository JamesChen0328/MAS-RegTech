import { readFile } from "node:fs/promises";
import path from "node:path";
import type { MappingFile, MemosFile, PollFile } from "@/lib/types";

async function loadJson<T>(filename: string): Promise<T> {
  const filePath = path.join(process.cwd(), "data", filename);
  return JSON.parse(await readFile(filePath, "utf8")) as T;
}

export async function loadDemoData() {
  const [poll, memosFile, mapping] = await Promise.all([
    loadJson<PollFile>("live_poll_sample.json"),
    loadJson<MemosFile>("sample_impact_memos.json"),
    loadJson<MappingFile>("sample_policy_mapping.json"),
  ]);
  return { poll, memosFile, mapping };
}
