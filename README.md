# Portfolio: plain-language guide
Colors: olive #a69f4e (surfaces), red #8a0901 (text/links), amber #eaa247 (accents), body text near-black #1d1a14.
Search the whole folder for **PLACEHOLDER** to find everything you still need to upload or write.

## Add a project
1. Put images in `assets/images/<category>/<project-name>/` (WebP, long edge max 2000px, under 400KB each).
2. Copy one block in `js/projects.js` and edit it. Set `featured:true` only for your 4-6 best.
3. Duplicate `work/template.html` as `work/<slug>.html` and set `data-project="<slug>"` to match.
Alt text: one sentence saying what the image shows. Show only pieces you want more of.
`sample-menu` is a demo entry: delete it before launch.
## Fonts
Put `BlodeStarkly.woff2/.woff` and `BrowalliaNew.woff2/.woff` in `assets/fonts/`. If Blode Starkly is missing, Georgia is used automatically.
## Publish on GitHub Pages
Create repo → upload all files (including `.nojekyll`) → Settings → Pages → Deploy from branch `main` / root → optional custom domain.
## Contact form
Create a free form at formspree.io, then replace `YOUR_FORM_ID` in `index.html`.
## Pre-launch checklist
PLACEHOLDER search is empty · alt text on every image · all links tested · checked on phone · share image at `assets/images/share.jpg` (1200×630) · `[SITE URL]` and `[BRACKETS]` replaced · Lighthouse run.

## Fast way to add many projects
1. On your computer, organise: `assets/images/<category>/<project-name>/` (categories: branding, social-media, brand-proposals, mockups, web-pages, thumbnails, flyers-menus). Name the main image `cover`.
2. Open `tools/admin.html` (double-click). Pick your `assets/images` folder, tick Featured, fill titles, download `projects.js`.
3. Upload the `assets` folder and the new `js/projects.js` to GitHub (GitHub Desktop is easiest for many files). Project pages are automatic: no page to duplicate. Keep `tools/` on your computer only.
