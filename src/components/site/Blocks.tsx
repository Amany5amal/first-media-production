import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { Project, Service } from "@/content/types";
import { categoryLabel } from "@/content/projects";
import { Button } from "@/components/ui/button";
import { home } from "@/content/home";
import { Media } from "./MediaPlaceholder";

export function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="mb-3 text-sm font-medium text-accent-purple">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-8 text-muted-foreground">{text}</p>}
    </div>
  );
}

export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-navy text-primary-foreground">
      <div className="container-site py-20 md:py-28 animate-rise">
        <h1 className="text-4xl font-bold md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-primary-foreground/70">{text}</p>
      </div>
    </section>
  );
}

export function ServiceCard({ s, index }: { s: Service; index: number }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-elegant">
      <div className="aspect-[4/3] overflow-hidden"><Media item={s.cover} className="transition duration-700 group-hover:scale-105" /></div>
      <div className="p-6">
        <span className="font-latin text-sm text-accent-purple">0{index + 1}</span>
        <h3 className="mt-2 text-xl font-bold leading-snug">{s.title}</h3>
        {s.subtitle && <p className="font-latin text-sm text-muted-foreground" dir="ltr">{s.subtitle}</p>}
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{s.summary}</p>
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block">
      <div className="aspect-[4/5] overflow-hidden rounded-2xl"><Media item={p.cover} className="transition duration-700 group-hover:scale-105" /></div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-accent-purple">{categoryLabel(p.category)}</p>
          <h3 className="mt-1 truncate text-lg font-semibold">{p.title}</h3>
        </div>
        <ArrowLeft className="size-5 shrink-0 text-muted-foreground transition group-hover:-translate-x-1 group-hover:text-foreground" />
      </div>
    </Link>
  );
}

export function ContactCTA() {
  return (
    <section className="container-site py-24">
      <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-16 text-primary-foreground md:px-16">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-accent-purple/25 blur-3xl" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">{home.cta.title}</h2>
            <p className="mt-3 text-lg text-primary-foreground/70">{home.cta.text}</p>
          </div>
          <Button asChild className="h-auto shrink-0 rounded-full bg-primary-foreground px-7 py-3.5 text-navy hover:bg-primary-foreground/90"><Link to="/contact" className="shrink-0 rounded-full bg-primary-foreground px-7 py-3.5 font-semibold text-navy transition hover:opacity-90">
            {home.cta.button}
          </Link></Button>
        </div>
      </div>
    </section>
  );
}
