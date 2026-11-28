import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, projects } from "@/content/projects";
import { pageMeta } from "@/content/seo";
import { ContactCTA, PageHero, ProjectCard } from "@/components/site/Blocks";

export const Route = createFileRoute("/projects/")({
  head: () => pageMeta("أعمالنا", "مختارات من أعمال فيرست ميديا للإنتاج في الافتتاحات والفعاليات والإعلانات الخارجية."),
  component: Projects,
});

function Projects() {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
  const tabs = [{ slug: "all", label: "الكل" }, ...categories];
  return (
    <>
      <PageHero title="أعمالنا" text="المشاريع المعروضة حاليًا نماذج مؤقتة، وسيتم استبدالها بأعمال الشركة الحقيقية." />
      <section className="container-site py-16">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t.slug} onClick={() => setCat(t.slug)} className={`rounded-full border px-5 py-2 text-sm transition ${cat === t.slug ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
