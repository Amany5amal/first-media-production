import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/utils";

// Renders real media when a src exists, otherwise a clearly marked temporary placeholder.
export function Media({ item, className, priority }: { item: MediaItem; className?: string; priority?: boolean }) {
  if (item.kind === "image" && item.src) {
    return (
      <img src={item.src} alt={item.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className={cn("h-full w-full object-cover", className)} />
    );
  }
  const label = item.kind === "image" ? item.alt : item.title;
  return (
    <div className={cn("placeholder-surface relative flex h-full w-full items-center justify-center overflow-hidden", className)} role="img" aria-label={`صورة مؤقتة: ${label}`}>
      <div className="text-center">
        <span className="inline-block rounded-full border border-primary-foreground/25 px-3 py-1 text-xs tracking-wide text-primary-foreground/80">
          {item.kind === "video" ? "فيديو مؤقت" : "صورة مؤقتة"}
        </span>
        <p className="mt-2 text-sm text-primary-foreground/60">{label}</p>
      </div>
    </div>
  );
}
