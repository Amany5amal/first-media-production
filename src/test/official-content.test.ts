import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { quoteWhatsAppUrl } from "@/content/contact";

describe("Official company facts", () => {
  it("uses all three official phones and their international dial links", () => {
    expect(site.contact.phones).toEqual([
      { number: "01000153450", href: "tel:+201000153450" },
      { number: "01100016200", href: "tel:+201100016200" },
      { number: "01030001178", href: "tel:+201030001178" },
    ]);
  });
  it("uses the official WhatsApp conversation", () => {
    expect(site.contact.whatsappNumber).toBe("01100016200");
    expect(site.contact.whatsapp).toBe("https://wa.me/201100016200");
  });
  it("preserves the five official branch addresses", () => {
    expect(site.branches).toEqual([
      { name: "القاهرة – التجمع الخامس", address: "شارع التسعين الجنوبي – مجمع البنوك." },
      { name: "الجيزة – الشيخ زايد", address: "شارع الفيروز الرئيسي – المجاورة الأولى." },
      { name: "الجيزة – المهندسين", address: "تقاطع شارع السودان مع شارع جامعة الدول العربية." },
      { name: "أسيوط", address: "شارع محمود رشوان – بجوار مستشفى الحياة." },
      { name: "الإسكندرية – سيدي جابر", address: "الكورنيش – أمام سيتي ووك." },
    ]);
  });
  it("offers only the five approved service categories", () => {
    expect(services.map((s) => s.slug)).toEqual(["events", "openings", "commercial-filming", "events-conferences", "outdoor"]);
  });
  it("does not publish fictional portfolio projects", () => {
    expect(projects).toEqual([]);
  });
  it("passes the visitor request to the official WhatsApp number without losing input", () => {
    const request = { name: "أماني", phone: "01012345678", service: "تنظيم الافتتاحات", message: "افتتاح & تفاصيل\nموعد قريب" };
    const url = new URL(quoteWhatsAppUrl(request));
    expect(url.origin + url.pathname).toBe("https://wa.me/201100016200");
    const text = url.searchParams.get("text");
    for (const value of Object.values(request)) expect(text).toContain(value);
  });
});
