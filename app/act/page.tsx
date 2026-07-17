import type { Metadata } from "next";
import { ActChooser } from "@/components/ActChooser";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Act",
  description: "Explore six clearly defined ways to act with Class Act.",
};

export default function ActPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero section-shell">
          <p className="eyebrow">Act</p>
          <h1>There is more than one way to act.</h1>
          <p>
            Class Act replaces the vague invitation to “join” with six defined Acts.
            Each has its own purpose, legal effect, safeguards, and availability.
          </p>
        </section>
        <section className="section-shell">
          <div className="safety-banner" role="note">
            <strong>Prototype safety boundary</strong>
            <span>All six Acts are previews. This local build accepts no evidence, personal data, applications, pledges, or money.</span>
          </div>
          <ActChooser />
        </section>
        <section className="section-shell never-means">
          <div><p className="section-index">WHAT AN ACT NEVER MEANS</p><h2>Action is not legal status.</h2></div>
          <ul>
            <li>An Act does not automatically make someone a client, claimant, plaintiff, or class member.</li>
            <li>An Act does not guarantee standing, eligibility, representation, filing, certification, or recovery.</li>
            <li>An Act does not authorize the platform to publish sensitive or identifying information.</li>
            <li>Only authorized counsel or a court-appointed administrator can give case-specific legal instructions.</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
