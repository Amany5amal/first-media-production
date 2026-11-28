// Content shapes mirror the future admin-managed tables (services, projects, site_settings).
export type MediaItem =
  | { kind: "image"; src?: string; alt: string }
  | { kind: "video"; url?: string; title: string; format?: "file" | "embed" };

export interface Service {
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  points: string[];
  cover: MediaItem;
}

export interface ProjectCategory {
  slug: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  isPlaceholder: boolean;
  cover: MediaItem;
  gallery: MediaItem[];
  videos: MediaItem[];
}

export interface SiteSettings {
  name: string;
  nameAr: string;
  tagline: string;
  logo: { src: string; alt: string };
  contact: { phones: { number: string; href: string }[]; whatsapp: string; whatsappNumber: string; email?: string };
  branches: { name: string; address: string }[];
  social: { label: string; href?: string }[];
}
