export function isMasUrl(url: unknown): url is string {
  return typeof url === "string" && /^https:\/\/(www\.)?mas\.gov\.sg\//.test(url);
}
