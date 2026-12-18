# Hazrolizwan — Portfolio

A hand-built personal portfolio for **Muhammad Hazrolizwan Bin Hamdan**, designed for
GitHub Pages. No build step, no frameworks, no dependencies — just semantic HTML, CSS and
a little vanilla JavaScript.

The layout is editorial and type-led, wrapped in a warm **cream, forest-green, lime and
coral palette**: ivory paper, deep-green ink, lime highlights, coral accents, chunky
outlined cards, hard shadows, subtle dot-grid texture, a forest-tinted sunburst hero and
soft serif display type.

Inspired by the editorial, type-led portfolio examples in Figma's
[portfolio website examples](https://www.figma.com/resource-library/portfolio-website-examples/)
guide — oversized typography, generous whitespace, one strong accent colour, and project
stories that lead with the work.

## What's inside

```
portfolio/
├── index.html                  # The whole site (single page)
├── 404.html                    # Friendly GitHub Pages 404
├── assets/
│   ├── css/style.css           # Layout, components and responsive rules
│   ├── css/theme.css           # Cream, forest, lime & coral palette and surfaces
│   ├── js/main.js              # Nav, reveals, counters, modals, copy email
│   ├── img/og.jpg              # Social share image (1200 × 630)
│   ├── favicon.svg
│   └── resume/                 # Downloadable résumé PDF
├── .github/workflows/pages.yml # GitHub Actions deploy workflow
├── .nojekyll                   # Serve files as-is
├── robots.txt
└── sitemap.xml
```

## Preview locally

From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to GitHub Pages

### Option A — personal site (recommended)

The URL becomes **https://walbol.github.io**.

1. Create a new **public** repository named exactly `WalBol.github.io`.
2. Push the contents of this folder to its `main` branch.
3. In the repository, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
4. The included workflow deploys on every push to `main`.

```bash
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/WalBol/WalBol.github.io.git
git push -u origin main
```

If `WalBol.github.io` already exists, skip the `git init`/remote steps and push into it.

### Option B — project site

The URL becomes **https://walbol.github.io/portfolio/**.

1. Create a repository named `portfolio`.
2. Push this folder's contents to `main`.
3. Set **Settings → Pages → Source** to **GitHub Actions**.
4. Update the absolute URLs in `index.html` (`og:url`), `robots.txt` and `sitemap.xml`
   to include `/portfolio/`.

### Option C — no Actions

If you prefer the classic route: push `index.html` to a repository, open
**Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`.
The site has no build step, so this works immediately.

## Making it yours

| What | Where |
| --- | --- |
| Page copy, sections, project cards | `index.html` |
| Project case-study content (modal) | `projects` object in `assets/js/main.js` |
| Cream, forest, lime & coral palette and textures | `assets/css/theme.css` |
| Layout, spacing, responsive rules | `assets/css/style.css` |
| Résumé download | replace `assets/resume/Muhammad-Hazrolizwan-Resume.pdf` |
| Social share image | replace `assets/img/og.jpg` |

## Notes

- Fully responsive from 320 px up.
- Respects `prefers-reduced-motion`.
- Project cards open accessible native `<dialog>` case studies.
- The OhMyAsset and Ocean Market codebases are internal/academic and are not linked publicly.
- Public project links point to:
  - <https://github.com/WalBol/kos-hidup-kita>
  - <https://github.com/WalBol/job-mismatch>

---

Designed & built by hand. © Muhammad Hazrolizwan Bin Hamdan.
