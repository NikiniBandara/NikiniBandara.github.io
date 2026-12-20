# Database Requirements — Step 2.2

**Status:** Step 2.2 requirements baseline; main architecture and design recommendations were approved for the Step 2.3 ERD. No database, tables, SQL, accounts, integrations, or migrations were created.

## Purpose and sources

This document translates the approved architecture and current portfolio structure into database requirements for later Phase 2 steps. The source of truth is the current repository plus the approved Phase 2.2 brief. It does not define actual portfolio records or authorize implementation.

The current frontend has four main destinations: **Home**; **Software Projects**; **Community Service, Clubs & Societies**; and **Hobbies**. Photography and Graphics are children of Hobbies. The current source has organization examples and sample photography collection data; those remain examples, not database seed content specified here.

## Approved architecture and responsibility boundary

| Concern | Approved responsibility | Database consequence |
| --- | --- | --- |
| Public frontend and hosting | React + Vite on GitHub Pages | Keep public routes independent of an authenticated browser session. |
| Admin application | React + Vite, Portfolio Studio, on Cloudflare Pages | All content editing uses authenticated, authorized operations. |
| Structured data and relationships | Supabase PostgreSQL | Store content, relationships, publication state, logical media IDs, physical file metadata, and audit records. |
| Authentication | Supabase Auth | Map an Auth UUID to a separately protected administrator membership. Authentication alone does not grant editor rights. |
| Original and derivative files | Google Drive, using the official API and OAuth 2.0 | Store provider file identifiers and file metadata in private database tables; do not put file bytes in PostgreSQL. |
| Public API and media delivery | Cloudflare Workers | Primary public API; validate permissions, access Drive server-side, and return only media authorized by published content relationships. |
| Cache | Cloudflare Cache | Cache eligible Worker responses without disclosing provider metadata. |
| Thumbnail generation | Browser-side JavaScript in a later upload workflow | Record derivatives as separate physical files; retain the source original. |

Supabase Storage is out of scope. Do not store image binaries or Base64 image data in PostgreSQL. Do not replace Google Drive with another provider. Provider-neutral logical media IDs and a provider/account layer must allow a future provider migration without changing portfolio-content relationships.

The infrastructure cost target remains $0 per month, subject to provider limits and account eligibility. This design does not assume that free-tier storage is sufficient and introduces no paid service dependency.

## Functional requirements

### Main sections and Home

- Preserve exactly four main sections and their approved order and labels. Photography and Graphics remain within Hobbies.
- Support a single owner profile with display name, headline/introduction, a profile-photo reference, publication state, and social links.
- Support public site settings, including defaults for public metadata and an optional social-share image reference. Keep operational or secret values out of public settings.
- Support an owner-curated, globally ordered set of homepage featured items that can refer to eligible content in more than one section. A featured relationship never overrides the target's publication state.
- Allow the owner to manage section labels/order only within the approved navigation contract. Stable route keys and route paths remain code-owned so database edits cannot silently break routes or legacy redirects.

### Software Projects

Each project needs a stable slug and title; short and detailed descriptions; project lifecycle status; optional repository and demonstration URLs; featured flag; display order; and explicit publication status. A project can reference a cover and multiple screenshots through media relationships. Project status (for example, work lifecycle) is distinct from publication status.

### Community Service, Clubs & Societies

- Store one canonical record per organization and allow many categories through a many-to-many relationship. A category such as Clubs must not cause a second organization record when the organization also belongs to Community Service.
- Record owner memberships and multiple dated leadership positions per membership.
- Represent projects, events, volunteering, and other community activities as typed activity records. Organization association is optional so independent community service does not require a fabricated organization.
- Record achievements and optional certificate records. A certificate document is a media reference, not a database blob.
- Support organization, activity, and achievement media using explicit relationships with display order and contextual text.

### Hobbies, Photography, and Graphics

- Make hobby names, slugs, descriptions, cover references, order, and publication state manageable; support future hobbies without adding main navigation tabs by default.
- Keep Photography and Graphics collections distinct in the proposed model to preserve domain-specific foreign keys and requirements while retaining common fields such as title, slug, description, cover reference, ordering, and publication state.
- A photograph has a collection, title, caption, alternative text, optional capture date, order, featured state, and one logical media-asset reference. Original, thumbnail, and sanitized display files are variants of that asset.
- A graphic design has a collection, title, description, category assignment(s), order, publication state, and one or more logical media-asset relationships.
- Collection or parent publication state gates child visibility. A published child cannot expose content below an unpublished parent.

### Media library and storage accounts

- Separate logical assets from physical files. A logical asset is the reusable identity referenced by content. Each physical file row represents one stored original, thumbnail, display copy, or other declared variant.
- Support one initial Google Drive account and future legitimate account expansion. Keep provider key and account linkage on physical files, not on portfolio content.
- Track original filename, MIME type, byte size, optional dimensions, checksum, upload/processing state, upload time, and variant type per physical file.
- Support pending, ready, failed, deletion-pending, and deleted file lifecycle states so future operations can reconcile incomplete uploads and Drive cleanup.
- Store image captions and alt text on the content record or typed content-media relationship where the wording is meaningful. Avoid copying provider metadata to each content record.
- Use tags for shared media-library discovery. Do not use unvalidated, cross-domain polymorphic references where a typed join can preserve foreign-key integrity.
- Public URLs and API references use internal media UUIDs. Public visitors do not need a Google account and do not receive Google Drive URLs, file IDs, account IDs, root-folder IDs, or credentials; the future Worker retrieves authorized files through the official API.
- Keep Drive files private where practical. Do not depend on publicly shared Drive folders or unofficial Drive image URLs; the future Worker uses the official API for authorized retrieval and public delivery.

