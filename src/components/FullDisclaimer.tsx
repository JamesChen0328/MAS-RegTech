import { FULL_DISCLAIMER_BODY, FULL_DISCLAIMER_HEADING } from "@/lib/copy";

export function FullDisclaimer() {
  return (
    <aside className="full-banner" role="note">
      <strong className="notice-title">{FULL_DISCLAIMER_HEADING}</strong>
      <p>{FULL_DISCLAIMER_BODY}</p>
    </aside>
  );
}
