import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getMatter, matters } from "@/lib/matters";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return matters.map((matter) => ({ slug: matter.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const matter = getMatter(slug);
  if (!matter) return { title: "Matter not found" };
  return { title: matter.title, description: matter.summary };
}

export default async function MatterPage({ params }: PageProps) {
  const { slug } = await params;
  const matter = getMatter(slug);
  if (!matter) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="case-hero">
          <div className="section-shell">
            <Link className="back-link" href="/#case-directory">← Back to Case Files</Link>
            <div className="case-hero-grid">
              <div>
                <p className="eyebrow eyebrow-light">{matter.eyebrow}</p>
                <h1>{matter.title}</h1>
                <p className="case-summary">{matter.summary}</p>
              </div>
              <aside className="case-identity" aria-label="Matter identity">
                <div><span>Matter ID</span><strong>{matter.id}</strong></div>
                <div><span>Status</span><strong>{matter.status}</strong></div>
                <div><span>Reviewed by</span><strong>{matter.reviewedBy}</strong></div>
                <div><span>Last reviewed</span><strong>{matter.reviewedOn}</strong></div>
              </aside>
            </div>
          </div>
        </section>

        <div className="section-shell case-layout">
          <article className="case-record">
            <section className="record-section">
              <p className="section-index">01 / VERIFIED SUMMARY</p>
              <h2>Why this matter belongs in the archive</h2>
              <p className="lead-copy">{matter.publicSignificance}</p>
              <div className="record-labels" aria-label="Record labels">
                {matter.recordLabels.map((label) => <span key={label}>{label}</span>)}
              </div>
            </section>

            <section className="record-section">
              <p className="section-index">02 / LEGAL PATHWAY</p>
              <h2>What the record shows</h2>
              <dl className="legal-grid">
                <div><dt>Government body</dt><dd>{matter.entity}</dd></div>
                <div><dt>Jurisdiction</dt><dd>{matter.jurisdiction}</dd></div>
                <div><dt>Docket / citation</dt><dd>{matter.docket}</dd></div>
                <div><dt>Legal pathway</dt><dd>{matter.legalPath}</dd></div>
                <div><dt>Standing theory</dt><dd>{matter.standingTheory}</dd></div>
                <div><dt>Relief and disposition</dt><dd>{matter.relief}</dd></div>
                <div><dt>Important deadlines</dt><dd>{matter.deadlines}</dd></div>
              </dl>
            </section>

            <section className="record-section">
              <p className="section-index">03 / PROCEDURAL TIMELINE</p>
              <h2>Material events</h2>
              <ol className="timeline">
                {matter.events.map((event) => (
                  <li key={`${event.date}-${event.label}`}>
                    <div className="timeline-marker" aria-hidden="true" />
                    <div>
                      <span className="timeline-date">{event.date}</span>
                      <h3>{event.label}</h3>
                      <p>{event.description}</p>
                      <span className={`evidence-label evidence-${event.status}`}>{event.status}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="record-section">
              <p className="section-index">04 / BARRIERS AND LIMITS</p>
              <h2>What this file must not overstate</h2>
              <ul className="barrier-list">
                {matter.barriers.map((barrier) => <li key={barrier}>{barrier}</li>)}
              </ul>
              <h3 className="subsection-title">Known defenses and contrary positions</h3>
              <ul className="defense-list">
                {matter.defenses.map((defense) => <li key={defense}>{defense}</li>)}
              </ul>
            </section>

            <section className="record-section">
              <p className="section-index">05 / SOURCE RECORD</p>
              <h2>Official records reviewed</h2>
              <div className="source-list">
                {matter.sources.map((source, index) => (
                  <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                    <span className="source-number">{String(index + 1).padStart(2, "0")}</span>
                    <span><strong>{source.title}</strong><small>{source.publisher} · {source.relationship} · retrieved {source.retrieved}</small></span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
              <h3 className="subsection-title">Revision history</h3>
              <div className="revision-list">
                {matter.revisions.map((revision) => (
                  <div key={`${revision.date}-${revision.event}`}>
                    <span>{revision.date}</span>
                    <p><strong>{revision.event}</strong>{revision.note}</p>
                    <small>{revision.actorRole}</small>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="case-sidebar">
            <div className="sidebar-card participation-card">
              <p className="sidebar-label">Available Acts</p>
              <h2>{matter.participationShort}</h2>
              <p>{matter.participation}</p>
              <Link className="text-link" href="/act">Explore the six Acts →</Link>
            </div>
            <div className="sidebar-card">
              <p className="sidebar-label">Class status</p>
              <p>{matter.classStatus}</p>
            </div>
            <div className="sidebar-card">
              <p className="sidebar-label">Funding status</p>
              <p>{matter.fundingStatus}</p>
            </div>
            <div className="sidebar-card correction-card">
              <p className="sidebar-label">See something wrong?</p>
              <h2>Corrections belong on the record.</h2>
              <p>The live product will preserve the request, review, decision, and revision history.</p>
              <Link className="text-link" href="/methodology#corrections">Review correction standard →</Link>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
