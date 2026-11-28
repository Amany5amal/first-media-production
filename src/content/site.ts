import type { SiteSettings } from "./types";

// Real contact details and social links are left empty until the company provides them.
export const site: SiteSettings = {
  name: "First Media Production",
  nameAr: "فيرست ميديا للإنتاج",
  tagline: "تنظيم الفعاليات والإعلانات الخارجية في مصر",
  contact: {},
  social: [
    { label: "فيسبوك" },
    { label: "إنستجرام" },
    { label: "لينكدإن" },
    { label: "يوتيوب" },
  ],
};

export const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/services", label: "خدماتنا" },
  { to: "/projects", label: "أعمالنا" },
  { to: "/contact", label: "تواصل معنا" },
] as const;
