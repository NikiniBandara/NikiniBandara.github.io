# Database Entity Relationship Diagrams — Step 2.3

**Status:** Step 2.3 design documentation. The diagrams describe the owner-approved logical model from `DATABASE_ENTITY_DESIGN.md`; they are not SQL or implemented schema. Mermaid rendering was not independently tested.

## Approved architecture

Supabase PostgreSQL stores structured content, relationships, publication state, and media metadata. Google Drive stores actual files through the official API. Cloudflare Workers are the primary public API and media-delivery layer. Auth users are Supabase-managed and shown below as external; `admin_users` is the application-owned allowlist. The $0/month target is subject to provider limits and eligibility. Supabase Storage is not used.

The diagrams use one entity per reviewed Step 2.2 entity. Application-owned entity count: **33**. `SUPABASE_AUTH_USERS_EXT` is a managed external entity and is not counted.

## A. Complete database overview

This view shows all application entities and important domain relationships. Common `created_by`/`updated_by` audit FKs are listed in the relationship register rather than drawn from every entity to keep this overview readable. `sections` has no content FK: its route keys remain stable configuration.

```mermaid
erDiagram
  SUPABASE_AUTH_USERS_EXT ||--o| ADMIN_USERS : "optional authorized membership"

  SECTIONS {
    uuid id PK
    text section_key UK
    text route_path UK
    integer display_order UK
  }

  PROFILES ||--o{ SOCIAL_LINKS : "has"
  MEDIA_ASSETS o|--o{ PROFILES : "optional profile image"
  MEDIA_ASSETS o|--o| SITE_SETTINGS : "optional share image"

  SOFTWARE_PROJECTS o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  ORGANIZATIONS o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  ACTIVITIES o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  PHOTOGRAPHS o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  GRAPHIC_DESIGNS o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  HOBBIES o|--o{ HOME_FEATURED_ITEMS : "may be featured"
  SOFTWARE_PROJECTS ||--o{ SOFTWARE_PROJECT_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ SOFTWARE_PROJECT_MEDIA : "is linked"

  ORGANIZATIONS ||--o{ ORGANIZATION_CATEGORY_LINKS : "has categories"
  ORGANIZATION_CATEGORIES ||--o{ ORGANIZATION_CATEGORY_LINKS : "categorizes"
  ORGANIZATIONS ||--o{ ORGANIZATION_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ ORGANIZATION_MEDIA : "is linked"
  PROFILES ||--o{ MEMBERSHIPS : "holds"
  ORGANIZATIONS ||--o{ MEMBERSHIPS : "has members"
  MEMBERSHIPS ||--o{ LEADERSHIP_POSITIONS : "has positions"
  PROFILES ||--o{ ACTIVITIES : "owns activity"
  ORGANIZATIONS o|--o{ ACTIVITIES : "optional host"
  ACTIVITIES ||--o{ ACTIVITY_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ ACTIVITY_MEDIA : "is linked"
  PROFILES ||--o{ ACHIEVEMENTS : "has"
  ORGANIZATIONS o|--o{ ACHIEVEMENTS : "optional context"
  ACTIVITIES o|--o{ ACHIEVEMENTS : "optional context"
  ACHIEVEMENTS ||--o{ ACHIEVEMENT_MEDIA : "has evidence"
  MEDIA_ASSETS ||--o{ ACHIEVEMENT_MEDIA : "is linked"
  PROFILES ||--o{ CERTIFICATES : "has"
  ACHIEVEMENTS o|--o{ CERTIFICATES : "optional evidence"
  ORGANIZATIONS o|--o{ CERTIFICATES : "optional issuer context"
  MEDIA_ASSETS o|--o{ CERTIFICATES : "optional document"

  HOBBIES ||--o{ PHOTOGRAPHY_COLLECTIONS : "kind checked"
  MEDIA_ASSETS o|--o{ PHOTOGRAPHY_COLLECTIONS : "optional cover"
  PHOTOGRAPHY_COLLECTIONS ||--o{ PHOTOGRAPHS : "contains"
  MEDIA_ASSETS ||--o{ PHOTOGRAPHS : "logical image"
  HOBBIES ||--o{ GRAPHIC_COLLECTIONS : "kind checked"
  MEDIA_ASSETS o|--o{ GRAPHIC_COLLECTIONS : "optional cover"
  GRAPHIC_COLLECTIONS ||--o{ GRAPHIC_DESIGNS : "contains"
  GRAPHIC_DESIGNS ||--o{ GRAPHIC_DESIGN_CATEGORY_LINKS : "has categories"
  GRAPHIC_DESIGN_CATEGORIES ||--o{ GRAPHIC_DESIGN_CATEGORY_LINKS : "categorizes"
  GRAPHIC_DESIGNS ||--o{ GRAPHIC_DESIGN_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ GRAPHIC_DESIGN_MEDIA : "is linked"

  MEDIA_ASSETS ||--o{ MEDIA_FILES : "has physical variants"
  STORAGE_ACCOUNTS ||--o{ MEDIA_FILES : "stores"
  MEDIA_ASSETS ||--o{ MEDIA_TAGS : "tagged"
  TAGS ||--o{ MEDIA_TAGS : "applied to"
  ADMIN_USERS o|--o{ AUDIT_LOGS : "current actor membership"
```

