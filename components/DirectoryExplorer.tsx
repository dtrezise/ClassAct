"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Matter } from "@/lib/matters";

export function DirectoryExplorer({ matters }: { matters: Matter[] }) {
  const [query, setQuery] = useState("");
  const [pathway, setPathway] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return matters.filter((matter) => {
      const matchesQuery =
        !normalized ||
        [matter.title, matter.summary, matter.entity, matter.legalPath]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      const matchesPathway = pathway === "all" || matter.pathwayKey === pathway;
      return matchesQuery && matchesPathway;
    });
  }, [matters, pathway, query]);

  return (
    <div className="directory-explorer">
      <div className="directory-tools">
        <label className="search-field">
          <span>Search the archive</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search matter, entity, or legal path"
          />
        </label>
        <label className="filter-field">
          <span>Legal pathway</span>
          <select value={pathway} onChange={(event) => setPathway(event.target.value)}>
            <option value="all">All pathways</option>
            <option value="class-action">Class action</option>
            <option value="civil-rights">Civil rights / injunction</option>
          </select>
        </label>
      </div>

      <p className="results-count" role="status" aria-live="polite">
        {filtered.length} demonstration {filtered.length === 1 ? "matter" : "matters"}
      </p>

      <div className="matter-grid">
        {filtered.map((matter) => (
          <article className="matter-card" key={matter.id}>
            <div className="matter-card-topline">
              <span className="matter-id">{matter.id}</span>
              <span className={`status-pill status-${matter.statusTone}`}>{matter.status}</span>
            </div>
            <p className="matter-pathway">{matter.legalPath}</p>
            <h3>{matter.title}</h3>
            <p>{matter.summary}</p>
            <dl className="matter-facts">
              <div><dt>Government body</dt><dd>{matter.entity}</dd></div>
              <div><dt>Class status</dt><dd>{matter.classStatusShort}</dd></div>
              <div><dt>Available Acts</dt><dd>{matter.participationShort}</dd></div>
            </dl>
            <Link className="card-link" href={`/matters/${matter.slug}`}>
              Read Case File <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <h3>No demonstration matters match.</h3>
          <p>Try a broader term or select all pathways.</p>
        </div>
      )}
    </div>
  );
}
