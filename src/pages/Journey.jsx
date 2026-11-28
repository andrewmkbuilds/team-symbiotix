import PageHero from "@/components/PageHero";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import JourneyGallery from "@/components/sections/JourneyGallery";
import { SEASON_MILESTONES } from "@/lib/journeyMilestones";

export default function Journey() {
  return (
    <div>
      <PageHero
        label="Our Journey"
        title="Our season so far"
      />
      <JourneyTimeline milestones={SEASON_MILESTONES} />
      <JourneyGallery />
    </div>
  );
}