**Notation:** `||` is exactly one, `o|` is zero or one, and `o{` is zero or many. The end marks describe the cardinality at that endpoint. Join-table rows have required FKs to both parents. Optional FKs are called out in the register and have nullable columns. The `home_featured_items` table has six nullable target FKs but a check requires exactly one target per row; only one enabled row per target is allowed. The hobby-to-collection relationships use composite FKs including the matching `content_kind`.

In the Mermaid attribute lists, `smallint_array` is a readable token for PostgreSQL `smallint[]`; the exact proposed field type is recorded in `DATABASE_ENTITY_DESIGN.md`.

## B. Core and Home ERD

```mermaid
erDiagram
  SUPABASE_AUTH_USERS_EXT ||--o| ADMIN_USERS : "manually authorized"
  ADMIN_USERS o|--o{ AUDIT_LOGS : "optional current actor"
  PROFILES ||--o{ SOCIAL_LINKS : "has"
  MEDIA_ASSETS o|--o{ PROFILES : "optional photo"
  MEDIA_ASSETS o|--o| SITE_SETTINGS : "optional share image"
  SECTIONS {
    uuid id PK
    text section_key UK
    text label
    text route_path UK
    integer display_order UK
  }
  PROFILES {
    uuid id PK
    text profile_key UK
    text publication_status
  }
  SOCIAL_LINKS {
    uuid id PK
    uuid profile_id FK
    text url
    text publication_status
  }
  SITE_SETTINGS {
    smallint singleton_id PK
    uuid default_share_media_asset_id FK
  }
  ADMIN_USERS {
    uuid auth_user_id PK
    boolean is_active
  }
  HOME_FEATURED_ITEMS {
    uuid id PK
    uuid software_project_id FK
    uuid organization_id FK
    uuid activity_id FK
    uuid photograph_id FK
    uuid graphic_design_id FK
    uuid hobby_id FK
    integer display_order
    boolean is_enabled
  }
  SOFTWARE_PROJECTS {
    uuid id PK
    text slug UK
    text publication_status
  }
  ORGANIZATIONS {
    uuid id PK
    text slug UK
    text publication_status
  }
  ACTIVITIES {
    uuid id PK
    text slug UK
    text publication_status
  }
  PHOTOGRAPHS {
    uuid id PK
    uuid media_asset_id FK
  }
  GRAPHIC_DESIGNS {
    uuid id PK
    uuid graphic_collection_id FK
  }
  HOBBIES {
    uuid id PK
    text slug UK
    text content_kind
    text publication_status
  }
  SOFTWARE_PROJECTS o|--o{ HOME_FEATURED_ITEMS : "target"
  ORGANIZATIONS o|--o{ HOME_FEATURED_ITEMS : "target"
  ACTIVITIES o|--o{ HOME_FEATURED_ITEMS : "target"
  PHOTOGRAPHS o|--o{ HOME_FEATURED_ITEMS : "target"
  GRAPHIC_DESIGNS o|--o{ HOME_FEATURED_ITEMS : "target"
  HOBBIES o|--o{ HOME_FEATURED_ITEMS : "target"
```

`SUPABASE_AUTH_USERS_EXT` is managed by Supabase, not owned by this application. `sections` preserves exactly four approved navigation destinations; route keys/paths are not ordinary Studio-editable content. `home_featured_items` uses typed optional FKs and an exactly-one-target rule rather than a polymorphic entity ID.

## C. Software Projects ERD

```mermaid
erDiagram
  SOFTWARE_PROJECTS ||--o{ SOFTWARE_PROJECT_MEDIA : "has media links"
  MEDIA_ASSETS ||--o{ SOFTWARE_PROJECT_MEDIA : "reused asset"
  SOFTWARE_PROJECTS o|--o{ HOME_FEATURED_ITEMS : "optional homepage feature"
  SOFTWARE_PROJECTS {
    uuid id PK
    text slug UK
    text project_status
    text publication_status
    integer display_order
  }
  SOFTWARE_PROJECT_MEDIA {
    uuid software_project_id PK
    uuid media_asset_id PK
    text role PK
    text access_scope
    integer display_order
  }
  MEDIA_ASSETS {
    uuid id PK
    text media_kind
  }
  HOME_FEATURED_ITEMS {
    uuid id PK
    uuid software_project_id FK
    integer display_order
    boolean is_enabled
  }
```

