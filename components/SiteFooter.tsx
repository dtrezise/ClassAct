import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">CA</span>
            <span className="brand-name">Class Act</span>
          </div>
          <p>Public power requires public accountability.</p>
        </div>
        <div>
          <h2>Prototype boundaries</h2>
          <p>
            Not a law firm, legal-advice service, claims administrator, or live
            funding platform. No attorney-client relationship is created here.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/methodology">Methodology</Link>
          <Link href="/act">Ways to act</Link>
          <a href="mailto:security@example.invalid">Security placeholder</a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>WORKING — not approved for public launch</span>
        <span>Prototype data only · 2026</span>
      </div>
    </footer>
  );
}
