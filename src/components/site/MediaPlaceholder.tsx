import { Play } from "lucide-react";
import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/utils";

// Renders real media when a src exists, otherwise a clearly marked temporary placeholder.
export function Media({ item, className, priority }: { item: MediaItem; className?: string; priority?: boolean }) {
  if (item.kind === "image" && item.src) {
    return (
      <img src={item.src} alt={item.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className={cn("h-full w-full object-cover", className)} />
    );
  }
  if (item.kind === "video" && item.url) {
    return item.format === "embed"
      ? <iframe src={item.url} title={item.title} loading="lazy" allowFullScreen className={cn("h-full w-full", className)} />
      : <video src={item.url} controls preload="metadata" aria-label={item.title} className={cn("h-full w-full object-contain", className)} />;
  }
  const label = item.kind === "image" ? item.alt : item.title;
  return (
    <div className={cn("placeholder-surface relative flex h-full w-full items-center justify-center overflow-hidden", className)} role="img" aria-label={`${item.kind === "video" ? "فيديو مؤقت" : "صورة مؤقتة"}: ${label}`}>
      <div className="px-4 text-center">
        {item.kind === "video" && <Play aria-hidden className="mx-auto mb-4 size-10 text-primary-foreground/80" />}
        <span className="inline-block rounded-full border border-primary-foreground/25 px-3 py-1 text-xs tracking-wide text-primary-foreground/80">
          {item.kind === "video" ? "فيديو مؤقت" : "صورة مؤقتة"}
        </span>
        <p className="mt-2 text-sm text-primary-foreground/60">{label}</p>
      </div>
    </div>
  );
}
