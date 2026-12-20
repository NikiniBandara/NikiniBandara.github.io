# Supabase Setup — Phase 2.4

**Status:** Steps 2.4A, 2.4B, and 2.4C are complete. CLI authentication, exact project identity, local linking, and a read-only remote migration-history query were verified. No database schema, migration, or remote object was created or changed. Step 2.5 has not started.

## Confirmed architecture

| Responsibility | Service |
| --- | --- |
| Structured database | Supabase PostgreSQL |
| Administrator authentication | Supabase Auth |
| Actual portfolio media files | Google Drive through the official API; no Supabase Storage |
| Primary public API and media delivery | Cloudflare Workers |
| Public portfolio hosting | GitHub Pages |
| Future admin hosting | Cloudflare Pages |
| Cost target | $0 where account eligibility and current provider limits permit; not guaranteed |

## Owner-reported development project

| Detail | Owner-reported value |
| --- | --- |
| Project name | `portfolio-dev` |
| Plan | Free |
| Region | West EU (Ireland), `eu-west-1` |
| Compute | Nano |
| Project status | Healthy |
| Environment | Development; the owner designates the project exclusively for portfolio development |
| Primary Supabase branch label | `Production`; this is recorded as the dashboard label, not treated as a separate production portfolio project |
| Existing migrations | None; verified by the successful read-only CLI migration-history query |
| Project reference | `sgtjdnmljdtulxlynypz` (owner-confirmed and CLI-verified) |

The CLI project listing verified the project name, reference, region (`eu-west-1`), and healthy status. Free plan and Nano compute remain owner-reported. The owner designates the project exclusively for development. Supabase and the CLI label its primary branch `Production`; this is the dashboard branch label, and the owner confirms it is the only portfolio development project. The read-only migration query confirmed the remote history is empty.

## Local Windows environment inspected

| Tool/resource | Observed result | Requirement |
| --- | --- | --- |
| Node.js | v20.20.1 | Already installed; suitable for current repository and CLI use through npm. |
| npm | 10.8.2 | Already installed; no package was installed. |
| Git | 2.53.0.windows.1 | Already installed. |
| Supabase CLI | 3.7.0, project-local npm dev dependency | Version, initialization, config validation, authentication, linking, and remote migration-history query succeeded under Node.js 20.20.1/npm 10.8.2. |
| Scoop | Not found | Optional package manager if the owner selects Supabase's documented global CLI installation route. |
| Docker, Docker Compose, Docker Desktop | CLI and application not found | Needed for the standard local Supabase stack, not for a hosted-only project. |
| WSL | The `wsl` command reports that WSL is not installed | Needed for Docker Desktop's recommended WSL 2 path on this machine unless another supported runtime/backend is deliberately selected. |
| `psql`, `pg_dump`, `pg_isready` | Not found | Optional standalone PostgreSQL tools. |
| C: free disk | About 623.6 GiB | Plenty of visible disk space; this does not verify the other local-stack requirements. |
| Windows edition/build, RAM, virtualization | Not verified | System-information access was unavailable in this environment. |

The machine **cannot run local Supabase as currently configured**. Docker Desktop and WSL remain absent; the standard local stack requires the CLI plus a Docker-compatible runtime. Supabase recommends at least 7 GB RAM to start the full stack. Docker Desktop's Windows WSL 2 requirements include supported Windows versions, WSL 2.1.5+, 8 GB system RAM, and hardware virtualization. Owner-side checks and manual installation are needed before local development can be considered ready. See [Supabase local development](https://supabase.com/docs/guides/local-development), the [Supabase CLI reference](https://supabase.com/docs/reference/cli/introduction), and [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/).

The CLI installation emitted `EBADENGINE` warnings for transitive packages `hashery`, `hookified`, and `qified`, whose declared engines require Node.js 22 or later. The CLI 3.7.0 version, initialization, config validation, login, link, and read-only migration-history commands nevertheless succeeded via npm on Node.js 20.20.1. Basic hosted CLI compatibility is verified; the engine warnings remain a limitation for broader CLI workflows. A refreshed `npm audit` completed with zero vulnerabilities across info, low, moderate, high, and critical severities.

## Local versus hosted development