The composite key of `software_project_media` is `(software_project_id, media_asset_id, role)`. A future partial unique constraint may limit each project to one current cover. Project status and publication status remain separate.

## D. Community Service, Clubs & Societies ERD

```mermaid
erDiagram
  PROFILES ||--o{ MEMBERSHIPS : "owner membership"
  ORGANIZATIONS ||--o{ MEMBERSHIPS : "organization membership"
  MEMBERSHIPS ||--o{ LEADERSHIP_POSITIONS : "has positions"
  ORGANIZATIONS ||--o{ ORGANIZATION_CATEGORY_LINKS : "classified by"
  ORGANIZATION_CATEGORIES ||--o{ ORGANIZATION_CATEGORY_LINKS : "assigned to"
  ORGANIZATIONS ||--o{ ORGANIZATION_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ ORGANIZATION_MEDIA : "reusable asset"
  PROFILES ||--o{ ACTIVITIES : "owner activity"
  ORGANIZATIONS o|--o{ ACTIVITIES : "optional organization"
  ACTIVITIES ||--o{ ACTIVITY_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ ACTIVITY_MEDIA : "reusable asset"
  PROFILES ||--o{ ACHIEVEMENTS : "owns"
  ORGANIZATIONS o|--o{ ACHIEVEMENTS : "optional context"
  ACTIVITIES o|--o{ ACHIEVEMENTS : "optional context"
  ACHIEVEMENTS ||--o{ ACHIEVEMENT_MEDIA : "has evidence"
  MEDIA_ASSETS ||--o{ ACHIEVEMENT_MEDIA : "reusable asset"
  PROFILES ||--o{ CERTIFICATES : "owns"
  ACHIEVEMENTS o|--o{ CERTIFICATES : "optional link"
  ORGANIZATIONS o|--o{ CERTIFICATES : "optional context"
  MEDIA_ASSETS o|--o{ CERTIFICATES : "optional document"
  ORGANIZATIONS {
    uuid id PK
    text slug UK
    text publication_status
  }
  ORGANIZATION_CATEGORIES {
    uuid id PK
    text slug UK
    text label
  }
  ORGANIZATION_CATEGORY_LINKS {
    uuid organization_id PK
    uuid organization_category_id PK
  }
  MEMBERSHIPS {
    uuid id PK
    uuid profile_id FK
    uuid organization_id FK
    text publication_status
  }
  LEADERSHIP_POSITIONS {
    uuid id PK
    uuid membership_id FK
    text title
  }
  ACTIVITIES {
    uuid id PK
    uuid profile_id FK
    uuid organization_id FK
    text activity_type
    text publication_status
  }
  ACHIEVEMENTS {
    uuid id PK
    uuid profile_id FK
    uuid organization_id FK
    uuid activity_id FK
    text publication_status
  }
  CERTIFICATES {
    uuid id PK
    uuid profile_id FK
    uuid achievement_id FK
    uuid organization_id FK
    uuid media_asset_id FK
    text publication_status
  }
```

`activities.organization_id` is nullable, so independent service is valid. Organization categories and media are many-to-many typed joins; one organization record remains canonical.

## E. Hobbies ERD

```mermaid
erDiagram
  HOBBIES ||--o{ PHOTOGRAPHY_COLLECTIONS : "photography kind FK"
  MEDIA_ASSETS o|--o{ PHOTOGRAPHY_COLLECTIONS : "optional cover"
  PHOTOGRAPHY_COLLECTIONS ||--o{ PHOTOGRAPHS : "contains"
  MEDIA_ASSETS ||--o{ PHOTOGRAPHS : "one logical image"
  HOBBIES ||--o{ GRAPHIC_COLLECTIONS : "graphics kind FK"
  MEDIA_ASSETS o|--o{ GRAPHIC_COLLECTIONS : "optional cover"
  GRAPHIC_COLLECTIONS ||--o{ GRAPHIC_DESIGNS : "contains"
  GRAPHIC_DESIGNS ||--o{ GRAPHIC_DESIGN_CATEGORY_LINKS : "categorized by"
  GRAPHIC_DESIGN_CATEGORIES ||--o{ GRAPHIC_DESIGN_CATEGORY_LINKS : "assigned to"
  GRAPHIC_DESIGNS ||--o{ GRAPHIC_DESIGN_MEDIA : "has media"
  MEDIA_ASSETS ||--o{ GRAPHIC_DESIGN_MEDIA : "reusable asset"
  GRAPHIC_DESIGNS o|--o{ HOME_FEATURED_ITEMS : "optional homepage feature"
  HOBBIES {
    uuid id PK
    text slug UK
    text content_kind
    text publication_status
  }
  PHOTOGRAPHY_COLLECTIONS {
    uuid id PK
    uuid hobby_id FK
    text hobby_kind
    text slug UK
    text publication_status
  }
  PHOTOGRAPHS {
    uuid id PK
    uuid photography_collection_id FK
    uuid media_asset_id FK
    date captured_on
    text publication_status
  }
  GRAPHIC_COLLECTIONS {
    uuid id PK
    uuid hobby_id FK
    text hobby_kind
    text slug UK
    text publication_status
  }
  GRAPHIC_DESIGNS {
    uuid id PK
    uuid graphic_collection_id FK
    text slug
    text publication_status
  }
  GRAPHIC_DESIGN_CATEGORIES {
    uuid id PK
    text slug UK
  }
  GRAPHIC_DESIGN_CATEGORY_LINKS {
    uuid graphic_design_id PK
    uuid graphic_design_category_id PK
  }
  GRAPHIC_DESIGN_MEDIA {
    uuid graphic_design_id PK
    uuid media_asset_id PK
    text role PK
    text access_scope
  }
  MEDIA_ASSETS {
    uuid id PK
  }
  HOME_FEATURED_ITEMS {
    uuid id PK
    uuid graphic_design_id FK
  }
```