### Storage capacity and monitoring

- Record provider, account display name/reference, private root-folder reference, configured capacity when known, last provider-reported usage, synchronization time, active status, and the approved warning thresholds of 70%, 85%, and 95%.
- Keep provider-reported usage separate from the sum of portfolio file sizes. Drive usage may include files outside this portfolio; database totals cover only registered portfolio files.
- At roughly 5 MB per original, 2,500–3,000 originals represent approximately 12.5–15 GB before thumbnails, display copies, other portfolio files, or other Google services. This is not a capacity guarantee. Account eligibility, existing Google usage, and derivative sizes must be checked before choosing an upload target or quota warning.
- Store byte counts as integers (`bigint`). Any summary of registered file bytes is calculated from file rows; provider quota is a dated provider snapshot, not a calculation from those rows.

### Publication lifecycle and content relationships

- Use explicit `draft`, `published`, and `archived` states on public content. Store `published_at` when the state first enters publication and update it according to a reviewed transition rule.
- A public response includes a record only when it and every required parent are published. A relationship row cannot independently make unpublished content public.
- For organization activities, an independent activity can publish without an organization. When an activity has an organization, both the activity and organization must be published.
- A media asset is public only through an eligible published content relationship and an available, ready, privacy-safe file variant. The file-library row itself is never a public permission grant.
- Keep original files private by default. Use a sanitized display variant for full-size public viewing and a separate optimized thumbnail where required. Preserve originals unchanged in Drive. Do not serve an original merely because its content record is published.
- Archive content rather than physically deleting published history by default. Prevent physical file removal while valid content references remain. Support recoverable media deletion followed by separately authorized, reference-aware permanent deletion after an owner-approved retention interval. Later deletion workflows must reconcile the database and Drive because they cannot be one atomic transaction.

## Security and data classification requirements

| Classification | Examples | Access requirement |
| --- | --- | --- |
| Public after publication | Approved profile fields, published projects, published organizations/activities, published hobby collections/items, approved social links, display-order data | Read-only public projection or API response. Required parent publication and media readiness must be checked. |
| Private content | Drafts, archived items, private certificate records, admin-only media relationships, unpublished descriptions | Authorized Portfolio Studio operations only. Never returned by a public projection. |
| Private administration | Administrator/Auth mapping, audit history, editor identifiers | No public read/write access. Regular users cannot grant or edit their own administrator membership. |
| Private storage metadata | Storage-account references, root-folder IDs, Drive file IDs, original filenames where sensitive, upload state, checksums, quota snapshot | Server-side operations only; never returned in public content APIs. |
| Secrets | OAuth access/refresh tokens, Google client secrets, Supabase service-role/secret keys | Not stored in portfolio tables or browser bundles. Keep in approved server-side secret management in later steps. |

RLS must default-deny base-table access and grant only reviewed reads/writes. An authenticated Supabase user without a matching active administrator membership receives no editor rights. Public administrator registration is disabled. Administrator membership is manually authorized and provisioned through a trusted owner-controlled process; an ordinary editor operation cannot add an administrator or elevate its caller.

Cloudflare Workers are the primary public API and media-delivery layer. The Worker checks publication and relationships, queries only reviewed safe projections, and resolves media by internal UUID. RLS still default-denies base tables and provides defense in depth. RLS filters rows, not selected columns, so explicit safe projections (security-invoker views, carefully constrained functions, or Worker DTOs) must omit private columns. View ownership and RLS behavior must be tested later; do not assume a view automatically preserves the caller's RLS context. The public frontend must not receive a service-role key.

## Nonfunctional and integrity requirements

- Use UUID primary keys for content and media entities; use composite keys for pure many-to-many link tables. The singleton settings record and fixed section keys may use a constrained natural key where that is clearer.
- Use `timestamptz` for event timestamps and store/interpret them in UTC. Use `date` for capture, award, membership, or activity dates when time of day is not meaningful.
- Use explicit foreign keys and unique constraints for slugs, provider file IDs within an account, category assignments, and media relationships.
- Validate slugs as lowercase route-safe values. Use stable IDs for relationships and slugs only for URLs.
- Use `text` with reviewed `CHECK` constraints for changeable status/provider/type values instead of hard-to-evolve enums unless later schema review demonstrates a benefit.
- Store `display_order`; break equal-order ties deterministically in queries. Avoid relying on insertion order.
- Design list queries for indexed, bounded pagination. The target 5–10 daily visits is small, but media bytes and storage quota are not small-data assumptions.
- Protect shared assets with reference-aware deletion. Do not cascade-delete Drive objects when a content join is removed.
- Keep audit records private and append-only to normal application operations; redact secrets and avoid unnecessary personal data such as raw IP addresses.
- Avoid adding enterprise RBAC or a general-purpose EAV settings store for the single-administrator, fixed-section initial scope.

## Known assumptions and decisions to review

The initial deployment expects one owner/admin, one Google Drive account, one profile, fixed four main sections, and an initial set of photography and graphics content. The design permits more storage accounts and future hobbies without claiming current capacity or inventing content. The associated decisions and owner questions are in `DATABASE_ENTITY_DESIGN.md`.

Steps 2.2 and 2.3 produce requirements, a logical entity design, and formal diagrams only. SQL, RLS policies, migrations, external accounts, upload workflows, and provider integration remain for their later approved steps.
