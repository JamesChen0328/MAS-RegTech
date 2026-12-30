export const CAT_TONE: Record<string, string> = {
  notices: "emerald",
  circulars: "sapphire",
  guidelines: "sapphire",
  consultations: "gold",
  guidance: "amethyst",
  enforcement: "ruby",
};

export const DOC_TONE: Record<string, string> = {
  Notices: "emerald",
  Circulars: "sapphire",
  Guidelines: "sapphire",
  Consultations: "gold",
  Guidance: "amethyst",
  "Enforcement Actions": "ruby",
};

export function categoryTone(category: string): string {
  return CAT_TONE[category] || "sapphire";
}

export function documentTone(documentType: string): string {
  return DOC_TONE[documentType] || "sapphire";
}