The collection tables use composite FKs `(hobby_id, hobby_kind)` to `(hobbies.id, hobbies.content_kind)` and fixed kind checks so a photo collection cannot belong to a Graphics hobby, or vice versa. Photography/Graphics remain under Hobbies, not extra main sections.

## F. Shared Media and Storage ERD

```mermaid
erDiagram
  MEDIA_ASSETS ||--o{ MEDIA_FILES : "physical variants"
  STORAGE_ACCOUNTS ||--o{ MEDIA_FILES : "provider account"
  MEDIA_ASSETS ||--o{ MEDIA_TAGS : "tagged"
  TAGS ||--o{ MEDIA_TAGS : "attached"
  MEDIA_ASSETS {
    uuid id PK
    text media_kind
    text asset_state
  }
  MEDIA_FILES {
    uuid id PK
    uuid media_asset_id FK
    uuid storage_account_id FK
    text variant_kind
    text variant_key
    text provider_file_id
    boolean is_current
    bigint file_size_bytes
    text processing_status
  }
  STORAGE_ACCOUNTS {
    uuid id PK
    text provider_key
    text provider_account_ref
    bigint capacity_bytes
    bigint reported_used_bytes
    smallint_array warning_thresholds_percent
    timestamptz usage_checked_at
  }
  TAGS {
    uuid id PK
    text slug UK
  }
  MEDIA_TAGS {
    uuid media_asset_id PK
    uuid tag_id PK
  }
```

Each `media_files` row is one physical file. Original, thumbnail, and display rows share a `media_assets.id`; each has its own provider ID, byte size, dimensions, checksum, and processing state. `variant_key` is unique per asset and storage account; at most one current file serves a variant. A migration can stage a copy on another provider/account, verify it, then switch the current file without rewriting content FKs.

## G. Administration and Audit ERD

```mermaid
erDiagram
  SUPABASE_AUTH_USERS_EXT ||--o| ADMIN_USERS : "manually authorized"
  ADMIN_USERS o|--o{ AUDIT_LOGS : "optional current admin FK"
  SUPABASE_AUTH_USERS_EXT {
    uuid id PK
  }
  ADMIN_USERS {
    uuid auth_user_id PK
    boolean is_active
  }
  AUDIT_LOGS {
    uuid id PK
    uuid actor_admin_user_id FK
    uuid actor_auth_user_id
    text entity_type
    uuid entity_id
    text action
    timestamptz occurred_at
  }
```

`SUPABASE_AUTH_USERS_EXT` is external, managed by Supabase Auth, and not created or modified as an application entity. Public registration is disabled. `admin_users` is a protected, manually authorized allowlist. An audit row's nullable `actor_admin_user_id` FK is set null if its membership row is removed; `actor_auth_user_id` is an immutable historical snapshot with no FK. `entity_type` + `entity_id` is also intentionally not a polymorphic FK: logs cover many entity types and must survive target deletion. The common nullable `created_by`/`updated_by` FKs from editable records to `admin_users.auth_user_id` are defined in the relationship register.

## Relationship specifications

For parent/child entries, the cardinality column states what one parent can have and whether the child FK is required. Unless noted, parent-row hard deletion is restricted; editors archive/unpublish first. Typed association rows are explicitly removed when the relationship is removed. No content deletion cascades to a shared `media_assets` row or physical Drive file. Publication dependency is enforced by public Worker queries/projections and later RLS rules, not by link presence alone.

