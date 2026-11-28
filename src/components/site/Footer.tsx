import { Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { Wordmark } from "./Header";

const pending = "تُضاف قريبًا";

export function Footer() {
  const c = site.contact;
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Wordmark light />
          <p className="mt-4 text-sm leading-7 text-primary-foreground/60">{site.tagline}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">الصفحات</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary-foreground">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">خدماتنا</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            {services.map((s) => <li key={s.slug}>{s.title}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">تواصل معنا</h3>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li>الهاتف: {c.phone ?? pending}</li>
            <li>البريد: {c.email ?? pending}</li>
            <li>العنوان: {c.address ?? pending}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {site.social.map((s) => s.href ? (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-primary-foreground/20 px-3 py-1 text-xs hover:border-accent-purple">{s.label}</a>
            ) : (
              <span key={s.label} className="rounded-full border border-primary-foreground/10 px-3 py-1 text-xs text-primary-foreground/40" title={pending}>{s.label}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-site py-6 text-xs text-primary-foreground/40">© {site.name}. جميع الحقوق محفوظة.</div>
      </div>
    </footer>
  );
}
