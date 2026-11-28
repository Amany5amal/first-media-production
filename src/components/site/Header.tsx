import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";

// Text wordmark only — the authentic logo will replace it; never redraw the logo.
export function Wordmark({ light }: { light?: boolean }) {
  return (
    <Link to="/" className={`flex flex-col leading-none ${light ? "text-primary-foreground" : "text-foreground"}`}>
      <span className="font-latin text-lg font-semibold tracking-tight" dir="ltr">{site.name}</span>
      <span className="mt-1 text-[11px] opacity-60">مساحة الشعار الرسمي</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Wordmark />
        <nav className="hidden items-center gap-8 md:flex" aria-label="القائمة الرئيسية">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:font-semibold data-[status=active]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 md:inline-flex">
          اطلب عرض سعر
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="القائمة">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background md:hidden">
          <div className="container-site flex flex-col py-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-base">{n.label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