| Parent PK → Child FK | Cardinality and requiredness | Uniqueness | Deletion behavior | Publication dependency |
| --- | --- | --- | --- | --- |
| Supabase Auth `auth.users.id` → `admin_users.auth_user_id` | Auth user 0..1 admin row; each admin requires one Auth user | `auth_user_id` PK | Restrict Auth deletion until trusted membership handling | None; admin row is always private. |
| `admin_users.auth_user_id` → common `created_by` / `updated_by` | Admin 0..many records per field; each actor FK optional | No uniqueness; two columns are distinct references | Set attribution FK null only after deactivation; do not cascade content | Private metadata; never used as a publication grant. |
| `admin_users.auth_user_id` → `audit_logs.actor_admin_user_id` | Admin 0..many logs; audit actor FK optional for system events | No uniqueness | Set nullable FK null; retain `actor_auth_user_id` snapshot | Audit always private. |
| `media_assets.id` → `profiles.profile_photo_media_asset_id` | Asset 0..many profiles; profile 0..1 photo | No uniqueness required unless product policy later limits reuse | Restrict asset deletion while referenced; clear FK explicitly | Profile and photo must be published; safe display variant required. |
| `media_assets.id` → `site_settings.default_share_media_asset_id` | Asset 0..1 settings row; settings 0..1 asset | Singleton settings PK | Restrict asset deletion while selected | Site defaults are public only through allowlisted Worker response and safe variant. |
| `profiles.id` → `social_links.profile_id` | Profile 0..many links; link requires profile | Unique `(profile_id, platform_key, url)` | Restrict profile deletion; individual link may be removed | Link and profile both published. |
| Each typed target PK → corresponding `home_featured_items` target FK | Target 0..many history rows; exactly one of six nullable FKs per feature row | Check exactly one FK is non-null; at most one enabled row per target | Restrict target hard-delete while link remains; disable/remove feature link first | `is_enabled` and all target/ancestor publication checks must pass. |
| `software_projects.id` → `software_project_media.software_project_id` | Project 0..many media links; link requires project | Composite PK includes project, asset, role | Remove link explicitly; no cascade to asset/file | Project published and link `access_scope=public`. |
| `media_assets.id` → `software_project_media.media_asset_id` | Asset 0..many project links; link requires asset | Composite PK includes project, asset, role | Restrict asset deletion while linked | Safe current file variant and published project required. |
| `organizations.id` → `organization_category_links.organization_id` | Organization 0..many category links; link requires organization | Composite PK `(organization_id, organization_category_id)` | Remove category link explicitly; archive organization | Category appears publicly only through published organization. |
| `organization_categories.id` → `organization_category_links.organization_category_id` | Category 0..many links; link requires category | Same composite PK | Remove links before category hard-delete | Inherits organization publication. |
| `organizations.id` → `organization_media.organization_id` | Organization 0..many media links; link requires organization | Composite PK includes organization, asset, role | Remove link only; retain shared asset | Organization published and relationship public. |
| `media_assets.id` → `organization_media.media_asset_id` | Asset 0..many organization links; link requires asset | Composite PK includes organization, asset, role | Restrict asset delete while link exists | Safe variant plus published organization. |
| `profiles.id` → `memberships.profile_id` | Profile 0..many memberships; membership requires profile | No unique pair; repeated membership periods are valid | Restrict hard-delete; archive profile/membership | Membership, profile, and organization published. |
| `organizations.id` → `memberships.organization_id` | Organization 0..many memberships; membership requires organization | No unique pair; repeated terms are valid | Restrict hard-delete; archive organization/membership | Organization and membership published. |
| `memberships.id` → `leadership_positions.membership_id` | Membership 0..many positions; position requires membership | No uniqueness beyond position PK unless later business rule | Restrict parent delete until positions handled | Position, membership, profile, and organization published. |
| `profiles.id` → `activities.profile_id` | Profile 0..many activities; activity requires profile | Activity slug is globally unique | Restrict profile deletion; archive related activity | Profile and activity published. |
| `organizations.id` → `activities.organization_id` | Organization 0..many activities; activity FK optional | Activity slug remains globally unique | Restrict hard-delete while linked; null only after explicit independent-activity conversion | When present, organization and activity both published. Null enables independent service. |
| `activities.id` → `activity_media.activity_id` | Activity 0..many media links; link requires activity | Composite PK includes activity, asset, role | Remove link only | Activity, profile, optional organization, and relationship scope pass. |
| `media_assets.id` → `activity_media.media_asset_id` | Asset 0..many activity links; link requires asset | Composite PK includes activity, asset, role | Restrict asset deletion while linked | Safe variant and eligible published activity required. |
| `profiles.id` → `achievements.profile_id` | Profile 0..many achievements; achievement requires profile | No additional uniqueness | Restrict profile delete; archive instead | Profile and achievement published. |
| `organizations.id` → `achievements.organization_id` | Organization 0..many achievements; achievement FK optional | No additional uniqueness | Restrict hard-delete while linked | If present, organization and achievement published. |
| `activities.id` → `achievements.activity_id` | Activity 0..many achievements; achievement FK optional | No additional uniqueness | Restrict hard-delete while linked | If present, activity and achievement published. |
| `achievements.id` → `achievement_media.achievement_id` | Achievement 0..many evidence links; link requires achievement | Composite PK includes achievement and asset | Remove link only | Achievement and all required parents published. |
| `media_assets.id` → `achievement_media.media_asset_id` | Asset 0..many evidence links; link requires asset | Composite PK includes achievement and asset | Restrict asset deletion while linked | Safe variant and public-scope link required. |
| `profiles.id` → `certificates.profile_id` | Profile 0..many certificates; certificate requires profile | No additional uniqueness | Restrict profile deletion; archive certificate | Certificate and profile published; private by default. |
| `achievements.id` → `certificates.achievement_id` | Achievement 0..many certificates; certificate FK optional | No additional uniqueness | Restrict achievement deletion while linked | If present, achievement and certificate published. |
| `organizations.id` → `certificates.organization_id` | Organization 0..many certificates; certificate FK optional | No additional uniqueness | Restrict organization deletion while linked | If present, organization and certificate published. |
| `media_assets.id` → `certificates.media_asset_id` | Asset 0..many certificate records; certificate FK optional | No additional uniqueness | Restrict asset deletion while referenced | Only a published certificate can expose its safe variant. |
| `hobbies(id, content_kind)` → `photography_collections(hobby_id, hobby_kind)` | Hobby 0..many photo collections; collection requires photography-kind hobby | Composite unique on hobby target; child `hobby_kind` fixed to photography | Restrict hobby deletion while collections exist; archive first | Hobby and collection both published. |
| `media_assets.id` → `photography_collections.cover_media_asset_id` | Asset 0..many covers; collection 0..1 cover | No uniqueness required | Restrict asset deletion while selected | Published hobby/collection plus ready safe variant. |
| `photography_collections.id` → `photographs.photography_collection_id` | Collection 0..many photos; photo requires collection | Recommended unique collection/order if ties disallowed | Restrict collection deletion; archive children/parent | Photo, collection, and Photography hobby all published. |
| `media_assets.id` → `photographs.media_asset_id` | Asset 0..many photographs; photograph requires one logical asset | Asset reuse allowed | Restrict asset deletion while any photo reference remains | Safe current thumbnail/display plus published photo/collection/hobby. |
| `hobbies(id, content_kind)` → `graphic_collections(hobby_id, hobby_kind)` | Hobby 0..many graphic collections; collection requires graphics-kind hobby | Composite unique on hobby target; child `hobby_kind` fixed to graphics | Restrict hobby deletion while collections exist; archive first | Hobby and collection both published. |
| `media_assets.id` → `graphic_collections.cover_media_asset_id` | Asset 0..many covers; collection 0..1 cover | No uniqueness required | Restrict asset deletion while selected | Published hobby/collection plus ready safe variant. |
| `graphic_collections.id` → `graphic_designs.graphic_collection_id` | Collection 0..many designs; design requires collection | Unique `(graphic_collection_id, slug)` | Restrict collection deletion; archive first | Design, collection, and Graphics hobby all published. |
| `graphic_designs.id` → `graphic_design_category_links.graphic_design_id` | Design 0..many category links; link requires design | Composite PK with category | Remove link explicitly | Categories resolve only through a published design chain. |
| `graphic_design_categories.id` → `graphic_design_category_links.graphic_design_category_id` | Category 0..many design links; link requires category | Same composite PK | Remove links before category hard-delete | Inherits design/collection/hobby publication. |
| `graphic_designs.id` → `graphic_design_media.graphic_design_id` | Design 0..many media links; link requires design | Composite PK includes design, asset, role | Remove link only | Design plus parents published; relationship must be public. |
| `media_assets.id` → `graphic_design_media.media_asset_id` | Asset 0..many design links; link requires asset | Composite PK includes design, asset, role | Restrict asset deletion while linked | Safe variant and public-scope relationship required. |
| `media_assets.id` → `media_files.media_asset_id` | Asset 0..many physical file rows; file requires asset | Unique asset/variant/account; one current row per variant | Restrict asset deletion while file exists | Registry/file row is never public by itself. |
| `storage_accounts.id` → `media_files.storage_account_id` | Account 0..many file rows; file requires account | Provider file ID unique within account | Restrict account deletion until files migrate/retire | Always private. |
| `media_assets.id` → `media_tags.media_asset_id` | Asset 0..many tag links; link requires asset | Composite PK with tag | Remove tag link only | Always private library metadata. |
| `tags.id` → `media_tags.tag_id` | Tag 0..many media links; link requires tag | Same composite PK | Remove links before tag hard-delete | Always private library metadata. |
| `audit_logs` target (`entity_type`, `entity_id`) | Target reference is intentionally not an FK | No FK/unique target constraint | Log survives target deletion; retention policy controls later cleanup | Always private. |

