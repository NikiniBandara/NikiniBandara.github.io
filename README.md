# Nikini Bandara — Portfolio

Public portfolio built with React, Vite, and React Router's `HashRouter`, hosted on GitHub Pages. The public site is accessible without authentication.

## Run locally

Use Node.js 20.19+ or 22.12+ for the current Vite version.

```bash
npm ci
npm run dev
```

Create a production build with `npm run build`; run the configured lint check with `npm run lint`. This repository currently has no automated test script.

## Live Website: nikinibandara.github.io

## Main routes

- `/#/`
- `/#/software-projects`
- `/#/community-clubs-societies`
- `/#/hobbies`
- `/#/hobbies/photography`
- `/#/hobbies/photography/:collection`
- `/#/hobbies/graphics`

Old `/#/projects`, `/#/extra`, `/#/photography`, and `/#/graphics` links redirect to the corresponding new locations.

## Project notes

- [Master plan](docs/MASTER_PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Development progress](docs/DEVELOPMENT_PROGRESS.md)
- [Phase 1 report](docs/PHASE_01_REPORT.md)
- [Photography notes](PHOTOGRAPHY-README.md)

Future admin, Worker API, and database code are documented in their planned directories and are not implemented in this phase.
