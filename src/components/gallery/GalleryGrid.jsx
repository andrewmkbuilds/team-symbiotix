import { Image } from "@/components/ui/image";

/**
 * Editorial gallery grid: images are laid out in a deliberate rhythm instead of
 * a wall of identical cards — the first tile, and every ninth after it, takes a
 * large slot.
 */
const SPANS = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "",
  "",
  "",
  "",
  "md:col-span-2",
  "",
  "",
  "",
];

export default function GalleryGrid({ items, onOpen }) {
  return (
    <div className="grid grid-flow-dense auto-rows-[minmax(11rem,auto)] grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpen(item)}
          className={`group relative overflow-hidden rounded-3xl panel text-left lift ${
            SPANS[index % SPANS.length]
          }`}
        >
          <span className="absolute inset-0">
            <Image
              src={item.image_url}
              alt={item.title}
              fittingType="cover"
              className="h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
          </span>

          <span className="relative flex h-full min-h-[11rem] flex-col justify-end p-5">
            <span className="label-mono text-accent">
              {item.is_illustration ? "Concept illustration" : item.category}
            </span>
            <span className="mt-2 block text-display text-base leading-snug text-night-foreground">
              {item.title}
            </span>
            {(item.description || item.caption) && (
              <span className="mt-2 block text-sm leading-relaxed text-night-muted/90 line-clamp-2 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                {item.description || item.caption}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}