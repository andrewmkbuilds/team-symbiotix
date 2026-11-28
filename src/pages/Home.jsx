import { useEntityList } from "@/hooks/useEntityList";
import HomeHero from "@/components/home/HomeHero";
import FllAreasSection from "@/components/home/FllAreasSection";
import FeaturedProject from "@/components/home/FeaturedProject";
import TeamPreview from "@/components/home/TeamPreview";
import JourneyStrip from "@/components/home/JourneyStrip";
import MilestonesSection from "@/components/home/MilestonesSection";
import SponsorCta from "@/components/home/SponsorCta";

export default function Home() {
  const { items: projects } = useEntityList("Project", { status: "published" }, { sort: "order", limit: 3 });
  const { items: team } = useEntityList(
    "TeamMember",
    { status: "published", featured: true },
    { sort: "order", limit: 4 }
  );

  const featured = projects.find((project) => project.featured) || projects[0] || null;

  return (
    <div>
      <HomeHero />
      <FllAreasSection project={featured} />
      <TeamPreview members={team} />
      <FeaturedProject project={featured} />
      <JourneyStrip />
      <MilestonesSection />
      <SponsorCta />
    </div>
  );
}