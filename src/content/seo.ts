export const pageMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | First Media Production` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | First Media Production` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
