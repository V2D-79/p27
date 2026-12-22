import { Handshake } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FeaturedSponsors, SponsorGrid } from "@/components/sponsors/SponsorCards";
import { SPONSORS } from "@/data/sponsors";

export function Sponsors() {
  const featured = SPONSORS.filter((s) => s.tier === "featured");
  const partners = SPONSORS.filter((s) => s.tier === "partner");

  return (
    <>
      <PageHeader
        icon={Handshake}
        eyebrow="Partners"
        title="Sponsors"
        description="[Sponsors Page Description — placeholder copy thanking and introducing the festival sponsors goes here.]"
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured"
            title="Featured Sponsors"
            align="left"
            description="[Featured Sponsors Description — placeholder copy about headline sponsors goes here.]"
          />
          <FeaturedSponsors sponsors={featured} />

          <div className="section-divider" />

          <SectionHeading
            eyebrow="Partners"
            title="Partner Sponsors"
            align="left"
            description="[Partner Sponsors Description — placeholder copy about supporting partners goes here.]"
          />
          <SponsorGrid sponsors={partners} />
        </div>
      </section>
    </>
  );
}
