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

## Toliv architecture
- Toliv is an independent brand: never add another brand's names, contacts, listings, photos or services. Brand and contact settings live in `src/features/toliv/config.ts`.
- The contact channel is typed config, unset by default; while unset, external handoffs stay hidden and enquiries are only copied/downloaded on the device. Never claim an enquiry was sent or booked.
- `/` and `/for-customers` render the same customer page; `/for-owners` the owner page. They are requirement-first: no property names, cards, photos, prices or availability.
- Night limits and presets come from `stayConfig` in `stay-rules.ts` everywhere, admin included, so one rule governs all journeys.
- Approved owner offer wording and calculator rules live in `owners-model.ts`, long copy in `*-content.ts`; pages only render them. Do not add payout triggers, savings claims, reviews or statistics.
- Links preselect a persona/owner entry only through whitelisted ids (`customerIntent`, `ownerInterest`) so URL text never enters summaries.
- /admin stays an isolated local training console: configuration-only roles, no real PII, backend writes or messaging until verified staff auth exists.
