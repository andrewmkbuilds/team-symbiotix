import { useState } from "react";
import { Camera } from "lucide-react";
import PageHero from "@/components/PageHero";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import Reveal from "@/components/ui/Reveal";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import { useEntityList } from "@/hooks/useEntityList";

const CATEGORIES = [
  "All",
  "Research & Laboratory",
  "Prototyping",
  "Team Activities",
  "Competitions & Events",
  "Presentations",
  "Behind the Scenes",
];

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const { items: images, loading } = useEntityList(
    "GalleryItem",
    { status: "published" },
    { sort: "order", limit: 60 }
  );

  const filtered = category === "All" ? images : images.filter((item) => item.category === category);
  const active = activeIndex === null ? null : filtered[activeIndex] || null;
  const step = (delta) =>
    setActiveIndex((current) => {
      if (current === null || filtered.length === 0) return current;
      return (current + delta + filtered.length) % filtered.length;
    });

  return (
    <div>
      <PageHero
        label="Gallery"
        title="Inside the team"
      />

      <section className="section">
        <div className="shell">
          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCategory(item);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    category === item
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:border-brand-teal/50 hover:text-primary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-12">
            {loading ? (
              <LoadingState label="Loading gallery…" />
            ) : filtered.length === 0 ? (
              <EmptyState
                icon={Camera}
                title={images.length === 0 ? "No images published yet" : "No images in this category"}
                message={
                  images.length === 0
                    ? "Images appear here once the team uploads them."
                    : "Try another category."
                }
              />
            ) : (
              <GalleryGrid items={filtered} onOpen={(item) => setActiveIndex(filtered.indexOf(item))} />
            )}
          </div>
        </div>
      </section>

      <GalleryLightbox
        item={active}
        onClose={() => setActiveIndex(null)}
        onNext={() => step(1)}
        onPrevious={() => step(-1)}
      />
    </div>
  );
}