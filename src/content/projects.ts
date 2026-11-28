import type { MediaItem, Project, ProjectCategory } from "./types";
import { services } from "./services";

export const categories: ProjectCategory[] = services.map(({ slug, title }) => ({ slug, label: title }));
// Only verified company projects belong here; empty until real media is provided.
export const projects: Project[] = [];
export const categoryLabel = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? "";
export const portfolio = {
  title: "أعمالنا",
  intro: "ستُضاف صور وفيديوهات أعمال فيرست ميديا للإنتاج قريبًا. المساحات المعروضة حاليًا مؤقتة وليست مشاريع للشركة.",
  imagesTitle: "معرض الصور",
  videosTitle: "معرض الفيديوهات",
  all: "الكل",
  imagePlaceholders: services.map((s): MediaItem => ({ kind: "image", alt: s.title })),
  videoPlaceholders: [
    { kind: "video", title: "الحفلات والفعاليات" },
    { kind: "video", title: "تصوير الإعلانات" },
  ] satisfies MediaItem[],
  missingTitle: "المشروع غير موجود",
  missingText: "لم يُنشر هذا المشروع. يمكنك العودة إلى صفحة الأعمال.",
  back: "العودة إلى الأعمال",
};
