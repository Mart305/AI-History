# AI-History

Course materials: assigned readings and an interactive timeline website for historically framing artificial intelligence, cybernetics, machine learning, and critical data studies.

## View the site locally

From this directory, start a static server so links to `Readings/` resolve correctly:

```bash
cd /path/to/AI-History
python3 -m http.server 8765
```

Open [http://localhost:8765/](http://localhost:8765/) in your browser.

## Initialize Git

If this folder does not yet show up as a Git repository, run locally (outside restricted agent environments):

```bash
cd /path/to/AI-History
git init
git add -A
git commit -m "Initial commit: readings and course timeline site"
```

## Publish on GitHub Pages

1. Create a new empty repository on GitHub (for example `AI-History`).
2. Add this folder as the remote and push:

```bash
cd /path/to/AI-History
git branch -M main
git remote add origin https://github.com/YOUR_USER/AI-History.git
git push -u origin main
```

3. In the GitHub repo: **Settings → Pages → Build and deployment → Branch**: choose `main`, folder **`/` (root)**, save.
4. After Pages builds, the site will be at `https://YOUR_USER.github.io/AI-History/` with `index.html`, `Readings/`, and assets together.
5. Optional: in `index.html`, add `<meta property="og:url" content="https://YOUR_USER.github.io/AI-History/" />` so link previews resolve a canonical URL.

## Push from a machine that already has commits

```bash
cd /path/to/AI-History
git remote add origin https://github.com/YOUR_USER/AI-History.git
git push -u origin main
```

If `origin` already exists, use `git push -u origin main` only.

## Layout

- `Readings/` — plain-text and RTF copies of assigned readings (not committed if you prefer; this repo includes them for study).
- `index.html`, `css/`, `js/`, `data/` — static site at repository root (works with GitHub Pages from `/`).

## AI use

The site’s structure, copy-editing, and front-end code were developed with assistance from a coding agent. Interpretive claims are intended to align with the readings in `Readings/`; always verify against the originals for graded work.
