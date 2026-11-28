<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site copy and media live in src/content/* (typed in types.ts) and components only render it — so the future admin dashboard/Supabase tables can replace these modules without touching UI.
- Media renders through components/site/MediaPlaceholder `Media`: real src if present, otherwise a labelled "صورة مؤقتة" placeholder — never stock images posing as company work.
- Never draw or recreate the company logo; the header shows a text wordmark until the official file is uploaded.
- Whole site is Arabic RTL (html lang="ar" dir="rtl"); use logical spacing and dir="ltr" only for Latin names/phones.
- Projects/clients/stats are never invented; sample projects carry isPlaceholder: true.

## Content refinement architecture
- Keep official identity, phone dial targets and branches in the typed site content module; shared header/footer/contact render that source to prevent conflicting contact data.
- Keep verified projects separate from portfolio media placeholders; an empty project collection must show the shared media showcase, not fabricated project records.
- Contact requests open a prefilled official WhatsApp conversation without claiming delivery or persisting visitor data; no backend is needed in this phase.
- The shared Media renderer handles image, native video and explicitly marked video embeds so future content replacement does not require UI changes.

## Deployment
- Netlify deploys via netlify.toml (NITRO_PRESET=netlify, publish dist); vite.config.ts is left untouched so the Lovable sandbox keeps its own Cloudflare build — never add a second nitro/netlify plugin.
