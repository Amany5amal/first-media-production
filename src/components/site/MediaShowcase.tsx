import { portfolio } from "@/content/projects";
import { Media } from "./MediaPlaceholder";

export function MediaShowcase({ compact = false }: { compact?: boolean }) {
  const images = compact ? portfolio.imagePlaceholders.slice(0, 3) : portfolio.imagePlaceholders;
  return (
    <div className="mt-10">
      <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{portfolio.intro}</p>
      <h3 className="mt-8 text-xl font-semibold">{portfolio.imagesTitle}</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((m, i) => <div key={i} className="aspect-[4/3] overflow-hidden rounded-2xl"><Media item={m} /></div>)}
      </div>
      <h3 className="mt-10 text-xl font-semibold">{portfolio.videosTitle}</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {portfolio.videoPlaceholders.map((m, i) => <div key={i} className="aspect-video overflow-hidden rounded-2xl"><Media item={m} /></div>)}
      </div>
    </div>
  );
}