An external Auth ID copied into `audit_logs.actor_auth_user_id` is also intentionally not an FK; the nullable `actor_admin_user_id` is the relational membership link. No other polymorphic target reference is proposed.

## Media lifecycle flow diagrams

These diagrams describe future concepts only. They do not represent implemented upload, cache, or delete behavior.

### Upload

```mermaid
flowchart TD
  A[Portfolio Studio selects original] --> B[Browser-side JavaScript prepares thumbnail and optional sanitized display]
  B --> C[Send files and logical media UUID request to Cloudflare Worker]
  C --> D{Admin authorized?}
  D -->|No| X[Reject request; no file is exposed]
  D -->|Yes| E[Create pending media asset and physical-file metadata]
  E --> F[Worker uploads original and variants to private Google Drive using official API]
  F --> G{Drive upload completed?}
  G -->|No| H[Mark file pending or failed; retain retry/reconciliation state]
  G -->|Yes| I[Record provider ID, size, checksum, dimensions and upload time in Supabase]
  I --> J{Metadata and required variants verified?}
  J -->|Yes| K[Mark physical file ready; mark logical media asset ready]
  J -->|No| L[Keep non-public; retry metadata or variant processing]
  F --> M[Drive succeeded but metadata write failed]
  M --> N[Reconcile orphaned provider file; do not publish]
  N --> L
```

