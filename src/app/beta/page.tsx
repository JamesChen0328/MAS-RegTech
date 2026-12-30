import type { Metadata } from "next";
import { BetaForm } from "@/components/BetaForm";
import { FullDisclaimer } from "@/components/FullDisclaimer";

export const metadata: Metadata = {
  title: "Request 14-Day Beta Pilot",
  description:
    "Unpaid design-partner beta for MPI / SPI MLROs and boutique Singapore compliance consultancies. S$0 fees, zero invoicing, zero commercial obligation.",
};

export default function BetaPage() {
  return (
    <main id="main" className="app-main page-enter">
      <header className="product-hero">
        <div className="wrap">
          <p className="eyebrow">Unpaid design-partner beta</p>
          <div className="gold-rule" aria-hidden="true" />
          <h1>Request 14-Day Beta Pilot</h1>
        </div>
      </header>
      <div className="wrap beta-layout">
        <section>
          <p className="eyebrow">Unpaid design-partner beta</p>
          <h1 className="sr-only">Request 14-Day Beta Pilot</h1>
          <p className="lede">
            This hosted demonstration is offered as an unpaid technical design-partner beta for MPI / SPI MLROs and
            boutique Singapore compliance consultancies. The verified pilot pack describes a 14–30 day evaluation window.
          </p>
          <p>
            <strong>Commercial terms:</strong> S$0 fees, zero invoicing, zero commercial obligation.
          </p>
          <h2>Who this beta is for</h2>
          <ul>
            <li>Direct MPI / SPI MLRO and Compliance Officer teams under the Payment Services Act 2019.</li>
            <li>Boutique Singapore compliance consultancies supporting MAS-licensed MPI, SPI, and CMSL clients.</li>
          </ul>
          <h2>What participants receive during the pilot</h2>
          <ul>
            <li>Weekly curated MAS Payment Services Act Regulatory Radar digests and citation-grounded impact memos scoped to licence class (MPI / SPI / DPT).</li>
            <li>Direct product input on memo format, board-pack layout, and priority MAS Notices (PSN01, PSN02, PS-G01, PS-G04, TRM).</li>
            <li>Optional evaluation of a self-hosted policy-mapping workflow using synthetic or redacted abstract SOP excerpts only.</li>
          </ul>
          <h2>Onboarding checklist</h2>
          <ul>
            <li>Confirm licence scope (MPI / SPI / DPT) and priority MAS themes.</li>
            <li>Nominate one internal reviewer (MLRO or Compliance Officer) for weekly pilot memos and feedback.</li>
            <li>Zero sensitive client documents required for the radar and impact-memo evaluation.</li>
          </ul>
          <FullDisclaimer />
        </section>
        <BetaForm />
      </div>
    </main>
  );
}
