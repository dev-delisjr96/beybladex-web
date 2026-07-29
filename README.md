# Beyblade X — Web (`beyblade-x-web`)

Competitive Beyblade X companion platform — frontend. React app covering the Parts Catalog/Showcase, Build Builder, Deck Builder, Point Counter, Tournament management, and Win-Rate Analytics.

Backend lives in the sibling repo: [`beyblade-x-backend`](../beyblade-x-backend) (Supabase). See that repo's README for schema, Edge Functions, and seed data.

---

## Stack

| Layer                   | Choice                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Framework               | React (Vite) + React Router                                                                                                |
| Data fetching / caching | TanStack Query over the Supabase JS client                                                                                 |
| i18n                    | i18next (active locales: `en`, `it`)                                                                                       |
| Realtime                | Supabase Realtime channels (live match/bracket updates)                                                                    |
| Styling                 | CSS Modules (`.module.scss`) driven by design tokens — see [`beyblade-x-design-system.md`](../beyblade-x-design-system.md) |
| Hosting                 | Firebase Hosting (static-only; all dynamic logic lives in Supabase)                                                        |
| PWA                     | Installable, mobile-first (MVP scope; native shells are a Phase 4 item)                                                    |

All dynamic/business logic (scoring, deck legality, Challonge sync) is **server-authoritative** via Supabase Edge Functions in the backend repo. This app never trusts client-side calculations for anything that affects a match result or deck legality — client-side versions of those checks exist only as instant UI previews.

---

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm or pnpm
- A Supabase project (local via `supabase start` in the backend repo, or a shared dev project) — you'll need its URL and anon key
- Firebase CLI (`npm i -g firebase-tools`) if deploying/previewing hosting locally

### Setup

```bash
git clone <repo-url> beyblade-x-web
cd beyblade-x-web
npm install
cp .env.example .env
# fill in SUPABASE_URL / SUPABASE_ANON_KEY (see Environment Variables below)
npm run dev
```

### Environment Variables

| Variable                 | Description                                                                       |
| ------------------------ | --------------------------------------------------------------------------------- |
| `VITE_SUPABASE_URL`      | Supabase project URL (per environment: preview / staging / prod)                  |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key — **never the service-role key**                         |
| `VITE_APP_ENV`           | `development` \| `staging` \| `production` — used for env-specific config/logging |

Secrets that must never reach the client (Challonge API keys, service-role keys) live only in the backend repo's Edge Function secrets — this app never holds them.

---

## Project Structure

```
src/
├── routes/            # Route configs per feature area (Catalog, Builder, Decks, Tournaments, Counter, Analytics, Profile, Admin)
├── features/           # Feature-first modules: components/, pages/, hooks/, engine/(where relevant), types.ts
│   ├── catalog/         # Parts Showcase
│   ├── builder/         # Build Builder (client-side preview engine, non-authoritative)
│   ├── decks/           # Deck Builder
│   ├── tournaments/     # Tournament creation, bracket/standings, Challonge status UI
│   ├── counter/         # Point Counter (live match entry, undo-safe, realtime spectator view)
│   ├── analytics/       # Player + build win-rate views
│   ├── auth/            # Supabase Auth (email + Google)
│   ├── profile/         # Profile, saved builds/decks, language selector
│   └── admin/            # Role-gated internal tools (parts/rule-set admin)
├── components/ui/       # Shared component library (tokens, primitives, data-display, layout, patterns)
├── lib/                 # Supabase client, TanStack Query setup, realtime helpers, formatters
├── i18n/                # i18next config + en/it translation JSON per feature
├── App.tsx
└── main.tsx
tests/
├── e2e/                 # Playwright — the four primary user flows (Section 6.1 of the project plan)
└── unit/                 # Pure-function unit tests (stat aggregator, slot compatibility)
public/                  # PWA manifest + icons
```

See [`beyblade-x-repo-structures.md`](../beyblade-x-repo-structures.md) for the full file-by-file layout.

