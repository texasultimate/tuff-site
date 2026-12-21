# Texas Men's Ultimate website

The site for TUFF and Graze, the Texas men's club ultimate teams. Built with Next.js (App Router) and TypeScript, styled with plain CSS / CSS modules, deployed on Vercel.

**Captains updating content: see [CONTENT.md](CONTENT.md).** No React code needed.

## Run it locally

Requires Node.js 20.9 or newer (developed on Node 26).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload. |
| `npm run build` | Production build. Also checks every content file and fails with a clear message if one is invalid. |
| `npm start` | Serve the production build locally. |
| `npm run lint` | Lint the code. |

## Deploy

Push the repo to GitHub and import it in Vercel. No settings or environment variables needed. Every push to the main branch redeploys.

## Where things live

```
app/                  routes: homepage (page.tsx) and one folder per nav tab
  globals.css         brand colors (CSS variables at the top), shared styles
components/           Nav, Hero, About, Schedule, Footer, PlaceholderPage
content/              site.json and schedule.json: the files captains edit
lib/content.ts        loads and validates the content files
lib/navigation.ts     the nav tabs
public/images/        photos and logo
public/videos/        optional hero video
```

To change the brand colors, edit `--color-orange`, `--color-white`, and `--color-black` at the top of `app/globals.css`.
