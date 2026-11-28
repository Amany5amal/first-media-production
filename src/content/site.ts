import type { SiteSettings } from "./types";
import logo from "@/assets/first-media-logo.png.asset.json";

// Official company information; no unconfirmed email or social accounts.
export const site: SiteSettings = {
  name: "First Media Production",
  nameAr: "فيرست ميديا للإنتاج",
  tagline: "الإنتاج الإعلامي وتنظيم الفعاليات في مصر",
  logo: { src: logo.url, alt: "First Media Production — فيرست ميديا للإنتاج" },
  contact: {
    phones: [
      { number: "01000153450", href: "tel:+201000153450" },
      { number: "01100016200", href: "tel:+201100016200" },
      { number: "01030001178", href: "tel:+201030001178" },
    ],
    whatsapp: "https://wa.me/201100016200",
    whatsappNumber: "01100016200",
  },
  branches: [
    { name: "القاهرة – التجمع الخامس", address: "شارع التسعين الجنوبي – مجمع البنوك." },
    { name: "الجيزة – الشيخ زايد", address: "شارع الفيروز الرئيسي – المجاورة الأولى." },
    { name: "الجيزة – المهندسين", address: "تقاطع شارع السودان مع شارع جامعة الدول العربية." },
    { name: "أسيوط", address: "شارع محمود رشوان – بجوار مستشفى الحياة." },
    { name: "الإسكندرية – سيدي جابر", address: "الكورنيش – أمام سيتي ووك." },
  ],
  social: [],
};

export const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/services", label: "خدماتنا" },
  { to: "/projects", label: "أعمالنا" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export const contactCopy = {
  title: "تواصل معنا",
  intro: "أخبرنا عن فكرتك، سواء كانت فعالية أو افتتاحًا أو إعلانًا، لنتحدث عن تفاصيلها.",
  phones: "اتصل بنا",
  whatsapp: "تواصل عبر واتساب",
  branches: "فروعنا",
  formTitle: "اطلب عرض سعر",
  name: "الاسم",
  phone: "رقم الهاتف",
  service: "الخدمة المطلوبة",
  message: "تفاصيل الطلب",
  submit: "متابعة عبر واتساب",
  formNote: "سيُفتح واتساب برسالتك؛ يُرسل الطلب عند تأكيد الإرسال هناك.",
};
