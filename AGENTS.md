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

## Garimpo Pop
- Brand assets live in `public/assets/{brand,mascot,icons,banners}` as exact copies of official files — user explicitly chose this location; never redesign or regenerate them.
- Brand colors only via tokens in `src/styles.css` (`--brand-*` mapped to shadcn tokens and `forest/emerald/sage/ivory/graphite/surface` utilities) — single source of truth.
- Fonts: Manrope (`font-display`, headings) and Inter (`font-sans`, body) loaded by `<link>` in `__root.tsx` — Tailwind v4 can't @import remote URLs.
- Project docs live in `docs/`; update `docs/IMPLEMENTATION_STATUS.md` at the end of each phase.
- Landing content, links and visibility live in `src/config/landing.ts`; data rules (availability, invite link, discount) in `src/lib/landing-rules.ts` with tests — keeps fictitious data out of components.
- Every CTA is `WhatsAppCTA` with its own `source`; no other link to the group — one destination, per-source tracking.
- Marketplace configuration requires authorized official logos and explicit active/used flags; filter and sort through `src/lib/marketplace-rules.ts` so unconfirmed stores never appear.
- `/dev/estados` previews component states with demo data and must 404 outside development.
- Development preview timestamps initialize deterministically and refresh after hydration to avoid server/client text mismatches.
- Keep illustrative product examples in a separate typed configuration and showcase, never in transactional offers, so simulations cannot acquire price, verification or purchase-link behavior.
- Keep administrative routes under the client-gated `_authenticated` layout and all administrative reads in authenticated server functions using the caller's RLS client; this preserves public SSR and prevents privileged credentials from entering the browser.
- Store administrative roles separately from profiles and keep role-policy helpers in a non-exposed schema; this prevents self-promotion and recursive RLS without exposing privileged RPCs.
- Keep public configuration independent of administrative tables until the public-data phase is approved; this preserves the approved landing and deny-by-default data access.
- Keep administrative sign-in on Supabase email/password with server-validated active profiles and separate roles; this preserves authorization without a social-login dependency.
- Allow password setup on the reset page for authenticated invite, recovery, and restored sessions; Supabase updates only the session owner's password and administrative access still requires server authorization.
- Keep the browser Pixel in one consent-gated module mounted only on the landing, with a published-host allowlist and trusted group-CTA clicks; this prevents preview traffic, automatic events and duplicate reporting.
