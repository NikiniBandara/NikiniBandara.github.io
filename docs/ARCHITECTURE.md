# Architecture

## Implemented in Phase 1

- The public application remains at the repository root and is built with React + Vite.
- `HashRouter` serves GitHub Pages routes without server rewrites.
- `src/Layout.jsx` and `src/Layout.css` provide the shared shell and responsive four-destination navigation.
- Page components are in `src/pages/`; reusable visual cards are in `src/components/`.
- Existing public copy and organization examples are separated into `src/data/` for a future content service.
- Photography keeps its current React route adapter, standalone gallery renderer, collection data, CSS, remote demo image URLs, and inline SVG fallbacks. Only route paths changed.
- Existing GitHub Pages Actions workflow and root Vite configuration are unchanged. The workflow builds and deploys on pushes to `main`; this Phase 1 work is on a separate development branch and has not been deployed.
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
Cloudflare Workers API
  ├── validates authorization and applies content rules
  ├── reads/writes Supabase PostgreSQL
  └── accesses Google Drive through server-held OAuth credentials
        ↓
Google Drive originals and generated thumbnails
  └── Cloudflare Cache for public image delivery
```

Supabase will hold structured content and provider-neutral media references. Google Drive will hold original photographs. The Worker will mediate privileged writes and Drive OAuth; secrets must remain in Worker secrets, never in the public bundle. Browser-side thumbnail generation should produce derivatives while originals remain intact. Public image delivery must omit sensitive metadata. Future schema should allow a different media provider without changing public content records.

## GitHub Pages compatibility

The repository is the `NikiniBandara.github.io` user site, which is served at the domain root. Hash routing keeps page navigation client-side. Keep the current Pages workflow and avoid changing its branch trigger without explicit deployment planning. Legacy links are handled in `src/App.jsx`.

## Boundaries and deferred work

Phase 1 has no Supabase connection, database schema, RLS policies, authentication flow, API, Google Drive integration, image upload, cache configuration, CMS, or deployment. The directories are reserved and documented only. `.env` files are ignored; no credentials or environment values are required yet.
