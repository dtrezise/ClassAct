import type { Metadata } from "next";
import { ReviewQueue } from "@/components/ReviewQueue";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Review portal prototype",
  description: "A synthetic, local-only preview of the Class Act counsel and editorial review queue.",
};

export default function ReviewPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="review-hero section-shell">
          <div><p className="eyebrow">Counsel and editorial portal</p><h1>Human review before public consequence.</h1></div>
          <p>This unauthenticated prototype contains synthetic tasks only. It is not suitable for real submissions, conflicts checks, or attorney work.</p>
        </section>
        <section className="section-shell"><ReviewQueue /></section>
      </main>
      <SiteFooter />
    </>
  );
}
