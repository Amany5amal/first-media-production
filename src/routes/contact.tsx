import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { site, contactCopy } from "@/content/site";
import { quoteWhatsAppUrl } from "@/content/contact";
import { services } from "@/content/services";
import { pageMeta } from "@/content/seo";
import { PageHero } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta(contactCopy.title, contactCopy.intro),
  component: Contact,
});
const field = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden transition focus:border-accent-purple";
function Contact() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.open(quoteWhatsAppUrl({ name: String(data.get("name") ?? ""), phone: String(data.get("phone") ?? ""), service: String(data.get("service") ?? ""), message: String(data.get("message") ?? "") }), "_blank", "noopener,noreferrer");
  }
  return <>
    <PageHero title={contactCopy.title} text={contactCopy.intro} />
    <section className="container-site grid gap-12 py-16 md:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="text-2xl font-bold">{contactCopy.phones}</h2>
        <ul className="mt-6 space-y-4">{site.contact.phones.map((p) => <li key={p.number}><a href={p.href} className="flex items-center gap-3 border-b border-border pb-4 font-latin text-xl"><Phone className="size-5 text-accent-purple" /><span dir="ltr">{p.number}</span></a></li>)}</ul>
        <Button asChild className="mt-6 rounded-full"><a href={site.contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle />{contactCopy.whatsapp}</a></Button>
      </div>
      <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-6 md:p-8">
        <h2 className="text-2xl font-bold">{contactCopy.formTitle}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2 text-sm">{contactCopy.name}<input required name="name" autoComplete="name" className={field} /></label>
          <label className="block space-y-2 text-sm">{contactCopy.phone}<input required name="phone" type="tel" autoComplete="tel" dir="ltr" className={`${field} text-right`} /></label>
        </div>
        <div className="space-y-2 text-sm"><label htmlFor="quote-service" className="block">{contactCopy.service}</label><select id="quote-service" name="service" className={field}>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select></div>
        <label className="block space-y-2 text-sm">{contactCopy.message}<textarea name="message" rows={5} className={field} /></label>
        <Button type="submit" className="h-12 w-full rounded-full"><MessageCircle />{contactCopy.submit}</Button>
        <p className="text-sm leading-7 text-muted-foreground">{contactCopy.formNote}</p>
      </form>
    </section>
    <section className="container-site pb-20">
      <h2 className="mb-8 text-3xl font-bold">{contactCopy.branches}</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{site.branches.map((b) => <article key={b.name} className="border-t border-border py-6"><MapPin className="mb-4 size-5 text-accent-purple" /><h3 className="text-lg font-semibold">{b.name}</h3><p className="mt-3 leading-8 text-muted-foreground">{b.address}</p><Button asChild variant="link" className="mt-3 px-0 text-accent-purple"><a href={site.contact.whatsapp} target="_blank" rel="noreferrer">{contactCopy.whatsapp}</a></Button></article>)}</div>
    </section>
  </>;
}
