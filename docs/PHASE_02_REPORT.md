# Phase 2 Report — Supabase Database and Security

## Status

- Phase 2: **In Progress**.
- Step 2.1, Finalize Phase 1 documentation: **Completed**.
- Step 2.2, Database requirements and entity design: **Completed**.
- Step 2.3, Entity relationship diagram: **Completed**.
- Step 2.4, Supabase project and development environment: **Pending approval; not started**.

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

Step 2.3 changed documentation only. No tables, SQL/migrations, external accounts/connections, dependencies, Workers, credentials, or frontend functionality were created or changed. Step 2.4 remains pending approval.

## Phase 2 roadmap

| Step | Scope | Status |
| --- | --- | --- |
| 2.1 | Finalize Phase 1 documentation | Completed |
| 2.2 | Database requirements and entity design | Completed |
| 2.3 | Entity relationship diagram | Completed |
| 2.4 | Supabase project and development environment | Pending |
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

Step 2.3 is complete and ready for review. Step 2.4, Supabase project and development environment, is pending approval and has not started. The dependency audit refresh limitation recorded under Step 2.1 remains; no audit result is asserted as current.
