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
`public/logo.svg` (the Llumine wordmark, single colour) is drawn in the header and takes each page's text colour. Replace the file to change the logo. `public/logo-lockup.svg` is the stacked version with STUDIOS; `public/favicon.svg` is the browser-tab icon; `public/og.png` is the link-preview image.

## Home page video
In the editor: Site settings, Home page video. Upload an MP4 (keep it under about 15 MB, Cloudflare allows 25 MB per file) and an optional poster image. It plays silently on loop, has a pause button, and stays paused for visitors who prefer reduced motion.

## Add a new project (case study)
1. In `/admin`, Projects, **New Project**. (Or duplicate `src/content/projects/template-case-study.md`, which shows every block.)
2. Fill the basics: title, client, year, role, summary, cover, category.
3. **Brand colour**: paste the client's main brand colour as a 6-digit hex (for example `#14213d`). The page background becomes that colour; text, muted text, buttons, footer and the closing band are chosen automatically and checked for readable contrast. If the build log says `[contrast]`, set "Text colour" to light or dark, or nudge the colour slightly. No brand colour? Pick a preset page colour instead.
4. **Page headline / Logo**: optional. A logo (SVG or PNG, the version that reads on the brand colour) replaces the text headline, as on large brand pages.
5. **Case study sections**: add blocks in order. Big statement, Text, Image or video, Image group, Giant words, Colour palette, Client quote. Drag to reorder.
6. **My role**: groups such as Strategy, Identity, Digital, each with a list.
7. Set Published on, and Show on home page if you want it on the home page. Save. The site rebuilds in about a minute.

## Add or edit projects (older method)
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


## Identity and content notes (January 2027)
- Colours and type come from the Llumine Studios identity file: Charcoal #292929, Soft White #F4F1EB, Blue Violet #7165C7, Warm Gold #D2B477, Muted Violet #AAA6BC. Page tones: cream, ink, violet, gold, lilac (see `src/styles/tokens.css`).
- Logos in `public/` were extracted directly from the Illustrator file (`logo.svg` wordmark, `logo-lockup.svg`, `logo-lockup-light.svg`, `favicon.svg`).
- Contact form: create a free key at web3forms.com, then paste it into Site settings, "Contact form key". Until a key is set the Contact page shows an email button instead.
- Upwork is linked from the footer only.
