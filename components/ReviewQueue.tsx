"use client";

import { useState } from "react";

const sampleItems = [
  { id: "CA-REV-0042", title: "Source relationship review", matter: "CA-MAT-0001", risk: "Public", owner: "Editorial", status: "Ready" },
  { id: "CA-REV-0043", title: "Standing language review", matter: "CA-MAT-0002", risk: "Restricted", owner: "Counsel", status: "Blocked" },
  { id: "CA-REV-0044", title: "Correction workflow rehearsal", matter: "DEMO", risk: "Internal", owner: "Corrections", status: "In review" },
];

export function ReviewQueue() {
  const [active, setActive] = useState(sampleItems[0].id);
  const item = sampleItems.find((candidate) => candidate.id === active) ?? sampleItems[0];

  return (
    <div className="review-shell">
      <aside className="review-list" aria-label="Synthetic review queue">
        <p className="review-kicker">Synthetic queue · 3 items</p>
        {sampleItems.map((candidate) => (
          <button type="button" className={active === candidate.id ? "active" : ""} onClick={() => setActive(candidate.id)} key={candidate.id}>
            <span>{candidate.id}</span><strong>{candidate.title}</strong><small>{candidate.owner} · {candidate.status}</small>
          </button>
        ))}
      </aside>
      <section className="review-detail" aria-live="polite">
        <div className="review-detail-topline"><span>{item.id}</span><span>{item.risk}</span></div>
        <p className="eyebrow">Review task</p>
        <h2>{item.title}</h2>
        <dl>
          <div><dt>Matter</dt><dd>{item.matter}</dd></div>
          <div><dt>Assigned discipline</dt><dd>{item.owner}</dd></div>
          <div><dt>Workflow status</dt><dd>{item.status}</dd></div>
          <div><dt>Data classification</dt><dd>{item.risk}</dd></div>
        </dl>
        <div className="review-checks">
          <label><input type="checkbox" defaultChecked /> Source title and publisher preserved</label>
          <label><input type="checkbox" /> Pinpoint citation verified</label>
          <label><input type="checkbox" /> Known defense or contrary authority recorded</label>
          <label><input type="checkbox" /> Attorney approval recorded where required</label>
        </div>
        <div className="review-warning">
          <strong>Local demonstration only</strong>
          <p>Changes are not saved. Authentication, audit logging, conflicts data, and confidential records are not implemented.</p>
        </div>
      </section>
    </div>
  );
}
