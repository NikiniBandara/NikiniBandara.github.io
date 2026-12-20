# Architecture

## Implemented in Phase 1

- The public application remains at the repository root and is built with React + Vite.
- `HashRouter` serves GitHub Pages routes without server rewrites.
- `src/Layout.jsx` and `src/Layout.css` provide the shared shell and responsive four-destination navigation. The Photography collections page uses that shell, with Hobbies active.
- `src/components/ContextBackLink.jsx` provides explicit parent-route links for nested pages. Immersive Photography collection galleries keep their standalone presentation and use a compact in-gallery return link to the Photography collections page.
- Page components are in `src/pages/`; reusable visual cards and navigation components are in `src/components/`.
- Existing public copy and organization examples are separated into `src/data/` for a future content service.
- Photography keeps its current React route adapter, standalone gallery renderer, collection data, CSS, remote demo image URLs, and inline SVG fallbacks. Its collection landing page links to Hobbies; immersive collection galleries use a minimal Photography return link to reach the full navigation.
- Graphics and organization detail pages show a small explicit parent link. Nested `NavLink` matching keeps the Hobbies or Community Service, Clubs & Societies main tab active. Collection galleries use the allowed minimal-navigation exception; users return to the full navigation through the Photography link.
- No detail routes were added for projects, organization projects/events, or Graphics collections because those pages and records do not exist yet.
- Existing GitHub Pages Actions workflow and root Vite configuration are unchanged. The workflow builds and deploys on pushes to `main`. The owner has manually verified the deployed site's contextual navigation improvements. Step 2.1 did not run a deployment.
- `admin/`, `backend/`, and `supabase/` contain planning notes only. `src/services/README.md` documents the intended frontend service boundary.

Current known content is largely hardcoded in source: home and project descriptions, community highlights, graphics copy, photography collections, sample photo titles, captions, and remote demo image URLs. Phase 1 separates general copy and organization names/categories from the page components but does not make content dynamic.

## Planned architecture

```text
Public browser
  ├── React + Vite static site on GitHub Pages
  ├── Public routes load published portfolio content
  └── Admin-only Portfolio Studio on Cloudflare Pages
        └── Supabase Auth session for the single authorized administrator
              ↓ authenticated requests
Cloudflare Workers API (primary public API and media-delivery layer)
  ├── validates authorization and publication relationships
  ├── reads/writes Supabase PostgreSQL through restricted projections
  └── accesses private Google Drive files through server-held OAuth credentials
        ↓
Google Drive originals and generated thumbnails
  └── Cloudflare Cache for public image delivery
```

Supabase will hold structured content and provider-neutral media references. Google Drive will hold original photographs and physical file variants. The Worker is the primary public API and mediates privileged writes and Drive OAuth; secrets must remain in Worker secrets, never in the public bundle. Browser-side thumbnail generation should produce derivatives while originals remain intact. Public media resolves through internal UUIDs to a ready sanitized display or thumbnail, never to a public Drive URL. Future schema should allow a different media provider without changing public content records.

## Phase 2.2–2.3 proposed data architecture

- `docs/DATABASE_REQUIREMENTS.md` records the owner-approved technology responsibilities, content requirements, publication rules, storage capacity constraints, and security boundary.
- `docs/DATABASE_ENTITY_DESIGN.md` defines the reviewed entities for content, organizations/activities, hobbies and typed collections, logical media assets, physical file variants, storage accounts, and audit history.
- `docs/DATABASE_ERD.md` records the formal conceptual ERDs and upload, retrieval, and deletion flows. The diagrams represent the approved model, not implemented tables or verified provider behavior.
- Supabase stores structured data and metadata; Google Drive remains the file provider. Portfolio content references logical media UUIDs, while private physical-file rows hold provider/account identifiers. Storage monitoring compares portfolio file totals with provider-reported usage and uses approved warning levels of 70%, 85%, and 95%.
- These remain design documents, not implemented schema. Tables, SQL, RLS policies, migrations, projects/accounts, upload processing, and provider credentials remain pending later approved steps.

## GitHub Pages compatibility

The repository is the `NikiniBandara.github.io` user site, which is served at the domain root. Hash routing keeps page navigation client-side. Keep the current Pages workflow and avoid changing its branch trigger without explicit deployment planning. Legacy links are handled in `src/App.jsx`.

## Boundaries and deferred work

Phase 1 added no Supabase connection, database schema, RLS policies, authentication flow, API, Google Drive integration, image upload, cache configuration, or CMS. Steps 2.2 and 2.3 added requirements, a proposed logical data design, and formal diagrams in documentation only; they created no schema or integrations. The public site uses the existing GitHub Pages deployment. Supabase and backend directories remain reserved and documented only; no credentials or environment values are required yet.
