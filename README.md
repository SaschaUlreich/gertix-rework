# gertix-rework

Rebuild of the gertix.studio home page with Astro and Sveltia CMS.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server on http://localhost:4321 |
| `npm run build` | Static build into `dist/` |
| `npm run fetch-assets` | Download images, videos, Lottie and footer graphic into `public/media/` |
| `npm run fetch-assets -- --with-licensed-fonts` | Also download ITC Avant Garde Gothic Pro (only with a valid licence) |

Until `fetch-assets` has run, media is loaded from the original site. The Lottie animation and the
footer hover effect only work with self-hosted files. Without the licensed headline font, Jost is used.

## Structure

- `src/content/pages/*.yml` – pages, each a list of blocks
- `src/content/business-areas`, `src/content/exhibitions` – entries with a fixed structure
- `src/content/settings/site.yml` – navigation, contact, footer, form endpoints
- `src/components/blocks/` – one component per block (markup, styles, script)
- `src/components/BlockRenderer.astro` – maps a block `type` to its component
- `public/admin/` – Sveltia CMS (`/admin/`), configured in `config.yml`

## Adding a block

1. Create `src/components/blocks/MyBlock.astro`
2. Register it in `BlockRenderer.astro`
3. Add its fields to the schema in `src/content.config.ts`
4. Add it to `blocks.types` in `public/admin/config.yml`
