import { createFileRoute, Link } from "@tanstack/react-router";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { MediaShowcase } from "@/components/site/MediaShowcase";
import { pageMeta } from "@/content/seo";
import { Media } from "@/components/site/MediaPlaceholder";
import { ContactCTA, SectionHeading, ServiceCard } from "@/components/site/Blocks";

export const Route = createFileRoute("/")({
  head: () => pageMeta("الرئيسية", home.hero.text),
  component: Index,
});

function Index() {
  const h = home.hero;
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="container-site grid items-center gap-12 py-20 md:grid-cols-[1.1fr_1fr] md:py-28">
          <div className="animate-rise">
            <p className="mb-5 inline-flex items-center gap-2 text-sm text-primary-foreground/70">
              <span className="size-2 rounded-full bg-accent-purple" />{h.eyebrow}
            </p>
            <h1 className="text-5xl font-bold leading-[1.2] md:text-7xl">{h.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/70">{h.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-accent-purple px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90">{h.cta}</Link>
              <Link to="/projects" className="rounded-full border border-primary-foreground/25 px-7 py-3.5 font-medium transition hover:bg-primary-foreground/10">{h.secondary}</Link>
            </div>
          </div>
          <div className="grid h-[28rem] grid-cols-2 grid-rows-2 gap-4 md:h-[34rem]">
            <div className="row-span-2 overflow-hidden rounded-3xl"><Media priority item={home.heroMedia[0] ?? { kind: "image", alt: h.title }} /></div>
            <div className="overflow-hidden rounded-3xl"><Media item={home.heroMedia[1] ?? { kind: "image", alt: h.title }} /></div>
            <div className="overflow-hidden rounded-3xl"><Media item={home.heroMedia[2] ?? { kind: "image", alt: h.title }} /></div>
          </div>
        </div>
      </section>

      <section className="container-site grid gap-10 py-24 md:grid-cols-2">
        <SectionHeading eyebrow={home.sections.about} title={home.intro.title} />
        <div>
          <p className="text-lg leading-9 text-muted-foreground">{home.intro.text}</p>
          <Link to="/about" className="mt-6 inline-block font-semibold text-accent-purple hover:underline">{home.sections.aboutLink}</Link>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container-site">
          <SectionHeading eyebrow={home.sections.services} title={home.sections.servicesTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}
          </div>
        </div>
      </section>

      <section className="container-site py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={home.sections.projects} title={home.sections.projectsTitle} />
          <Link to="/projects" className="font-semibold text-accent-purple hover:underline">{home.sections.projectsLink}</Link>
        </div>
        <MediaShowcase compact />
      </section>

      <section className="border-y border-border py-24">
        <div className="container-site">
          <SectionHeading eyebrow={home.sections.why} title={home.sections.whyTitle} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {home.why.map((w, i) => (
              <div key={w.title} className="bg-background p-8">
                <span className="font-latin text-3xl font-semibold text-accent-purple/70">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
