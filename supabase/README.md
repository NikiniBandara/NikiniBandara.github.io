# Supabase development workspace

This directory holds the initialized CLI configuration and planning notes. The authenticated Supabase CLI is linked to the owner-authorized development project, and a read-only remote migration-history check returned no migrations. No database schema or migration files exist. See [the setup guide](../docs/SUPABASE_SETUP.md).

## Owner-reported development project

The owner created project `portfolio-dev` for portfolio development. Authenticated CLI listing verified reference `sgtjdnmljdtulxlynypz`, West EU (Ireland) region `eu-west-1`, and healthy status. The owner reports its Free plan and Nano compute. The owner explicitly authorized linking this checkout to this project's primary branch, labeled `Production`; this is the development-only project. A read-only CLI remote migration-history query succeeded and returned no migrations.

## Approved service boundaries

- Supabase PostgreSQL stores structured portfolio data and metadata.
- Supabase Auth provides the future administrator sign-in.
- Google Drive remains the actual media file store. Do not use Supabase Storage for portfolio media.
- Cloudflare Workers are the primary public API and media-delivery layer.
- The public site remains on GitHub Pages; the future admin site is planned for Cloudflare Pages.
- The infrastructure target is $0 where current provider plans, account eligibility, and usage allow it; this is not a provider guarantee.

## Repository preparation decisions

- `config.jsonc`: created by CLI 3.7.0 `supabase init` and validated by that CLI. `storage.enabled` and the S3 protocol are false; seed loading is false; migrations are enabled. No local stack was started.
- `migrations/`: create in Step 2.5 when the reviewed core schema is ready. No migration directory or SQL files exist.
- `tests/`: add with the later database/RLS verification work, when there are tables and policies to test.
- Seed file: defer until the schema and safe test fixtures are approved. Do not invent portfolio records or copy production data into development.
- Environment templates: none yet. Runtime variable names and the Worker integration are not implemented. Add placeholder-only templates when a later implementation actually needs them.
- Dependencies: `supabase@3.7.0` is a project-local npm development dependency in `package.json` and `package-lock.json`. No global npm installation or frontend runtime package was added. CLI commands worked under Node 20.20.1, though npm reported Node 22 engine warnings for three transitive packages; see the setup report.
- `.gitignore` excludes root `.supabase/` state plus `supabase/.temp/` and `supabase/.branches/`. The generated `supabase/.gitignore` excludes CLI state and local dotenvx files. Project config and reviewed migrations remain trackable.

CLI authentication and linking are complete. No remote object-changing operation was run. Do not link any other project, start the local stack, run SQL, or apply migrations before the next approved step.
