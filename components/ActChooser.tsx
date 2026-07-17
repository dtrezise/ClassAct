"use client";

import { useState } from "react";

const acts = {
  follow: {
    number: "01",
    tab: "Follow",
    title: "Follow the record",
    text: "Receive verified public updates after a future notification system passes privacy review.",
    checklist: [
      "No case membership or legal screening",
      "Updates must distinguish allegations from findings",
      "Unsubscribe and deletion controls required",
    ],
  },
  share: {
    number: "02",
    tab: "Share",
    title: "Share the record",
    text: "Point others to a verified public Case File without turning unreviewed claims into campaign copy.",
    checklist: [
      "Share the source-linked page, not a promised outcome",
      "Do not expose confidential or identifying information",
      "Corrections travel with the public record",
    ],
  },
  inform: {
    number: "03",
    tab: "Inform",
    title: "Inform the record",
    text: "A future protected channel may accept relevant information after retention, privilege, security, and retaliation safeguards are approved.",
    checklist: [
      "No classified or unlawfully obtained material",
      "An Act to Inform does not create representation",
      "Public and confidential systems remain separate",
    ],
  },
  review: {
    number: "04",
    tab: "Seek Review",
    title: "Seek attorney review",
    text: "A future counsel-controlled workflow may assess injury, jurisdiction, deadlines, conflicts, and possible eligibility.",
    checklist: [
      "Counsel must approve intake language",
      "A conflicts check precedes any engagement",
      "Eligibility and representation are never guaranteed",
    ],
  },
  stand: {
    number: "05",
    tab: "Stand",
    title: "Stand for screening",
    text: "A directly affected person may someday ask counsel to evaluate whether they could serve as a plaintiff or class representative.",
    checklist: [
      "There is no self-enrollment as a plaintiff",
      "Standing, typicality, adequacy, conflicts, and duties require review",
      "Only counsel can offer an engagement",
    ],
  },
  support: {
    number: "06",
    tab: "Support",
    title: "Support the work",
    text: "A future non-binding signal may measure interest in funding or expert help without taking money or promising that a campaign will open.",
    checklist: [
      "No payment is collected in this prototype",
      "No tax deduction or recovery is promised",
      "Supporters never direct legal strategy",
    ],
  },
};

type ActKey = keyof typeof acts;

export function ActChooser() {
  const [selected, setSelected] = useState<ActKey>("follow");
  const [acknowledged, setAcknowledged] = useState(false);
  const act = acts[selected];

  return (
    <div className="act-chooser">
      <div className="act-tabs" role="tablist" aria-label="Ways to act">
        {(Object.keys(acts) as ActKey[]).map((key) => (
          <button
            type="button"
            id={`act-tab-${key}`}
            role="tab"
            aria-controls={`act-panel-${key}`}
            aria-selected={selected === key}
            className={selected === key ? "active" : ""}
            onClick={() => {
              setSelected(key);
              setAcknowledged(false);
            }}
            key={key}
          >
            <span>Act {acts[key].number}</span>
            <strong>{acts[key].tab}</strong>
          </button>
        ))}
      </div>
      <section
        className="prototype-panel"
        id={`act-panel-${selected}`}
        role="tabpanel"
        aria-labelledby={`act-tab-${selected}`}
      >
        <div>
          <p className="prototype-label">Act {act.number} · interaction preview</p>
          <h2>{act.title}</h2>
          <p>{act.text}</p>
          <ul>{act.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="prototype-form" aria-label={`${act.title} preview`}>
          <label>
            Matter
            <select disabled><option>Select an eligible matter</option></select>
          </label>
          <label className="prototype-check">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(event) => setAcknowledged(event.target.checked)}
            />
            <span>I understand this Act is a preview and creates no legal status.</span>
          </label>
          <button
            type="button"
            className="button button-primary"
            disabled={!acknowledged}
            onClick={() => setAcknowledged(false)}
          >
            Preview this Act
          </button>
          <small>No personal information, evidence, payment, or contact detail can be entered.</small>
        </div>
      </section>
    </div>
  );
}
