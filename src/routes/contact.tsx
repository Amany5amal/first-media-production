import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { pageMeta } from "@/content/seo";
import { PageHero } from "@/components/site/Blocks";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("تواصل معنا", "تواصل مع فيرست ميديا للإنتاج واطلب عرض سعر لفعاليتك أو حملتك الإعلانية."),
  component: Contact,
});

const field = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden transition focus:border-accent-purple";

function Contact() {
  const [sent, setSent] = useState(false);
  const c = site.contact;
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <>
      <PageHero title="تواصل معنا" text="أخبرنا عن فعاليتك أو حملتك القادمة وسنعود إليك بعرض مناسب." />
      <section className="container-site grid gap-12 py-24 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">بيانات التواصل</h2>
          {[["الهاتف", c.phone], ["البريد الإلكتروني", c.email], ["العنوان", c.address]].map(([k, v]) => (
            <div key={k} className="border-b border-border pb-4">
              <p className="text-sm text-muted-foreground">{k}</p>
              <p className="mt-1 font-medium">{v ?? "تُضاف قريبًا"}</p>
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm">الاسم<input required name="name" className={field} /></label>
            <label className="space-y-2 text-sm">رقم الهاتف<input required name="phone" type="tel" dir="ltr" className={`${field} text-right`} /></label>
          </div>
          <label className="block space-y-2 text-sm">الخدمة المطلوبة
            <select name="service" className={field}>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select>
          </label>
          <label className="block space-y-2 text-sm">تفاصيل الطلب<textarea name="message" rows={5} className={field} /></label>
          <button className="w-full rounded-full bg-primary py-3.5 font-semibold text-primary-foreground transition hover:opacity-90">إرسال الطلب</button>
          {sent && <p role="status" className="text-sm text-muted-foreground">شكرًا لك. استقبال الطلبات سيتم تفعيله قريبًا؛ يرجى التواصل عبر الهاتف حاليًا.</p>}
        </form>
      </section>
    </>
  );
}
