# Photography — Minimal editorial design

This update keeps the existing React/Vite project and five portfolio destinations. Only Photography and the shared navigation have been designed; the other pages retain their original placeholder descriptions. A small photography entry link was added to Home.

## Run locally

Use a Node version compatible with your existing Vite 8 project (Node 22.12+ or 20.19+), then run:

```bash
npm install
npm run dev
```

Production build: `npm run build`. Deploy the generated `dist` directory through your GitHub Pages build/deployment workflow. The project uses `HashRouter` so deep gallery links work on static GitHub Pages without rewrite rules. This changes the page URLs to `/#/photography`, `/#/photography/birds`, etc.

## Add your real photos

1. Place images in `public/photography/` (create the directory if needed).
2. Open `src/photographyData.js`. Each collection contains a `photos` array. Replace demo entries with objects like:

```js
{ id: 'b1', title: 'A quiet morning', caption: 'Your real caption.',
  src: '/photography/kingfisher.jpg', alt: 'Kingfisher on a branch', demo: false }
```

The collection tile uses the first image in a collection. All counts update automatically. Add or remove photos from the arrays to change the galleries. Keep at least one photo per collection. Use compressed JPEG or WebP files, and provide useful alt text. The demo footer disappears automatically once all images in the current view have `demo: false`. The title serves as the image caption; add optional additional caption text to each photo entry.

Demo URLs point to external Unsplash sample visuals; not verified in this environment and some may be unavailable. Illustrative offline fallbacks are deliberately labeled DEMO ARTWORK. The sample titles and captions are not claims about your own photography. Do not publish the demos as your own work. Replace all of them before deploying your portfolio.

## Structure
- `src/Photography.jsx`: React route adapter
- `src/photographyView.js`: collection/gallery markup, native dialog and interaction logic
- `src/photographyData.js`: collections and photo data
- `src/photography.css`: photography visual design
- `src/Layout.jsx` / `src/Layout.css`: shared responsive sidebar and mobile navigation
- `src/App.jsx`: routes and existing placeholder pages

## Testing
Standalone HTML uses the same photography data, rendering logic and CSS. Browser checks exercised all five collections, horizontal scrolling, gallery grid, next/previous via arrow keys, Escape, backdrop and X closing, mobile layout and back navigation. React build could not be run here because npm dependencies were not cached and network installation was unavailable. Run `npm install`, `npm run lint`, and `npm run build` on your machine before deployment.
