import { createFileRoute } from "@tanstack/react-router";
import { PageShell, pageHead } from "@/components/site/PageShell";
import { PageHero, SectionHeader } from "@/components/site/primitives";
import { IndustryCards } from "@/components/site/IndustryCards";
import { AudienceGrid } from "@/components/site/AudienceGrid";

export const Route = createFileRoute("/industries")({
  head: pageHead(
    "Industries",
    "Syntrixa360 is built for wholesale, export, manufacturing and trading businesses with complex B2B sales cycles.",
  ),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Industries"
        title="Built for Businesses"
        highlight="That Sell to Businesses."
        subtitle="Complex sales cycles, many customers, repeat orders and active follow-ups — Syntrixa360 is designed for exactly this."
      />
      <section className="section-y">
        <div className="container-page">
          <div>
            <IndustryCards />
          </div>
        </div>
      </section>
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeader
            eyebrow="Who Is It For"
            title="Who Is It For?"
            subtitle="If you sell, follow up and build relationships, Syntrixa360 is for you."
          />
          <div className="mt-12">
            <AudienceGrid />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