| Area | Local Supabase | Hosted development project |
| --- | --- | --- |
| Setup complexity | Higher on this computer: install the CLI and container runtime, then verify WSL, Windows, memory, and virtualization. | Lower: owner creates an authorized project and manually installs the CLI for migration work. Docker is not needed. |
| Cost | No Supabase project charge or hosted quota; uses local resources and power. Docker Desktop is free only where its current license permits. | Supabase currently lists a Free plan at $0 within its included limits. Eligibility, limits, and terms can change; the owner must recheck before setup and avoid upgrades/add-ons. |
| Resource requirements | Supabase stack runs many services in containers; RAM and virtualization are key. Available disk alone does not establish readiness. | Requires network access and an eligible account/project; database resources are hosted. |
| Migration testing | Repeatable local migrations and resets; data stays separate from hosted projects. | Tests against the actual hosted service, but changes a remote database. Use a dedicated development project, never production. |
| RLS testing | Strong option for repeatable and potentially destructive test cases. | Also supports RLS verification when test records and project access are isolated from production. |
| Security | No hosted project is touched by local commands unless explicitly linked/targeted; protect local secrets and data. | Requires careful credentials and project targeting. Keep development and production projects distinct and check the target before remote changes. |
| Convenience here | Not ready because CLI, Docker Desktop, and WSL are missing. | Most practical immediate option for this machine. |

**Recommendation:** prepare a separate hosted development project on an eligible Free plan, after the owner approves Step 2.4B and confirms the current account and use are permitted. Do not use production for schema experimentation. This recommendation is based on missing local prerequisites, not on an assumption that the account is eligible or that the Free plan will always cover the project.

As checked on 2026-12-20, Supabase's pricing page lists the Free plan at $0/month with a 500 MB database limit and 5 GB egress; it also lists no automatic backups. Free projects can pause after a week of low activity. Recheck [current pricing](https://supabase.com/pricing) and [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) before creating a project. Do not enable a paid plan, add-on, or compute option without a separate owner decision.

## Manual project setup for Step 2.4B

The owner reports completing these steps in Step 2.4B. The instructions remain as a record of the intended process; project details and remote verification results are recorded in the tables above and below.

