import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How Class Act separates sources, allegations, findings, review, and corrections.",
};

const labels = [
  ["Alleged", "Asserted by a party or source; not established by the platform or a court."],
  ["Documented", "Directly supported by an identified record, without implying legal liability."],
  ["Found by a court", "Expressly determined in an identified order, opinion, or judgment."],
  ["Disputed", "A material denial, defense, or contrary record exists and is linked."],
  ["Procedural", "Describes jurisdiction, status, deadline, or disposition rather than factual merit."],
  ["Corrected", "The public record changed, with the prior version and reason preserved."],
];

export default function MethodologyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero section-shell">
          <p className="eyebrow">Public methodology</p>
          <h1>Credibility is a system, not a tone of voice.</h1>
          <p>
            Class Act is designed to show what a source establishes, what remains alleged,
            what a court actually decided, and who reviewed each public update.
          </p>
        </section>

        <section className="section-shell methodology-grid">
          <article>
            <p className="section-index">01 / SOURCE HIERARCHY</p>
            <h2>Start with authoritative records.</h2>
            <ol className="source-hierarchy">
              <li>Law: constitutions, statutes, regulations, ordinances, and rules.</li>
              <li>Adjudication: opinions, orders, judgments, dockets, and authorized notices.</li>
              <li>Oversight: inspectors general, auditors, GAO, ethics, and procurement records.</li>
              <li>Transactions: contracts, spending data, minutes, testimony, and records responses.</li>
              <li>Direct material: authenticated video, audio, transcripts, and correspondence.</li>
              <li>Secondary reporting, clearly attributed and checked against primary material.</li>
            </ol>
          </article>
          <article>
            <p className="section-index">02 / REVIEW GATES</p>
            <h2>A matter changes status only with evidence.</h2>
            <div className="review-gates">
              <span>Source verification</span>
              <span>Jurisdiction and remedy</span>
              <span>Standing and injury</span>
              <span>Immunity and defendants</span>
              <span>Deadlines and exhaustion</span>
              <span>Privacy and retaliation</span>
              <span>Known defenses</span>
              <span>Attorney approval</span>
            </div>
          </article>
        </section>

        <section className="label-section">
          <div className="section-shell">
            <p className="eyebrow eyebrow-light">Controlled editorial language</p>
            <h2>Labels with defined meanings.</h2>
            <div className="label-grid">
              {labels.map(([title, body]) => (
                <article key={title}><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell corrections-section" id="corrections">
          <div>
            <p className="section-index">03 / CORRECTIONS</p>
            <h2>The correction becomes part of the record.</h2>
          </div>
          <div className="correction-steps">
            <p><span>1</span> Receive a specific correction request with a source.</p>
            <p><span>2</span> Preserve the challenged version and assign a reviewer.</p>
            <p><span>3</span> Compare the evidence and seek legal review when required.</p>
            <p><span>4</span> Publish the decision, change, date, and reason.</p>
          </div>
        </section>

        <section className="section-shell disclaimer-panel">
          <strong>Prototype boundary</strong>
          <p>
            No matter in this prototype is accepting evidence or participants. The historical
            demonstrations are educational records and have not received project counsel approval.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
