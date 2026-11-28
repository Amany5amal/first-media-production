import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { nav, site, contactCopy } from "@/content/site";
import { Button } from "@/components/ui/button";

export function Wordmark({ light }: { light?: boolean }) {
  return (
    <Link to="/" className={`block shrink-0 ${light ? "w-56" : "w-40 lg:w-48"}`} aria-label={site.nameAr}>
      <img src={site.logo.src} alt={site.logo.alt} className="aspect-[16/9] w-full object-contain" />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const phone = site.contact.phones[0];
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-site flex h-24 items-center justify-between gap-4">
        <Wordmark />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="القائمة الرئيسية">
          {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:font-semibold data-[status=active]:text-foreground">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          {phone && <Button asChild variant="ghost" className="hidden xl:inline-flex"><a href={phone.href}><Phone /><span dir="ltr">{phone.number}</span></a></Button>}
          <Button asChild className="rounded-full" aria-label={contactCopy.whatsapp}><a href={site.contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><span className="hidden sm:inline">واتساب</span></a></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label="القائمة" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && <nav className="border-t border-border bg-background lg:hidden" aria-label="قائمة الهاتف"><div className="container-site flex flex-col py-4">
        {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-base">{n.label}</Link>)}
        {site.contact.phones.map((p) => <a key={p.number} href={p.href} className="py-2 text-sm"><span dir="ltr">{p.number}</span></a>)}
      </div></nav>}
    </header>
  );
}
