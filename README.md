# André Monteiro — personal site

Static portfolio and CV for GitHub Pages at https://andrefbm.github.io.
Plain HTML, CSS and JavaScript. No build step or runtime dependencies.

## Design

A personal portfolio led by André's name, role and an interactive project notebook.
The opening notes explain real decisions from the partner app, supplier
integrations and shipping API tests. Manrope carries the text; Instrument Serif is
kept for the surname, the notebook title and figures. Text never goes below 13px,
touch targets are at least 44px on phones, and ↗ marks external links only.

| Colour | Hex | Role |
| --- | --- | --- |
| Black olive | `#282C20` | Text, featured project and career section |
| Alabaster | `#E8E5D8` | Main background and inverse text |
| Butterlight | `#E8CA78` | Accents, project highlight and contact section |

The site opens in its light palette. The theme button remembers the visitor’s
choice under `am-theme-v2`. Mobile navigation, keyboard focus, reduced motion,
print styles and the Ctrl/⌘ K command palette are included.

## Files

- `index.html` — content, metadata and interactive project notes
- `pt.html` — complete static Portuguese (Portugal) version
- `locales/pt-PT.json` — reviewed translations for the Portuguese page
- `tools/build_locales.py` — regenerate `pt.html` after editing English content
- `language.js` — language preference and translated interaction messages
- `styles.css` — colours, typography, layouts and responsive states
- `script.js` — project notes, navigation, theme, email copy and command palette
- `404.html` — standalone not-found page
- `sitemap.xml`, `robots.txt` — both language pages, for search engines
- `assets/Andre_Monteiro_CV.pdf`, `assets/Andre_Monteiro_CV_PT.pdf` — downloadable CV in each language
- `assets/og-card.png` — social preview (1200 × 630)
- `assets/og-card-pt.png` — Portuguese social preview (1200 × 630)
- `assets/favicon.svg` — site icon

Fonts are self-hosted in `assets/fonts/`, with their SIL Open Font Licenses and
system fallbacks. No third-party font requests are needed. Project descriptions
live in `index.html`; command palette actions live in `script.js`.

The opening notebook uses native `details` elements, so its notes can be opened
with a pointer or keyboard, including without JavaScript. Each note links to its
full project. To refresh the social images after a design change, run
`python tools/render_social.py` (optional; requires Python Playwright and Chromium).

## Languages

The header offers **EN / PT** on desktop and mobile. Both pages work without
JavaScript and have their own language metadata, canonical URL and hreflang links.
The Portuguese version uses European Portuguese (`pt-PT`).

- English: `index.html?lang=en` (explicit English, even with a saved PT preference)
- Portuguese: `pt.html`

With JavaScript, the choice is remembered in `am-language`, the root landing page
honours that preference and switching keeps the current section. The 404 page,
command palette, theme labels and copy feedback also use the selected language.
Each page links to the CV PDF in its own language.

After updating English content, update the matching entries in
`locales/pt-PT.json` and run `python tools/build_locales.py`. This script uses only
Python's standard library. Commit the generated `pt.html` alongside the source;
GitHub Pages does not need to run a build. Runtime interaction translations are
maintained separately in `language.js`.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000 --bind 127.0.0.1`
in this directory and visit http://localhost:8000.

## Backup

The original site is preserved in
`backups/site-before-redesign-20261216-130613.zip`, including its HTML, CSS,
JavaScript, README, 404 page and assets. Extract it into a separate directory to
view the old version. The archive excludes Git history and local tool metadata.

`backups/` and `.preview/` are local-only and ignored by Git.
