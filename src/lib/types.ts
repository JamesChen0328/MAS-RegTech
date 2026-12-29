export type PollRecord = {
  category: string;
  document_type: string;
  document_id: string | null;
  title: string;
  url: string;
  date: string | null;
  date_label: string | null;
  publication_date: string | null;
  last_revised_date: string | null;
  effective_date: string | null;
  summary: string | null;
  topics: string[];
  relevance: string[];
  instrument_type: string;
  binding_status: string;
  canonical_url: string;
  status: string;
  source_sha256: string;
  canonical_content_sha256: string;
  retrieved_at_sgt: string;
};

export type PollFile = {
  disclaimer: string;
  poll_metadata: {
    generated_at: string;
    record_count: number;
    records_by_document_type: Record<string, number>;
  };
  records: PollRecord[];
};

export type Evidence = {
  snippet_id: string;
  verbatim_text: string;
  source_file: string;
  reference: string;
  verbatim_quote: string;
  source_locator: string;
};

export type Memo = {
  memo_id: string;
  document_id: string | null;
  document_id_note?: string;
  title: string;
  document_type: string;
  official_url: string;
  document_file_url?: string;
  publication_date: string | null;
  last_revised_date: string | null;
  effective_date: string | null;
  effective_date_note?: string;
  applies_to: string[];
  themes: string[];
  source_files: { path: string; url: string; format: string; role: string }[];
  evidence: Evidence[];
  change_summary: Record<string, unknown>;
  board_impact_memo: Record<string, unknown>;
  mlro_action_checklist: {
    action: string;
    owner: string;
    priority: string;
    evidence_artifact: string;
    related_evidence?: string[];
  }[];
  disclaimer: string;
  binding_status: string;
  canonical_url: string;
  source_sha256: string;
  retrieved_at_sgt: string;
};

export type MemosFile = {
  disclaimer: string;
  memos: Memo[];
};

export type MappingRow = {
  mapping_id: string;
  synthetic_policy_id: string;
  synthetic_clause_ref: string;
  mas_memo_id: string;
  mas_document_id: string | null;
  mas_reference: string;
  evidence_snippet_ids: string[];
  gap_status: string;
  gap_rationale: string;
  recommended_policy_update: string;
  audit_log: {
    mlro_reviewer: string | null;
    sign_off_status: string;
    signed_off_at: string | null;
    audit_trail_id: string;
    evidence_notes: string;
  };
  binding_status: string;
  canonical_url: string;
  source_sha256: string;
  retrieved_at_sgt: string;
};

export type MappingFile = {
  synthetic_demo_policy: boolean;
  synthetic_policy_label: string;
  synthetic_internal_policy_checklist: {
    policy_id: string;
    clause_ref: string;
    current_control_text: string;
  }[];
  mappings: MappingRow[];
  sign_off_block: { markdown: string };
};

export const CAT_NAMES: Record<string, string> = {
  notices: "Notices",
  circulars: "Circulars",
  guidelines: "Guidelines",
  consultations: "Consultations",
  guidance: "Guidance",
  enforcement: "Enforcement",
};
