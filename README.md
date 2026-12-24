# Llumine portfolio

Deuwel Yusuf | Llumine Studios. Built with Astro (the site), Decap CMS (the editor at `/admin`), GitHub (storage) and Cloudflare Pages (hosting).

## 1. Run it on your computer

You need **Node 22.23.4 or newer** (get the current LTS from nodejs.org), Git, and VS Code.

```bash
npm install
npm run dev
```

Open http://localhost:4321. Every change you save in VS Code appears instantly.

## 2. Add your images (no credits needed)

Every project currently shows a lettered placeholder. To add real images:

**Easiest: use the editor (once the CMS is live, see step 6).** Open `/admin`, open a project, and use the Cover image and Gallery fields. Uploads are saved into `public/uploads/` automatically.

**Without the editor:**
1. Compress the image first (squoosh.app). Aim for under 500 KB, landscape, about 1600 x 900.
2. Put the file in `public/uploads/`, for example `atlas-cover.jpg`.
3. Open the project file in `src/content/projects/` and set `cover: "/uploads/atlas-cover.jpg"`.
4. For more images, add them under `gallery:` like this:
   ```yaml
   gallery:
     - image: "/uploads/atlas-guidelines.jpg"
       caption: "Brand guidelines cover"
   ```

## 3. Add, change or delete a project without the CMS

- **Add:** copy any file in `src/content/projects/`, rename it (this becomes the URL, so use lowercase and hyphens), and change the fields. The text under the second `---` is the "What I did" section.
- **Change:** edit the file and save.
- **Delete:** delete the file, or set `published: false` to hide it without deleting.
- **Order:** lower `order` numbers appear first. `featured: true` shows it on the home page.

## 4. Put it on GitHub

1. Create a new empty repository on github.com (name it `llumine-portfolio`, leave "add a README" unticked).
2. In VS Code's terminal, inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/llumine-portfolio.git
   git push -u origin main
   ```

## 5. Publish with Cloudflare Pages (free pages.dev address)

1. In the Cloudflare dashboard, go to Workers & Pages, then Create, then Pages, then Connect to Git.
2. Choose the `llumine-portfolio` repository.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. If the build fails with a Node version error, add an environment variable `NODE_VERSION` set to `22.23.4` (or newer) and redeploy.
5. When it finishes you get an address like `https://llumine-portfolio.pages.dev`.
6. Put that address in `astro.config.mjs` (`site:`) and in `public/admin/config.yml` (`site_url` and `display_url`), then commit and push.

## 6. Turn on the editor at /admin

The editor needs a login helper so it can save changes to GitHub. This is the one fiddly part, and we will do it together once the site is live. In outline:

1. Create a GitHub OAuth app.
2. Deploy a small login helper to Cloudflare (a Worker, for example sveltia-cms-auth).
3. In `public/admin/config.yml`, set `repo:` to `YOUR-USERNAME/llumine-portfolio` and `base_url:` to your Worker address.

**To try the editor on your own computer first** (no login helper needed):
1. In `public/admin/config.yml`, remove the `#` in front of `local_backend: true`.
2. In one terminal run `npm run dev`, in a second run `npm run cms`.
3. Open http://localhost:4321/admin/ and add, edit or delete a project.
4. Put the `#` back before you push to GitHub.

## 7. Everyday routine

Edit a project (in `/admin` or in VS Code), then publish. With the editor, clicking Publish commits to GitHub and Cloudflare rebuilds the site in about a minute. In VS Code, run `git add .`, `git commit -m "Update"` and `git push`.

## Project map

| Path | What it is |
| --- | --- |
| `src/content/projects/` | One file per project |
| `src/content/testimonials/` | Client quotes (the template file is hidden until you publish a real one) |
| `src/content/settings/site.json` | Name, headline, email, Upwork link, services |
| `src/styles/tokens.css` | Colours, fonts, spacing: change the look here |
| `src/pages/` | Home, work, case study template, about, contact, 404 |
| `src/content.config.ts` | The list of project fields |
| `public/admin/config.yml` | The editor's fields (keep in step with `content.config.ts`) |
| `public/uploads/` | Uploaded images |
