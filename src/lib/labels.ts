export const BINDING_LABELS: Record<string, string> = {
  BINDING: "Binding",
  GUIDANCE: "Guidance",
  NON_BINDING_CONSULTATION: "Non-binding consultation",
  ENFORCEMENT_RECORD: "Enforcement record",
};

export const GAP_LABELS: Record<string, string> = {
  GAP_IDENTIFIED: "Gap identified",
  REVIEW_REQUIRED: "Review required",
  PARTIAL_ALIGNMENT: "Partial alignment",
};

export const SIGNOFF_LABELS: Record<string, string> = {
  PENDING_MLRO_REVIEW: "Pending MLRO review",
};

export function bindingLabel(status: string): string {
  return BINDING_LABELS[status] || status;
}

export function gapLabel(status: string): string {
  return GAP_LABELS[status] || status;
}

export function signOffLabel(status: string): string {
  return SIGNOFF_LABELS[status] || status;
}
