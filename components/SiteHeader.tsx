import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="section-shell header-inner">
        <Link className="brand" href="/" aria-label="Class Act home">
          <span className="brand-mark" aria-hidden="true">CA</span>
          <span className="brand-name">Class Act</span>
        </Link>
        <nav className="primary-nav" aria-label="Primary navigation">
          <Link href="/#case-directory">Case Files</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/act">Act</Link>
          <Link href="/review">Review portal</Link>
        </nav>
        <span className="working-badge">WORKING PROTOTYPE</span>
      </div>
    </header>
  );
}