The original remains private. A sanitized display variant is required before public full-size delivery; thumbnail/display generation failure keeps the affected variant non-ready and non-public. A failed or partial upload is never treated as a ready asset.

### Public media retrieval

```mermaid
flowchart TD
  A[Public website requests internal media UUID and safe variant] --> B[Cloudflare Worker]
  B --> C[Query current publication, parent chain, relationship scope and current ready variant]
  C --> D{Eligible now?}
  D -->|No| E[Deny with non-revealing response; purge or bypass matching cache key]
  D -->|Check unavailable| F[Fail closed; do not serve cached content without current check]
  D -->|Yes| G[Only after check, look up Cloudflare Cache]
  G --> H{Safe cached response?}
  H -->|Yes| I[Return sanitized public response]
  H -->|No| J[Worker retrieves private file through official Google Drive API]
  J --> K[Cache only sanitized response by internal UUID and variant]
  K --> I
```

Every request passes a current publication check before a cache hit is returned. Unpublishing content purges its known cache keys; if purge is delayed, the Worker still denies later requests before consulting cached bytes. There is no public Drive URL or cache route that bypasses the Worker. Cache TTL, purge implementation, and race handling remain later design/implementation details.

### Media deletion

```mermaid
flowchart TD
  A[Administrator requests asset deletion] --> B[Worker verifies active administrator]
  B --> C[Count all direct and typed content references]
  C --> D{Any valid references remain?}
  D -->|Yes| E[Block physical deletion; remove or change references only by explicit content operation]
  D -->|No| F[Mark asset and files recoverably deletion-pending; remove from public projection]
  F --> G[Retention window and restoration check]
  G -->|Cancelled or reference reappeared| H[Restore active state or block deletion]
  G -->|Window passed and authorized| I[Delete each physical file through Worker and official Drive API]
  I --> J{All provider deletes confirmed?}
  J -->|No| K[Keep tombstone and failed state; retry/reconcile]
  J -->|Yes| L[Mark files deleted; finalize asset only after all references and files are resolved]
  L --> M[Append private audit event]
```

No physical file is deleted while any valid content FK or typed media relationship remains. Recovery duration and final confirmation policy are not set by the ERD.

## Preliminary dependency order for future SQL migrations

This is a dependency order, not a migration or execution request. The numbered Phase 2 implementation steps remain in `MASTER_PLAN.md`.

