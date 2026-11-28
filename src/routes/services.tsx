import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, servicesCopy } from "@/content/services";
import { pageMeta } from "@/content/seo";
import { Media } from "@/components/site/MediaPlaceholder";
import { ContactCTA, PageHero } from "@/components/site/Blocks";

export const Route = createFileRoute("/services")({
  head: () => pageMeta("خدماتنا", servicesCopy.intro),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero title={servicesCopy.title} text={servicesCopy.intro} />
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
              <Button asChild className="mt-6 rounded-full"><Link to="/contact">{servicesCopy.contact}</Link></Button>
            </div>
          </section>
        ))}
      </div>
      <ContactCTA />
    </>
  );
}
