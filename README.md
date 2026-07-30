# Portfolio

Apple-style portfolio site. React + Tailwind v4 + Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## What to customize before launch

1. **`src/data/projects.js`** — replace the 3 placeholder projects with your
   own. Keep the problem → build → result structure; it's what makes clients
   trust you.
2. **`src/components/Work.jsx`** — swap the `PROJECT SCREENSHOT` placeholder
   div for a real `<img src="/projects/yourshot.png" />` per project. Drop
   screenshots in `public/projects/`.
3. **`src/components/Hero.jsx`** — change the `HEADLINE` constant and the
   paragraph under it to your own pitch.
4. **`src/components/Contact.jsx`** — update the email and WhatsApp link.
5. **`src/components/Footer.jsx`** — update GitHub/LinkedIn links.
6. **Colors** — everything lives in `src/index.css` under `@theme`. Change
   `--color-accent` to rebrand the whole site in one line.
7. **Favicon / title** — edit `index.html` and replace `public/vite.svg`.

## Deploy to Netlify

**Option A — drag and drop:**
```bash
npm run build
```
Then drag the generated `dist/` folder onto app.netlify.com/drop.

**Option B — connect GitHub (recommended, auto-deploys on push):**
1. Push this project to a GitHub repo.
2. On Netlify: New site from Git -> pick the repo.
3. Build command: `npm run build` / Publish directory: `dist`
   (already set in `netlify.toml`, Netlify will detect it automatically).
4. Deploy. Every push to `main` redeploys automatically.

## Adding a custom domain

Netlify -> Site settings -> Domain management -> Add a domain. Point your
registrar's DNS to Netlify's nameservers, or add a CNAME if keeping DNS
elsewhere.