1. Review the current [Supabase Terms](https://supabase.com/terms) before account creation. They describe the services as primarily for business/professional use and require the customer to have authority to accept the terms and make a use-purpose representation. Confirm the account holder and this portfolio project meet the current terms. If the owner is under legal age or cannot accept those terms, a parent/guardian or other authorized adult must review whether they can lawfully manage the account; do not misstate eligibility.
2. Open the [Supabase Dashboard](https://supabase.com/dashboard), use an eligible organization, and create the development-only project. Keep any future production project separate.
3. Confirm the organization/project is on the Free plan and review the live quotas and billing screen. Decline paid upgrades, add-ons, and optional billable compute.
4. Choose a region close to the portfolio's main visitors while respecting data-location requirements. Check the [current region list](https://supabase.com/docs/guides/platform/regions). Region selection cannot be changed in place; moving later requires a new project and migration.
5. Generate a unique, strong database password and save it in the owner's password manager. Do not reuse an account password or put the database password in Git, the public site, or chat.
6. Create the project and wait for provisioning. Do not run starter SQL, create tables, create a media bucket, or paste test content. Google Drive remains the media store.
7. From the project's **Connect** dialog, locate the Project URL and publishable key. Keep privileged values private and record project identity only in owner-controlled local configuration.

Use this checklist rather than recording any secret or project-specific value in this guide. Official references: [create a Supabase project](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs), [find API keys](https://supabase.com/docs/guides/getting-started/api-keys), and [project regions](https://supabase.com/docs/guides/platform/regions). The quickstart is linked only for the dashboard/project flow; do not follow its sample SQL or frontend integration for this portfolio.

## Environment variable and credential security

| Value | Classification | Handling for this architecture |
| --- | --- | --- |
| Supabase Project URL | Project endpoint, not an authentication secret | May appear in public client config in architectures that use a browser client. This site is Worker-first, so no direct frontend integration is configured. |
| Publishable key (`sb_publishable_…`) | Intentionally public application key; browser-visible | It does not replace Auth or RLS. Do not add it to this frontend unless a later approved design actually requires direct browser access. |
| Secret key (`sb_secret_…`) / legacy `service_role` key | Privileged server credential; bypasses RLS | Keep only in approved server-side secret management (future Cloudflare Worker). Never expose it to a browser or commit it. Supabase is transitioning from legacy `anon`/`service_role` keys; check the current API-key guide. |
| Database password / connection string containing it | Private credential | Store in a password manager and, when needed, an approved local/server secret store. Never commit it. |
| Supabase CLI access token | Private account credential | Keep in the CLI's local authentication storage; never place it in Git or a public CI variable. |
| Google Drive OAuth client/refresh credentials | Private credentials, deferred to a later phase | Configure only in approved server-side Worker secrets when Drive integration is authorized. Do not create them in this step. |

Vite embeds variables with the `VITE_` prefix into client-side code at build time. Therefore `VITE_SUPABASE_SECRET_KEY`, `VITE_SERVICE_ROLE_KEY`, database passwords, CLI tokens, and Drive credentials are prohibited. A publishable key is public by design, but this project currently routes public requests through the Worker. No `.env` template is created until exact runtime needs exist. The repository's `.gitignore` ignores `.env` and `.env.*` and explicitly permits only `.env.example`. See [Vite environment variables](https://vite.dev/guide/env-and-mode) and [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys).

## Repository readiness decisions

- Installed Supabase CLI 3.7.0 with `npm install --save-dev supabase`. This project-local dev dependency changed `package.json` and `package-lock.json`; it was not installed globally. `npx --no-install supabase --version` reported 3.7.0.
- Ran `npx --no-install supabase init`, which created `supabase/config.jsonc` and the CLI's `supabase/.gitignore` while preserving this README. Did not start the local stack. The later authorized link targeted only `sgtjdnmljdtulxlynypz`.
- Set local `storage.enabled` and S3 protocol to false because Google Drive is the approved media provider. Disabled seed loading because no seed file exists. Migration support is enabled, but no migration file or migration directory was created.
- `npx --no-install supabase config validate` reported `valid: true`, `complete: true`, with no errors or warnings. The CLI reported seven unknown values; the generated configuration remains valid according to the installed CLI.
- Root `.gitignore` excludes `.supabase/` checkout state as well as `supabase/.temp/` and `supabase/.branches/`. `supabase/.gitignore` also excludes CLI transient state and local dotenvx files.
- No migration directory/files were created. The remote migration-history query found no applied migrations. Versioned SQL begins only in Step 2.5.
- No database tests directory was created. Add tests with the later policy and migration verification work.
- No development seed file was created. Add only reviewed fixtures after the schema is defined; do not invent portfolio content or copy production data.
- No `.env.example` was created because there is no frontend or Worker Supabase integration to configure. Keep the future template placeholder-only and separate public values from server secrets.
- Added `.gitignore` exclusions for `supabase/.temp/` and `supabase/.branches/`, which hold CLI transient state. The reviewed config and future migrations remain trackable.
- The CLI is recorded in `package.json` and `package-lock.json` as a project-local dev dependency; no frontend runtime dependency was added.

## Authentication and hosted connection verification

The owner completed `npx --no-install supabase login` in their terminal. The authenticated `supabase projects list --output json` result was filtered locally to the authorized project and returned `portfolio-dev`, reference `sgtjdnmljdtulxlynypz`, region `eu-west-1`, and status `ACTIVE_HEALTHY`. No token, login URL, or verification code is recorded here.

`npx --no-install supabase link sgtjdnmljdtulxlynypz` succeeded and linked only this checkout to that project. `npx --no-install supabase migration list --remote` succeeded and returned an empty migration list, verifying read-only remote database access and migration history. The CLI reported the target environment as `production`, matching the primary branch label reported by the owner. The owner confirms this project is exclusively for development. The CLI did not request a database password; no password was supplied. No `db push`, reset, migration, SQL, or remote object-changing command was run.

Security checks found no tracked `.env`, `.supabase`, or CLI transient files, no credential-shaped patterns in `src/`, `admin/`, or `backend/`, and confirmed `.supabase/`, `supabase/.temp/`, and `supabase/.branches/` state is ignored. No real credential or environment template was added. The project remains linked locally for future approved development. Local Supabase startup remains unavailable because Docker and WSL are not installed; that does not block hosted CLI work. Step 2.4 is **Completed**. Step 2.5 remains pending approval.
