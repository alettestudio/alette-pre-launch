# Alette Waitlist Site

## What's in here
- `index.html` — the whole site (one page, two-step form). This file is fully
  self-contained: the logo, background texture, and both font weights are embedded
  directly inside it as base64, so it works correctly no matter how it's opened —
  double-clicked locally, dragged into a browser, or deployed as-is. No separate
  `assets/` or `fonts/` folder is required for the site to render.
- `assets/` and `fonts/` — the original source files, kept here for your reference
  and in case you want to swap any of them out later.
- `netlify/functions/count.js` — powers the live "119 → +1 per submission" counter
- `netlify.toml` — tells Netlify where the function lives
- `package.json` — the one dependency the counter function needs (`@netlify/blobs`,
  Netlify's free built-in storage)

## Deploying (important: use GitHub, not drag-and-drop)
The counter needs the serverless function to run, and Netlify only builds functions
properly on a **Git-connected deploy** — drag-and-drop of a plain folder won't install
the `@netlify/blobs` dependency.

1. Create a new GitHub repo and push this whole folder to it (only `index.html`,
   `netlify.toml`, `package.json`, and `netlify/` are actually needed to deploy —
   `assets/` and `fonts/` are just backups of the originals).
2. In Netlify: **Add new site → Import an existing project → GitHub** → pick the repo.
3. Leave build settings as-is (there's no build command needed — `netlify.toml` handles it).
4. Deploy. Netlify will give you a live URL like `alette-studio.netlify.app`.

## Turning on form notifications
Once deployed, go to **Site settings → Forms → Form notifications** in Netlify and add
an email notification so every waitlist submission lands in your inbox automatically.

## Things to swap in later
- **Instagram / WhatsApp links**: currently placeholder `#` — update the two `href`
  attributes in `index.html` (search for `whatsapp-link` and `instagram-link`).
- **Colors, copy, slider ranges**: all easy one-line changes whenever you're ready.

