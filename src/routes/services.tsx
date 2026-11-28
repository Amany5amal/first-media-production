import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { services } from "@/content/services";
import { pageMeta } from "@/content/seo";
import { Media } from "@/components/site/MediaPlaceholder";
import { ContactCTA, PageHero } from "@/components/site/Blocks";

export const Route = createFileRoute("/services")({
  head: () => pageMeta("خدماتنا", "تنظيم الافتتاحات، إنتاج الفعاليات والمؤتمرات، الإعلانات الخارجية، وفعاليات الشركات والعلامات التجارية."),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero title="خدماتنا" text="حلول متكاملة لإنتاج الفعاليات والإعلانات الخارجية، من التخطيط حتى التنفيذ." />
      <div className="container-site space-y-24 py-24">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="grid items-center gap-10 md:grid-cols-2">
            <div className={`aspect-[4/3] overflow-hidden rounded-3xl ${i % 2 ? "md:order-2" : ""}`}><Media item={s.cover} /></div>
            <div>
              <span className="font-latin text-sm text-accent-purple">0{i + 1}</span>
              <h2 className="mt-2 text-3xl font-bold leading-snug">{s.title}</h2>
              {s.subtitle && <p className="font-latin text-muted-foreground" dir="ltr">{s.subtitle}</p>}
              <p className="mt-4 text-lg leading-8 text-muted-foreground">{s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.points.map((p) => <li key={p} className="flex items-center gap-3"><Check className="size-4 shrink-0 text-accent-purple" />{p}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <ContactCTA />
    </>
  );
}
