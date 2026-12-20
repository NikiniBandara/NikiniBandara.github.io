# Phase 2 Report — Supabase Database and Security

## Status

- Phase 2: **In Progress**.
- Step 2.1, Finalize Phase 1 documentation: **Completed**.
- Step 2.2, Database requirements and entity design: **Completed**.
- Step 2.3, Entity relationship diagram: **Completed**.
- Step 2.4, Supabase project and development environment: **Completed**.
  - Step 2.4A, environment inspection and preparation: **Completed**.
  - Step 2.4B, owner-created development project: **Completed (owner-reported)**.
  - Step 2.4C, CLI authentication and project connection: **Completed; authenticated link and read-only remote verification succeeded**.

This report tracks Phase 2 incrementally. Complete and review each step before starting the next. The detailed step list is maintained in `MASTER_PLAN.md` and `DEVELOPMENT_PROGRESS.md`.

## Step 2.1 — Finalize Phase 1 documentation

### Completed

- Read `MASTER_PLAN.md`, `ARCHITECTURE.md`, `DEVELOPMENT_PROGRESS.md`, and `PHASE_01_REPORT.md` before updating the project record.
- Fetched `origin` and confirmed `dynamic-portfolio`, `main`, `origin/main`, and `origin/dynamic-portfolio` all point to `0eeba4f` (`fix: improve contextual navigation across portfolio pages`). Switched to `dynamic-portfolio`; no merge or rebase was needed. README changes are preserved.
- Recorded Phase 1 as **Completed** based on the website owner's statement that they manually verified the deployed website and confirmed the contextual navigation improvements work (2026-12-19).
- Recorded the Phase 1 production build and lint results from the prior navigation verification: `npm run build` passed with Vite 8.4.4 and 50 modules transformed; `npm run lint` passed. These commands were not rerun during this documentation-only step.
- Recorded the existing production site and deployment setup: [nikinibandara.github.io](https://nikinibandara.github.io); the GitHub Pages workflow builds and deploys from `main`. The owner confirmed navigation on the deployed site. No deployment was initiated in Step 2.1.
- Added the 2.1–2.16 roadmap and statuses to `MASTER_PLAN.md` and `DEVELOPMENT_PROGRESS.md`.
- Updated the Phase 1 closure and known limitations in `PHASE_01_REPORT.md`, and aligned current navigation/deployment boundaries in `ARCHITECTURE.md`.

### Dependency audit record

The latest previously successful audit results documented by Phase 1 were:

- `npm audit`: 0 vulnerabilities.
- `npm audit --omit=dev`: 0 vulnerabilities.

The earlier report does not record the run date. Both commands were attempted again read-only on 2026-12-19, but npm could not resolve `registry.npmjs.org` (`getaddrinfo ENOTFOUND`). The current advisory results could not be refreshed, so the historical zero-vulnerability result is retained as the last successful recorded result and is not presented as a new pass. No dependencies were installed or changed.

### Phase 1 navigation issues resolved

- Photography collections now has the shared main navigation, Hobbies active state, and an explicit Hobbies parent link.
- Immersive Photography collection galleries retain their full-width presentation and have a clear return link to Photography.
- Graphics links to Hobbies; organization details link to Community Service, Clubs & Societies.
- The organization parent link is consistently placed near the page title; the redundant lower-page return control was removed.
- The owner confirmed the deployed contextual navigation changes work. Exact viewport measurements, keyboard traversal, browser history/direct refresh, console/network results, and photo-dialog checks were not separately recorded.

### Verification and limitations

| Check | Result | Record |
| --- | --- | --- |
| Branch synchronization | Passed | Fetched origin; local branch and tracked main/development refs share commit `0eeba4f`. |
| Owner manual deployed navigation verification | Passed by owner confirmation | Contextual navigation improvements confirmed on the live site. |
| Production build | Passed, prior Phase 1 check | Vite 8.4.4; 50 modules transformed. Not rerun in Step 2.1. |
| Lint | Passed, prior Phase 1 check | `npm run lint`. Not rerun in Step 2.1. |
| Latest successful dependency audit | Previously passed | Full and production-only audits each reported 0 vulnerabilities; run date not recorded. |
| Audit refresh | Blocked by registry DNS | `registry.npmjs.org` could not be resolved; current advisories are unknown. |
| Automated tests | Not configured | No test script or test framework exists. |
| Deployment | Owner-confirmed existing deployment | The current site is live; this step did not trigger deployment. |

Step 2.1 changed project documentation only. It did not create database tables or SQL migrations, install packages, create external accounts, modify frontend functionality, or begin Step 2.2.

## Step 2.2 — Database requirements and entity design

### Inputs reviewed

- Re-read `MASTER_PLAN.md`, `ARCHITECTURE.md`, `DEVELOPMENT_PROGRESS.md`, and this report; confirmed Step 2.1 was complete.
- Inspected the actual route table, page components, reusable cards, static portfolio copy, organization data, and photography collection/photo data. The design reflects the four approved main destinations and current Photography/Graphics relationship without adding invented portfolio records.
- Used the owner-approved architecture from the Phase 2.2 brief. No stack alternatives or external service setup were introduced.

### Deliverables

- Created `DATABASE_REQUIREMENTS.md` with the section/domain requirements, storage/provider boundary, capacity assumptions, publication and security requirements, and implementation constraints.
- Created `DATABASE_ENTITY_DESIGN.md` with the proposed entity inventory, field-level types and requiredness, keys/FKs/uniqueness, cardinalities, classification/publication, deletion behavior, Studio editability, calculated versus stored values, security boundary, design alternatives, recommendations, and approval questions.
- Updated `ARCHITECTURE.md` to distinguish the proposed data design from implemented Phase 1 architecture.
- Updated this report, `DEVELOPMENT_PROGRESS.md`, and `MASTER_PLAN.md`; at Step 2.2 completion, Step 2.2 was marked complete and Step 2.3 was pending. Step 2.3 is now complete as recorded below.

### Main recommendations

- Normalize a logical `media_assets` registry from provider-specific `media_files`; store Drive file IDs only on private file rows linked to `storage_accounts`.
- Use typed content/media joins where content can reference multiple assets. Keep single-asset FKs on profile, hobby/collection covers, and photographs where that is the intended cardinality.
- Use an explicitly ordered `home_featured_items` relationship with typed target FKs for curated cross-section homepage features; use many-to-many organization and design-category links instead of duplicating records.
- Separate `photography_collections` and `graphic_collections` and `graphic_designs` from the general Graphics hobby/section name; keep types and parent FKs explicit.
- Use one typed `activities` entity with optional organization association to support independent volunteering and avoid duplicating shared fields for projects/events.
- Use explicit draft/published/archived states plus required parent publication checks. A content link cannot publish an unpublished parent.
- Keep originals private in Drive. Public media resolves by internal media UUID only to an eligible ready sanitized display or thumbnail variant through the later Worker/API boundary.
- Treat provider quota snapshots separately from calculated portfolio-file totals. Approximate 15 GB for 3,000 originals is before other Drive usage or derivatives and is not a capacity guarantee.
- Keep base tables private by default; public projections/Worker responses select an explicit field allowlist because RLS does not provide column-level privacy.

### Owner review status

The owner approved the main Step 2.2 design recommendations in the Phase 2.3 instructions. Step 2.3 carries them into `DATABASE_ERD.md`: separate logical assets/files; private originals and safe variants; typed relationships and split collection tables; optional organization for independent activities; parent-gated publication; reference-aware recoverable deletion; future provider migration; Worker-first public API; manually authorized admin membership with no public registration; and 70%, 85%, and 95% storage warning thresholds. Remaining operational details are listed in `DATABASE_ENTITY_DESIGN.md` and do not change the ERD.

### Scope and status

Step 2.2 changed documentation only. No SQL, database tables, migrations, Supabase/Drive connections, credentials, dependencies, accounts, Workers, or frontend code were added or changed. The formal ERD was completed in the following Step 2.3 section.

## Step 2.3 — Formal entity relationship diagram

### Completed

- Read the current `MASTER_PLAN.md`, `ARCHITECTURE.md`, `DATABASE_REQUIREMENTS.md`, `DATABASE_ENTITY_DESIGN.md`, `DEVELOPMENT_PROGRESS.md`, and `PHASE_02_REPORT.md`. Confirmed `dynamic-portfolio` and preserved the uncommitted documentation from Steps 2.1 and 2.2.
- Applied the owner-approved architecture: Supabase stores structured metadata only; Google Drive stores files; Cloudflare Workers are the primary public API/media layer; Auth is external and public administrator registration is disabled.
- Created `DATABASE_ERD.md` with seven Mermaid ER diagrams: complete overview, core/Home, Software Projects, Community, Hobbies, Shared Media/Storage, and Administration/Audit.
- Added a relationship register with parent PK/child FK, cardinality, requiredness, uniqueness, deletion behavior, and publication dependencies; documented common actor FKs and the two intentional audit non-FKs.
- Added conceptual upload, public media retrieval, and recoverable deletion flowcharts, including pending/failed states and cache checks that deny content after unpublishing.
- Added a preliminary future migration dependency order and a design validation pass for FK coverage, cardinality, duplicate metadata, deletion safety, publication inheritance, private storage identifiers, cycles, scale, and PostgreSQL/Supabase compatibility.
- Updated the requirements, entity design, architecture, development progress, and master plan for approved decisions and Step 2.3 completion.

### Resolved differences from Step 2.2

- The public data boundary is no longer open between Worker and direct safe-view alternatives: the Worker is primary; safe projections and RLS remain defense in depth behind it.
- Storage warning values are now fixed at 70%, 85%, and 95%, represented by a `storage_accounts.warning_thresholds_percent` attribute. Refresh frequency and delivery channel remain operational details.
- Audit relationships now distinguish a nullable FK to the current `admin_users` row from an immutable Auth actor UUID snapshot. Audit `entity_type`/`entity_id` intentionally has no FK to allow heterogeneous targets and survive target deletion.
- The remaining model retains all 33 application-owned entities from Step 2.2. No additional entity was introduced.

### Verification and limitations

| Check | Result | Record |
| --- | --- | --- |
| Entity inventory | Passed by documentation review | All 33 application entities appear in the complete overview and/or a domain ERD; Supabase Auth is shown separately as managed/external. |
| Relationship and FK review | Passed by documentation review | Relationship register covers required/optional FKs, composite keys, parent publication, and deletion behavior. Audit snapshot/target exceptions are explicit. |
| Dependency/cycle review | Passed by documentation review | No circular FK dependency identified; `home_featured_items` depends on all target entities and is ordered last. |
| Media, privacy, and publication review | Passed by documentation review | Provider identifiers remain private; Worker checks current publication before cache; valid content references block physical deletion. |
| Mermaid rendering | Not verified | GitHub-compatible Mermaid blocks were authored and manually syntax-reviewed. No renderer/browser was run; successful rendering is not claimed. |
| SQL, database, integration, or application tests | Not performed | Prohibited by this documentation-only step; no schema or code was changed. |

Step 2.3 changed documentation only. No tables, SQL/migrations, external accounts/connections, dependencies, Workers, credentials, or frontend functionality were created or changed. At Step 2.3 completion, Step 2.4 had not started; current Step 2.4A/2.4B status is recorded below.

## Phase 2 roadmap

| Step | Scope | Status |
| --- | --- | --- |
| 2.1 | Finalize Phase 1 documentation | Completed |
| 2.2 | Database requirements and entity design | Completed |
| 2.3 | Entity relationship diagram | Completed |
| 2.4 | Supabase project and development environment | Completed |
| 2.5 | Core database tables and utility functions | Pending |
| 2.6 | Home and website settings tables | Pending |
| 2.7 | Shared media library and storage tables | Pending |
| 2.8 | Software Projects tables | Pending |
| 2.9 | Community Service, Clubs & Societies tables | Pending |
| 2.10 | Hobbies, Photography and Graphics tables | Pending |
| 2.11 | Administrator permissions | Pending |
| 2.12 | Row Level Security and publication policies | Pending |
| 2.13 | Audit logs and data protection | Pending |
| 2.14 | Indexes and query optimization | Pending |
| 2.15 | Database migration execution and security testing | Pending |
| 2.16 | Final documentation and Phase 2 completion | Pending |

## Step 2.4 readiness

At the time this Step 2.3 readiness note was written, Step 2.4 was In Progress and dependency-audit refresh was outstanding. Step 2.4 has since been completed, and the fresh dependency audit result is recorded under Step 2.4C below.

## Step 2.4A — Supabase development environment preparation

### Repository and environment inspection

- Confirmed the working branch is `dynamic-portfolio`. The working tree was clean before this documentation change. No branch synchronization, remote project connection, push, merge, or deployment was performed.
- At inspection, `HEAD`/`origin/dynamic-portfolio` were `9f82442` (`docs: finalize portfolio database requirements and ERD`); local `main`/`origin/main` were `0eeba4f`. No branch movement was needed or performed for this documentation-only step.
- Inspected `supabase/`, `.gitignore`, `package.json`, environment-file names and environment-variable references, and the requirements, entity design, ERD, architecture, progress, and Phase 2 report.
- `supabase/` contained only its planning README. No CLI config, migrations, tests, seed file, `.env` file, project identifier, credential, or Supabase dependency was present. `package.json` contains the existing Vite/React tooling only; no frontend dependency was added.
- `.gitignore` already ignores `.env` and `.env.*`, with an exception for `.env.example`. Added ignores for Supabase CLI transient `supabase/.temp/` and `supabase/.branches/` state. Committable config, migrations, tests, and seed files remain trackable.

### Local Windows tool inspection

| Tool or resource | Result | Role |
| --- | --- | --- |
| Node.js | v20.20.1 | Required for this repository; also meets the current CLI's Node 20+ requirement if installed through npm. |
| npm | 10.8.2 | Available for project tooling. No install was run. |
| Git | 2.53.0.windows.1 | Available. |
| Supabase CLI | Not found | Required for the planned migration workflow; must be installed manually in a later approved step. |
| Scoop | Not found | Optional package manager if the owner selects Supabase's documented global CLI installation route. |
| Docker / Docker Compose / Docker Desktop | CLI and application not found | Required runtime for the standard local Supabase stack; not required for a hosted-only database workflow. |
| WSL | Not installed | The WSL command reports it is not installed. This blocks the recommended WSL 2 Docker Desktop setup until owner-installed and verified. |
| `psql`, `pg_dump`, `pg_isready` | Not found | Optional PostgreSQL inspection/backup tools; not prerequisites for a hosted project or CLI-managed migration workflow. |
| C: free space | About 623.6 GiB | Ample visible disk space, but not enough to establish local-stack readiness by itself. |
| RAM, Windows edition/build, CPU virtualization | Not verified | System-information access was unavailable. Docker requirements cannot be confirmed from the current inspection. |

Local Supabase is **not ready on this computer as currently configured**: both Supabase CLI and a container runtime are absent, and WSL is not installed. Supabase documents a CLI plus Docker-compatible runtime for local development and recommends at least 7 GB RAM to start the full stack. Docker Desktop's Windows WSL 2 requirements include WSL 2.1.5+, 8 GB system RAM, supported Windows versions, and hardware virtualization. The actual RAM/Windows/virtualization prerequisites still need owner-side verification. Sources: [Supabase local development](https://supabase.com/docs/guides/local-development), [Supabase CLI reference](https://supabase.com/docs/reference/cli/introduction), and [Docker Desktop Windows requirements](https://docs.docker.com/desktop/setup/install/windows-install/).

### Local versus hosted development decision

| Area | Local Supabase | Hosted Supabase development |
| --- | --- | --- |
| Setup complexity | Higher here: manually install the CLI and Docker-compatible runtime; verify WSL, RAM, and virtualization. | Lower: create an authorized project and install the CLI for the later migration workflow; no Docker runtime needed. |
| Cost | No Supabase project charge or hosted quota; consumes local CPU, RAM, disk, and power. | Current Free plan is listed at $0 within limits, but eligibility and limits can change. Low activity can pause a Free project; current pricing also lists no automatic backups. |
| Resources | Full local stack; official CLI recommends at least 7 GB RAM, and Docker Desktop lists 8 GB system RAM for Windows WSL 2. | Internet and an eligible Supabase account/project; no local database containers. |
| Migration testing | Repeatable local reset and migration tests, isolated from all hosted projects. | Tests actual hosted behavior, but a migration changes a remote database; use a dedicated development project only. |
| RLS testing | Strong fit for repeatable and potentially destructive policy tests. | Valid when isolated from production and using test records; avoid production credentials and records. |
| Security and production risk | Local stack is separate by default; local secrets/data still need protection. | Remote data and credentials need protection; distinct project name, project ref, and CLI target checks reduce production mix-ups. |
| Convenience on this machine | Not currently available without manual prerequisite installation. | Most practical immediate choice. |

**Recommendation:** use a dedicated hosted development project on the Free plan only if account eligibility, current terms, and limits are acceptable. Keep production separate and do not add real production data. Hosted setup is not performed in Step 2.4A. Local development can be reconsidered after prerequisites are installed and verified. The current Free plan details are not a cost guarantee; recheck [Supabase pricing](https://supabase.com/pricing), [Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), and the current [Supabase Terms](https://supabase.com/terms) when the owner considers Step 2.4B.

### Repository configuration decisions

- CLI config: deferred. The CLI is absent; later run the installed, version-pinned CLI's `supabase init` and review its generated config. Current CLI releases create `supabase/config.jsonc`; older releases may create TOML. Do not hand-author a potentially mismatched config now.
- Migrations: no directory or SQL files created. Add versioned migrations in Step 2.5 after the owner approves the entity design implementation.
- Database tests: no test directory created. Add focused database/RLS tests in the later policy/security steps when schema exists.
- Seed data: no seed file created. Prepare only reviewed local test fixtures later; do not invent portfolio content or copy production data into development.
- Environment templates: none needed yet. No Vite frontend or Worker Supabase integration exists, and the Worker is the approved public API. Add separately scoped placeholder-only templates only when a later implementation defines exact runtime variable names.
- Dependencies: unchanged. No Supabase JS or CLI package was added to the frontend package.

### Security and manual setup

Created `docs/SUPABASE_SETUP.md` with owner-operated project instructions and the public/private value distinctions. The URL and publishable key are not privileged secrets, but any browser key is visible; a secret/service-role key, database password/connection string, CLI access token, and later Google OAuth credentials must remain server-side/private. Vite's `VITE_` prefix embeds values into browser code, so privileged values must never use it. No actual values were requested or recorded.

Step 2.4A changed documentation and `.gitignore` only. No account or project was created, no remote connection was made, no CLI or Docker service was started, no software was installed, and no tables/migrations/seed data/storage buckets were created. The owner later reported project creation under Step 2.4B.

## Step 2.4B — Owner-created development project

The owner reports creating a project with these details:

| Detail | Owner-reported value |
| --- | --- |
| Name | `portfolio-dev` |
| Plan | Free |
| Region | West EU (Ireland), `eu-west-1` |
| Compute | Nano |
| Status | Healthy |
| Environment | Development; designated exclusively for portfolio development |
| Primary Supabase branch label | `Production`; retained as the dashboard label, not treated as a production portfolio project |
| Existing migrations | None, per owner; later confirmed by read-only CLI query |
| Reference | `sgtjdnmljdtulxlynypz`, confirmed by owner and later verified through CLI |

Project creation and details were owner-reported in Step 2.4B. The subsequent Step 2.4C CLI checks independently verified project name, reference, region, health, and migration history.

## Step 2.4C — Supabase CLI and development project connection

### CLI installation and compatibility

- Installed Supabase CLI 3.7.0 as a project-local npm development dependency using `npm install --save-dev supabase`. `package.json` and `package-lock.json` were updated; no global npm installation or frontend runtime dependency was added.
- `npx --no-install supabase --version` reported **3.7.0**. The command was run with a temporary `SUPABASE_HOME` so CLI state did not write into the protected user profile.
- Node.js is v20.20.1 and npm is 10.8.2. CLI version, initialization, validation, login, link, and remote migration-history commands succeeded via npm. Installation emitted `EBADENGINE` warnings for transitive packages `hashery`, `hookified`, and `qified`, which declare Node.js 22 or later. The verified hosted CLI operations work under Node 20; broader behavior remains a limitation.
- A fresh `npm audit` reported 0 vulnerabilities: 0 info, 0 low, 0 moderate, 0 high, and 0 critical. This is the latest dependency audit recorded for this step.

### Configuration

- Ran `npx --no-install supabase init`. It created `supabase/config.jsonc` and `supabase/.gitignore` while preserving `supabase/README.md`.
- Config validation via `npx --no-install supabase config validate` reported `valid: true`, `complete: true`, no errors, and no warnings. The CLI returned `unknown_values: 7`; the file remains valid according to CLI 3.7.0.
- Disabled local Supabase Storage and its S3 protocol in `config.jsonc`, consistent with Google Drive as the only portfolio file provider. Disabled seed loading because no seed file exists. Migration support remains enabled; no migration directory or SQL file was created.
- Root `.gitignore` excludes `.supabase/`, `supabase/.temp/`, and `supabase/.branches/`. The generated `supabase/.gitignore` also excludes `.temp`, `.branches`, and local dotenvx files. No local access token or database password is present in the repository.
- No Docker installation/service, local Supabase stack, database table, SQL, seed file, or frontend environment variable was created. The project link is local CLI metadata only; remote data objects were not changed.

### Authentication, link, and remote verification status

| Check | Result | Evidence/limitation |
| --- | --- | --- |
| CLI installed/version | Verified | Project-local `supabase@3.7.0`; version command succeeded. |
| Local config | Verified | CLI init completed; config validation passed. |
| Project name/reference/region/health | Verified | Authenticated project listing returned `portfolio-dev`, `sgtjdnmljdtulxlynypz`, `eu-west-1`, and `ACTIVE_HEALTHY`. |
| Plan and compute | Owner-reported | Free plan and Nano compute; not included in the project-list response. |
| CLI authentication | Verified | Owner completed CLI login in their terminal; authenticated project listing succeeded. No access token or verification code is recorded. |
| Project link | Verified | `supabase link sgtjdnmljdtulxlynypz` succeeded. Only the owner-authorized project was linked. |
| Remote database connectivity | Verified | `supabase migration list --remote` completed successfully against the linked target. No database password was requested or supplied. |
| Existing migration history | Verified empty | Remote migration list returned `migrations: []`, consistent with the owner's report. |
| Remote database objects | Unchanged | Only project listing, local linking, and read-only migration-history inspection ran. No SQL or object-changing command ran. |

Supabase labels the project's primary branch `Production`; the CLI also reported the remote target environment as `production`. The owner explicitly designates this same project exclusively for development. This is recorded as a Supabase branch label and target environment, not as a separate production portfolio project. No other project was linked.

Security verification found no tracked environment files or CLI token/cache files, and confirmed `.supabase/`, `supabase/.temp/`, and `supabase/.branches/` are ignored by Git. A credential-pattern scan of `src/`, `admin/`, and `backend/` found no matches. No real credentials were added to templates or documentation. No browser-side Supabase secret was introduced. The project-local CLI credential remains in local authentication storage outside the repository.

No Docker or WSL was installed, and the local stack was not started. Local-stack development remains unavailable on this machine until its runtime prerequisites are addressed. The transitive Node.js engine warnings remain a compatibility limitation even though the requested hosted CLI operations succeeded. Step 2.4C and Step 2.4 are **Completed**. Step 2.5 has not started and remains pending approval.
