# Digital Dante–style site (starter)

This is a **Next.js + Tailwind** starter for a scholarly reading site:
- *Work / canto* navigation
- Reader view with tabs (Poem, translations, commentary, images)
- Build-time search index (client-side search)

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add / edit content

### Cantos
Add JSON files like:

`content/divine-comedy/inferno/03.json`

(Use two-digit filenames: `01.json`, `02.json`, ...)

### Section pages
Edit JSON files in:

`content/pages/*.json`

## Build search index

```bash
npm run build
npm start
```

`npm run build` generates `public/search-index.json`.

## Hosting
- **Vercel** (recommended): import repo, deploy.
- **Netlify**: build command `npm run build`, publish `.next`.

## Rights & permissions
Only publish texts, translations, images, and commentary you have rights to distribute.
