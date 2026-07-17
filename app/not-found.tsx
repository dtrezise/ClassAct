import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="simple-page section-shell">
        <p className="eyebrow">Record not found</p>
        <h1>This Case File is not in the public archive.</h1>
        <p>It may be private, withdrawn, corrected, or unavailable.</p>
        <Link className="button button-primary" href="/#case-directory">Return to Case Files</Link>
      </main>
      <SiteFooter />
    </>
  );
}
