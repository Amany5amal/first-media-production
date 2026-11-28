import type { Project, ProjectCategory } from "./types";

export const categories: ProjectCategory[] = [
  { slug: "openings", label: "افتتاحات" },
  { slug: "events-conferences", label: "فعاليات ومؤتمرات" },
  { slug: "outdoor", label: "إعلانات خارجية" },
  { slug: "brand-activations", label: "فعاليات الشركات" },
];

// Temporary sample entries (isPlaceholder) — replaced by real projects from the dashboard.
const make = (n: number, category: string): Project => ({
  slug: `sample-${n}`,
  title: `مشروع نموذجي ${n}`,
  category,
  summary: "وصف مؤقت للمشروع. سيتم استبداله بالتفاصيل والصور الحقيقية عند رفعها.",
  isPlaceholder: true,
  cover: { kind: "image", alt: `غلاف المشروع ${n}` },
  gallery: [1, 2, 3, 4].map((i) => ({ kind: "image" as const, alt: `صورة ${i}` })),
  videos: [{ kind: "video", title: "فيديو المشروع" }],
});

export const projects: Project[] = [
  make(1, "openings"),
  make(2, "events-conferences"),
  make(3, "outdoor"),
  make(4, "brand-activations"),
  make(5, "events-conferences"),
  make(6, "outdoor"),
];

export const categoryLabel = (slug: string) => categories.find((c) => c.slug === slug)?.label ?? "";
