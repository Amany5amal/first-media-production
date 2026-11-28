import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, projects, portfolio } from "@/content/projects";
import { pageMeta } from "@/content/seo";
import { ContactCTA, PageHero, ProjectCard } from "@/components/site/Blocks";
import { MediaShowcase } from "@/components/site/MediaShowcase";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/projects/")({
  head: () => pageMeta(portfolio.title, portfolio.intro), component: Projects,
});
function Projects() {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
  return <>
    <PageHero title={portfolio.title} text={portfolio.intro} />
    <section className="container-site py-16">
      {projects.length > 0 ? <>
        <div className="flex flex-wrap gap-2">{[{ slug: "all", label: portfolio.all }, ...categories].map((t) => <Button key={t.slug} onClick={() => setCat(t.slug)} variant={cat === t.slug ? "default" : "outline"} className="h-auto whitespace-normal rounded-full" aria-pressed={cat === t.slug}>{t.label}</Button>)}</div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </> : <MediaShowcase />}
    </section><ContactCTA />
  </>;
}