1. Treat Supabase `auth.users` as an existing managed prerequisite; do not create or alter it. Prepare common timestamp/validation helpers only in the later approved utility step.
2. Create `admin_users` because editable-record attribution, trusted write authorization, and audit membership depend on it.
3. Create independent shared foundations: `media_assets`, `storage_accounts`, and `tags`.
4. Create `media_files` and `media_tags`; they depend on the shared foundations.
5. Create root content/configuration: `sections`, `profiles`, `site_settings`, `organizations`, `organization_categories`, `hobbies`, and `software_projects` (respecting their media FKs, which are already available).
6. Create first-level relationships: `social_links`, `organization_category_links`, `organization_media`, `memberships`, `activities`, `photography_collections`, `graphic_collections`, and `software_project_media`.
7. Create dependent children: `leadership_positions`, `activity_media`, `achievements`, `achievement_media`, `certificates`, `photographs`, `graphic_designs`, `graphic_design_categories`, `graphic_design_category_links`, and `graphic_design_media`.
8. Create `home_featured_items` after every target type exists; its six typed target FKs depend on several domains.
9. `audit_logs` can be created after `admin_users`; its target identifier is deliberately not an FK, so it does not create a cycle with content tables. The planned Phase 2 sequence schedules audit implementation later.
10. Add/verify constraints and indexes with table migrations; create publication projections and RLS only after parent and child tables/relationships exist. Validate view/RLS behavior before public rollout.

No circular FK dependency was found. The typed joins, nullable optional context references, and lack of reverse media-to-content FKs keep the graph acyclic.

## Preliminary design validation

- **Entity inventory:** all 33 Step 2.2 application entities are represented. Supabase Auth is explicitly external. No additional entity was introduced in Step 2.3.
- **Foreign keys/cardinality:** typed join tables link both required parents; hobby collection type is constrained by composite FK; optional organization/activity/certificate/feature references are nullable. Common actor references are nullable admin FKs. The relationship register enumerates each FK and its publication/deletion behavior.
- **Featured content:** `home_featured_items` uses one of six typed FKs with an exactly-one-target check, not `(entity_type, entity_id)`. Unique enabled targets prevent duplicate active placements; target publication still gates display.
- **Audit references:** admin actor FK is nullable and set null on membership deletion while an Auth ID snapshot persists. `(entity_type, entity_id)` intentionally lacks FK to preserve logs across target deletion and support many entity types. Both exceptions are explicit.
- **Duplicate information:** common file metadata lives once per physical file; content captions/alt text live on content or typed relationship rows; organization/design categories have separate taxonomies.
- **Orphan handling:** database FKs prevent orphaned content relationships. Provider-side Drive objects can still orphan after a partial cross-system failure; pending/failed states and reconciliation are required later.
- **Deletion safety:** hard deletes are restricted for referenced content/assets/accounts; deleting a relationship cannot cascade into a physical file. Drive cleanup is staged, recoverable, reference-checked, and separately authorized.
- **Publication:** parent publication, relationship access scope, current file state, and safe variant are checked before Worker response/cache. Unpublished content must not be served from cache.
- **Privacy:** storage/account/provider IDs, admin rows, audit logs, drafts, and raw originals are private. The Worker exposes only allowlisted public projections and internal media UUIDs.
- **Scale/practicality:** 33 entities include several small typed join tables for integrity. The design supports 2,500–3,000 photographs and 5–10 daily visitors without storing binaries in PostgreSQL; pagination and FK/slug indexes remain required in later steps. The storage estimate does not promise the free quota is sufficient.
- **PostgreSQL/Supabase:** types and composite FKs are standard PostgreSQL features; `jsonb` is limited to redacted audit metadata. Auth is referenced, not recreated. RLS/view ownership behavior requires tests in Step 2.12.
- **Rendering:** Mermaid blocks are GitHub-compatible syntax by design, but no Mermaid renderer/browser check was run. Rendering is not claimed as verified.

## Changes from Step 2.2

- No entities were added or removed; the final application-owned count remains 33.
- The Step 2.2 question about the public access boundary is resolved: Cloudflare Workers are the primary public API and media-delivery layer. Base tables remain private; safe projections are used behind the Worker.
- `storage_accounts.warning_thresholds_percent` now records the owner-approved 70%, 85%, and 95% warning levels. Provider quota snapshots remain distinct from calculated file totals.
- The audit model now includes `actor_admin_user_id` as a nullable FK plus immutable `actor_auth_user_id` snapshot. The target `(entity_type, entity_id)` remains an intentional non-FK exception.
- Recoverable deletion, permanent deletion authorization, no deletion while valid references remain, and manual administrator authorization/no public registration are explicit.
- The step adds diagrams, a full relationship register, conceptual media lifecycle flows, and a preliminary dependency order only. No implementation was done.

## Remaining design decisions

The core architectural recommendations in this ERD are approved. Later implementation still needs exact deletion retention duration/confirmation, Drive quota refresh and warning delivery channel, image sanitization rules and variant dimensions, Worker cache TTL/purge/race behavior, and the exact permitted home-feature target set. These do not change the ERD's primary relationships and are tracked in `DATABASE_ENTITY_DESIGN.md` for the relevant implementation steps.
