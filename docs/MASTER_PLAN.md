# Dynamic Portfolio — Master Plan

## Goal

Evolve the existing public portfolio into a database-driven site whose content an authorized administrator can manage through a separate CMS. Public pages remain available without login. Only authorized administrators may create, edit, upload, publish, unpublish, archive, or delete content.

Complete one development phase at a time. Do not start a later phase until the current phase has been reviewed and approved.

## Confirmed public site structure

The main navigation has exactly four destinations, in this order:

1. Home
2. Software Projects
3. Community Service, Clubs & Societies
4. Hobbies

```text
Portfolio
├── Home
├── Software Projects
│   └── Individual Projects
├── Community Service, Clubs & Societies
│   ├── Leo Club
│   ├── Computer Science Student Community
│   ├── Independent Community Service
│   └── Future Organizations
└── Hobbies
    ├── Photography
    │   ├── Collections
    │   ├── Museum-style Galleries
    │   └── Full-quality Image Popups
    ├── Graphics
    │   └── Design Collections
    └── Future Hobbies
```

Photography and Graphics are hobby destinations, not main navigation tabs. Organization records should support multiple category tags while maintaining one canonical page per organization.

## Planned routes

Use hash routes so GitHub Pages can serve direct navigation without server rewrite rules:

```text
/#/
/#/software-projects
/#/software-projects/:slug
/#/community-clubs-societies
/#/community-clubs-societies/:organization
/#/community-clubs-societies/:organization/projects/:slug
/#/hobbies
/#/hobbies/photography
/#/hobbies/photography/:collection
/#/hobbies/graphics
/#/hobbies/graphics/:collection
```

Keep old Photography, Graphics, Software Projects, and Extra Curricular hash links working through redirects where practical. Preserve the exact label `Community Service, Clubs & Societies`.

## Planned technology and hosting

- Public frontend: React + Vite
- Public hosting and source control: GitHub Pages and GitHub
- CI/CD: GitHub Actions
- Database: Supabase PostgreSQL
- Authentication: Supabase Auth, admin-only, with public registration disabled
- Media storage: Google Drive through the official API and OAuth 2.0
- Backend: Cloudflare Workers
- Admin frontend: React + Vite on Cloudflare Pages
- Image caching: Cloudflare Cache
- Thumbnail generation: browser-side JavaScript
- Future storage-provider abstraction to support migration

Target cost is $0/month subject to provider limits and eligibility. Initial expected scale is about 2,500–3,000 photographs at about 5 MB per original, 5–10 daily visitors, and one administrator. Preserve original quality, optimize separate gallery thumbnails, and remove sensitive photo metadata from public delivery.

## Future Portfolio Studio scope

Portfolio Studio will include Dashboard, Home Management, Software Projects, Community Service/Clubs/Societies (Organizations, Memberships, Positions, Projects, Events, Achievements), Hobbies (Photography and Graphics collections, media, uploads), Media Library, Navigation Management, Storage Management, Settings, and Logout.

Future behavior includes secure admin-only authentication with no public registration; CRUD; draft, published, and archived states; bulk photo uploads; original quality retention; automatic thumbnails; captions and alt text; collection management; duplicate detection; shared media; multiple organization categories; storage monitoring; pagination and lazy loading; secure image delivery; backups and recovery; audit logs; and future provider migration.

## Development phases

1. Existing project audit, restructuring, and navigation.
2. Supabase database schema and security policies.
3. Google Drive API and OAuth integration.
4. Cloudflare Workers backend API.
5. Secure admin authentication.
6. Admin dashboard foundation.
7. Shared media library.
8. Image uploads, thumbnails, and storage monitoring.
9. Dynamic photography galleries.
10. Software Projects management.
11. Community Service, Clubs & Societies management.
12. Graphics management.
13. Home page management.
14. Draft and publication workflows.
15. Caching and performance optimization.
16. Production deployment.
17. Security testing.
18. Backup and recovery.
19. Full system testing.
20. Future scalability preparation.

This repository change covers Phase 1 only. No backend, database, credentials, deployment, or external account setup is included.
