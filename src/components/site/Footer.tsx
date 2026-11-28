import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { nav, site, contactCopy } from "@/content/site";
import { services } from "@/content/services";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./Header";

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div><Wordmark light /><p className="mt-4 text-sm leading-7 text-primary-foreground/60">{site.tagline}</p></div>
        <div><h3 className="mb-4 text-sm font-semibold">الصفحات</h3><ul className="space-y-2 text-sm text-primary-foreground/60">
          {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary-foreground">{n.label}</Link></li>)}
        </ul></div>
        <div><h3 className="mb-4 text-sm font-semibold">خدماتنا</h3><ul className="space-y-2 text-sm leading-7 text-primary-foreground/60">
          {services.map((s) => <li key={s.slug}>{s.title}</li>)}
        </ul></div>
        <div><h3 className="mb-4 text-sm font-semibold">{contactCopy.title}</h3><ul className="space-y-3 text-sm text-primary-foreground/80">
          {site.contact.phones.map((p) => <li key={p.number}><a href={p.href} dir="ltr" className="inline-block hover:underline">{p.number}</a></li>)}
        </ul><Button asChild variant="outline" className="mt-5 rounded-full bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><a href={site.contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle />{contactCopy.whatsapp}</a></Button></div>
      </div>
      <div className="container-site border-t border-primary-foreground/10 py-10">
        <h3 className="mb-6 text-sm font-semibold">{contactCopy.branches}</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{site.branches.map((b) => <div key={b.name}><p className="text-sm font-medium">{b.name}</p><p className="mt-2 text-sm leading-7 text-primary-foreground/60">{b.address}</p></div>)}</div>
      </div>
      <div className="border-t border-primary-foreground/10"><div className="container-site py-6 text-xs text-primary-foreground/40">© {site.name}. جميع الحقوق محفوظة.</div></div>
    </footer>
  );
}
