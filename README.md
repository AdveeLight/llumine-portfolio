# Llumine portfolio

Astro + Decap CMS, hosted on Cloudflare. Instrument Serif + Helvetica Now Display.

## Run it on your computer
1. `npm install` (once, and again whenever package.json changes)
2. `npm run dev` then open http://localhost:4321
3. `npm run build` checks the production build.

## Your fonts
- Instrument Serif installs from npm automatically.
- Helvetica Now Display: put your licensed `.woff2` files in `public/fonts/` with the names in `public/fonts/README.txt`. Until then the site uses Helvetica Neue / Arial.

## Page colours (tones)
Five tones are defined in `src/styles/tokens.css`: cream (primary), ink (secondary), blue, violet, orange. Each page picks one in its `<Base tone="...">` line; each project picks one in the editor ("Page colour"). The identity is being revised, so change the hex values at the top of tokens.css and the whole site follows. Contrast was checked for every tone: text on field is 4.7:1 to 17:1; muted text is set so it stays at or above 4.5:1.

## Logo
Add `public/logo.svg` (single colour, `fill="currentColor"`) and it replaces the text wordmark in the header.

## Home page video
In the editor: Site settings, Home page video. Upload an MP4 (keep it under about 15 MB, Cloudflare allows 25 MB per file) and an optional poster image. It plays silently on loop, has a pause button, and stays paused for visitors who prefer reduced motion.

## Add or edit projects
Use `/admin` once the editor login is set up, or add a file to `src/content/projects/` by copying an existing one. Fields: category (filter tag), page colour, cover, gallery, order, show on home page, published.

## Deploy
Pushing to GitHub rebuilds the site on Cloudflare. The project needs `wrangler.jsonc` in the root:

```json
{
  "name": "llumine-portfolio",
  "compatibility_date": "2026-12-17",
  "assets": { "directory": "./dist", "not_found_handling": "404-page" }
}
```

## Still to set up
The editor login (`/admin`) needs a GitHub OAuth app and a small login helper on Cloudflare. Then set `repo:` and `base_url:` in `public/admin/config.yml`.