---

## Key Conventions

- **Feature-first organization.** Each feature owns its `components/`, `pages/`, `hooks/`, and `types.ts`. Shared, reusable UI lives in `components/ui/` and is consumed by features, never duplicated.
- **No hardcoded strings.** Every user-facing string is a translation key (i18next), including finish-type labels, rule-set terminology, and error messages — see the design system's Terminology section (14.3) for locked vocabulary (`Build`, `Deck`, `Blade`, `Finish`, `Foul`, `Rule Set`, etc.).
- **Client logic is a preview, not a source of truth.** `useSlotCompatibility`, `useDeckLegality`, and any client-side scoring preview exist purely for instant UI feedback. The actual validation/scoring call always goes through the corresponding Supabase Edge Function.
- **Tabular numerals everywhere numbers appear** (stats, scores, percentages) — `font-variant-numeric: tabular-nums`, per the design system.
- **Design tokens only.** Components consume CSS custom properties (`--surface-card`, `--accent-primary`, etc.) from `components/ui/tokens/` — never raw hex/px values in component styles.

---

## Testing

```bash
npm run test         # unit tests
npm run test:e2e      # Playwright, run against a local dev server or Firebase preview
```

- **Unit:** pure functions only (stat aggregation, client-side compatibility rules).
- **E2E (Playwright):** the four primary flows — new player onboarding, tournament organizer, spectator/analyst, quick local match (`/counter`) — run in CI against Firebase preview deploys.
- **Accessibility:** automated `axe-core` checks in CI, plus a manual pass per locale (EN, IT) before release, focused on the Point Counter's live-entry UI.

Point Counter and Deck Builder correctness is validated primarily in the **backend** repo's reference-match/constraint test suites — this repo's job is to render that server-authoritative state correctly and never diverge from it.

---

## Branching & Contribution (GitFlow)

- `main` — production. PR-only, requires passing CI + explicit user approval. No direct commits.
- `dev` — staging integration branch. PR-only, requires explicit user approval on every merge (not just CI).
- `feat/{feature_id}` — one branch per roadmap item (see `beyblade-x-platform-plan.md` Section 7.3 / the task-file index). Branched from `dev`, PR'd back to `dev`.
- `fix/{short-description}` — same flow as `feat/`.
- `release/{version}` — cut from `dev`, only release-blocking fixes land here.
- `hotfix/{short-description}` — cut from `main` for production emergencies.

**Commit convention:** [Conventional Commits](https://www.conventionalcommits.org/), scoped to the feature area:

```
feat(point-counter): implement consecutive-foul scoring rule
fix(deck-builder): correct duplicate-part limit check
```

**No PR merges to `dev` or `main` without explicit user approval** — this applies uniformly whether the branch was authored by a human or an AI coding agent. Some roadmap items additionally require sign-off _before_ branch creation (`confirm_before_start`) — see the task-file index for the current list.

---

## CI/CD

| Trigger                     | What runs                                                           |
| --------------------------- | ------------------------------------------------------------------- |
| Push to `feat/*` / `fix/*`  | Lint, typecheck, unit tests, build, Firebase preview channel deploy |
| PR to `dev` (post-approval) | Full suite + E2E against the new staging deploy                     |
| `release/*` cut             | Full regression, changelog generation from Conventional Commits     |
| Merge to `main`             | Firebase production deploy, smoke test of the four primary flows    |

Firebase Hosting supports instant rollback to a previous release channel if a production deploy needs to be reverted.

---

## Related Docs

- [`beyblade-x-platform-plan.md`](../beyblade-x-platform-plan.md) — full product/technical plan, phased roadmap, risk assessment
- [`beyblade-x-design-system.md`](../beyblade-x-design-system.md) — design tokens, typography, component specs, mobile reference specs
- [`beyblade-x-repo-structures.md`](../beyblade-x-repo-structures.md) — complete file trees for both repos
- `00-README.md` (task index) — per-feature task files, build order, and manual-step checklist
