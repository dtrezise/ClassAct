import type { Metadata } from "next";
import Link from "next/link";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { matters } from "@/lib/matters";

export const metadata: Metadata = {
  title: "Public power requires public accountability",
  description:
    "A working civic-accountability prototype for evidence-led, attorney-reviewed public-interest action.",
};

const pathways = [
  {
    number: "01",
    title: "Document",
    body: "Build a source-linked record that separates allegations, filings, findings, defenses, and corrections.",
  },
  {
    number: "02",
    title: "Review",
    body: "Route viable matters through jurisdiction, standing, immunity, deadline, and conflicts gates.",
  },
  {
    number: "03",
    title: "Act",
    body: "Choose a defined Act: follow, share, inform, seek review, stand for screening, or support.",
  },
  {
    number: "04",
    title: "Account",
    body: "Keep a durable public history of sources, procedural events, corrections, and outcomes.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">Civic accountability, built on the record</p>
            <h1>
              Public power requires
              <span> public accountability.</span>
            </h1>
            <p className="hero-deck">
              Class Act turns credible public concerns into structured evidence,
              legally informed pathways, protected ways to act, and transparent
              support.
            </p>
            <div className="hero-actions" aria-label="Primary actions">
              <a className="button button-primary" href="#case-directory">
                Explore Case Files
              </a>
              <Link className="button button-secondary" href="/act">
                Act
              </Link>
            </div>
          </div>
          <aside className="hero-dossier" aria-label="Prototype operating standard">
            <div className="dossier-topline">
              <span>Operating standard</span>
              <span>WORKING / 01</span>
            </div>
            <p className="dossier-kicker">Before a matter can offer an Act</p>
            <ul className="gate-list">
              <li><span aria-hidden="true">✓</span> Stable matter identity</li>
              <li><span aria-hidden="true">✓</span> Primary-source record</li>
              <li><span aria-hidden="true">✓</span> Precise procedural status</li>
              <li><span aria-hidden="true">○</span> Attorney-reviewed legal pathway</li>
              <li><span aria-hidden="true">○</span> Privacy-safe Act and legal effect</li>
            </ul>
            <p className="dossier-note">
              This prototype does not accept evidence, create representation, or
              process money.
            </p>
          </aside>
        </section>

        <section className="principle-band" aria-label="Operating principles">
          <div className="section-shell principle-grid">
            <p><span>Evidence first</span> Every public claim traces to a record.</p>
            <p><span>Counsel led</span> Lawyers control legal judgment and strategy.</p>
            <p><span>People act</span> Every Act is precise, protected, and voluntary.</p>
          </div>
        </section>

        <section className="section-shell directory-section" id="case-directory">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Public accountability archive</p>
              <h2>Read the record, not the rhetoric.</h2>
            </div>
            <p>
              These closed historical demonstrations show how Class Act distinguishes
              an adjudicated class action from a matter blocked by a standing rule.
            </p>
          </div>
          <DirectoryExplorer matters={matters} />
        </section>

        <section className="process-section">
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow eyebrow-light">From concern to accountable action</p>
              <h2>A public-interest pathway with real gates.</h2>
            </div>
            <div className="pathway-grid">
              {pathways.map((pathway) => (
                <article className="pathway-card" key={pathway.number}>
                  <span className="pathway-number">{pathway.number}</span>
                  <h3>{pathway.title}</h3>
                  <p>{pathway.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell trust-section">
          <div className="trust-copy">
            <p className="eyebrow">Designed for consequence</p>
            <h2>Serious allegations require disciplined systems.</h2>
            <p>
              Public pages, internal research, attorney review, and confidential
              intake belong in separate trust zones. The first release makes those
              boundaries visible before sensitive features exist.
            </p>
            <Link className="text-link" href="/methodology">
              Read the methodology <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="trust-matrix" aria-label="Trust zone summary">
            <div><span>Public</span><strong>Sources, status, corrections</strong></div>
            <div><span>Internal</span><strong>Research and review queues</strong></div>
            <div><span>Restricted</span><strong>Conflicts and attorney work</strong></div>
            <div><span>Confidential</span><strong>Future protected intake</strong></div>
          </div>
        </section>

        <section className="cta-section">
          <div className="section-shell cta-inner">
            <div>
              <p className="eyebrow eyebrow-light">No shortcuts to credibility</p>
              <h2>Follow the evidence. Respect the process.</h2>
            </div>
            <Link className="button button-paper" href="/act">
              Act
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
