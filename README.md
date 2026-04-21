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

## GitHub remote and push

Repository: [Mart305/AI-History](https://github.com/Mart305/AI-History).

```bash
cd /path/to/AI-History
git branch -M main
git remote add origin https://github.com/Mart305/AI-History.git
git push -u origin main
```

If `.git/config` cannot be edited in your environment, push once without saving the remote:

```bash
git push https://github.com/Mart305/AI-History.git main:main
```

### If GitHub already has a first commit (README only)

```bash
git fetch origin
git merge origin/main --allow-unrelated-histories -X ours --no-edit
git push -u origin main
```

## Publish on GitHub Pages

1. In the repo: **Settings → Pages → Build and deployment → Branch**: choose **`main`**, folder **`/` (root)**, save.
2. After the workflow or Pages build finishes, the site is at **https://mart305.github.io/AI-History/** (project Pages URL for this repo).

`index.html` already includes `og:url` and `rel="canonical"` for that URL. If you rename the repo or user, update those two tags to match.

## Layout

- `Readings/` — plain-text and RTF copies of assigned readings (not committed if you prefer; this repo includes them for study).
- `index.html`, `css/`, `js/`, `data/` — static site at repository root (works with GitHub Pages from `/`).

## AI use

The site’s structure, copy-editing, and front-end code were developed with assistance from a coding agent. Interpretive claims are intended to align with the readings in `Readings/`; always verify against the originals for graded work.
