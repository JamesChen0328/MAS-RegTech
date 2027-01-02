import Link from "next/link";
import { COMPACT_DISCLAIMER } from "@/lib/copy";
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
          <h2>Product</h2>
          <ul>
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
          <h2>Insights</h2>
          <ul>
            <li>
              <Link href="/insights">Snapshot charts</Link>
            </li>
            <li>
              <Link href="/how-it-works">How it works</Link>
            </li>
            <li>
              <Link href="/methodology">Methodology and sources</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Beta programme</h2>
          <ul>
            <li>
              <Link href="/beta">Request unpaid access</Link>
            </li>
            <li>S$0 fees, zero invoicing, zero commercial obligation</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p className="compact-foot">{COMPACT_DISCLAIMER}</p>
        <p className="footer-credit">Built by James Chen</p>
      </div>
    </footer>
  );
}
