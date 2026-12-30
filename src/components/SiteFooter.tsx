import Link from "next/link";
import { COMPACT_DISCLAIMER } from "@/lib/copy";
import { FullDisclaimer } from "@/components/FullDisclaimer";
import { Wordmark } from "@/components/Wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Wordmark tone="light" />
          <p className="footer-lead">
            Regulatory intelligence for MAS-licensed payment institutions and the Singapore compliance practices that
            support them.
          </p>
        </div>
        <div>
          <h2>Sitemap</h2>
          <ul>
            <li>
              <Link href="/">Overview</Link>
            </li>
            <li>
              <Link href="/radar">MAS Radar</Link>
            </li>
            <li>
              <Link href="/memos">Impact Memos</Link>
            </li>
            <li>
              <Link href="/mapping">Policy-Mapping</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Beta programme</h2>
          <ul>
            <li>
              <Link href="/beta">Request unpaid design-partner access</Link>
            </li>
            <li>S$0 fees, zero invoicing, zero commercial obligation</li>
          </ul>
        </div>
        <div>
          <h2>Data sources</h2>
          <ul>
            <li>
              Official publications on{" "}
              <a href="https://www.mas.gov.sg/" target="_blank" rel="noopener noreferrer">
                mas.gov.sg
              </a>
            </li>
            <li>Verified snapshot retrieved 27 December 2026 (SGT)</li>
            <li>Policy matrix labelled SYNTHETIC DEMO POLICY</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p className="compact-foot">{COMPACT_DISCLAIMER}</p>
        <FullDisclaimer />
      </div>
    </footer>
  );
}
