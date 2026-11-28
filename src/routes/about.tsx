import { createFileRoute } from "@tanstack/react-router";
import { home } from "@/content/home";
import { pageMeta } from "@/content/seo";
import { Media } from "@/components/site/MediaPlaceholder";
import { ContactCTA, PageHero, SectionHeading } from "@/components/site/Blocks";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("من نحن", home.intro.text),
  component: About,
});

function About() {
  return (
    <>
      <PageHero title="من نحن" text={home.intro.title} />
      <section className="container-site grid items-center gap-12 py-24 md:grid-cols-2">
        <div className="aspect-[4/3] overflow-hidden rounded-3xl"><Media item={{ kind: "image", alt: "فريق العمل" }} /></div>
        <div>
          <SectionHeading title="قصتنا" text={home.intro.text} />
          <p className="mt-6 text-sm text-muted-foreground">سيتم إضافة النبذة الكاملة عن الشركة وتاريخها عند توفرها.</p>
        </div>
      </section>
      <section className="bg-secondary py-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {home.why.map((w) => (
            <div key={w.title} className="rounded-2xl bg-card p-8">
              <h3 className="text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
