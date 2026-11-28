import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categoryLabel, projects } from "@/content/projects";
import { pageMeta } from "@/content/seo";
import { Media } from "@/components/site/MediaPlaceholder";
import { ContactCTA } from "@/components/site/Blocks";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(loaderData.project.title, loaderData.project.summary) : { meta: [{ title: "المشروع غير موجود" }, { name: "robots", content: "noindex" }] },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="container-site py-32 text-center">
      <h1 className="text-3xl font-bold">المشروع غير موجود</h1>
      <Link to="/projects" className="mt-6 inline-block text-accent-purple">العودة إلى الأعمال</Link>
    </div>
  ),
  errorComponent: () => <div className="container-site py-32 text-center">تعذر تحميل المشروع.</div>,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  return (
    <>
      <section className="container-site py-16">
        <Link to="/projects" className="text-sm text-muted-foreground hover:text-foreground">← أعمالنا</Link>
        <p className="mt-8 text-sm text-accent-purple">{categoryLabel(p.category)}</p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">{p.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">{p.summary}</p>
        <div className="mt-12 aspect-[16/8] overflow-hidden rounded-3xl"><Media priority item={p.cover} /></div>
      </section>
      <section className="container-site pb-16">
        <h2 className="mb-6 text-2xl font-bold">معرض الصور</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {p.gallery.map((m, i) => <div key={i} className="aspect-[4/3] overflow-hidden rounded-2xl"><Media item={m} /></div>)}
        </div>
      </section>
      {p.videos.length > 0 && (
        <section className="container-site pb-8">
          <h2 className="mb-6 text-2xl font-bold">الفيديو</h2>
          <div className="grid gap-4">
            {p.videos.map((v, i) => (
              <div key={i} className="aspect-video overflow-hidden rounded-2xl">
                {v.kind === "video" && v.url ? <iframe src={v.url} title={v.title} loading="lazy" allowFullScreen className="h-full w-full" /> : <Media item={v} />}
              </div>
            ))}
          </div>
        </section>
      )}
      <ContactCTA />
    </>
  );
}
