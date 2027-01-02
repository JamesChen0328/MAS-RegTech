import { FULL_DISCLAIMER_BODY, FULL_DISCLAIMER_HEADING } from "@/lib/copy";

function DisclaimerBody() {
  const marker = "`mas.gov.sg`";
  const index = FULL_DISCLAIMER_BODY.indexOf(marker);
  if (index === -1) return <p>{FULL_DISCLAIMER_BODY}</p>;
  return (
    <p>
      {FULL_DISCLAIMER_BODY.slice(0, index)}
      <code>mas.gov.sg</code>
      {FULL_DISCLAIMER_BODY.slice(index + marker.length)}
    </p>
  );
}

export function FullDisclaimer() {
  return (
    <details className="full-banner">
      <summary className="notice-title">{FULL_DISCLAIMER_HEADING}</summary>
      <div className="full-banner-body" role="note">
        <DisclaimerBody />
      </div>
    </details>
  );
}
