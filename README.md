# Tanglee Academic & Tang OS Studio

An academic website and minimalist interactive desktop studio with two views of the same work:

- `/`: the concise academic homepage.
- `/retro/`: an interactive 3D studio desk presentation projecting the live desktop screen.
- `/retro/desktop/`: the direct Tang OS interactive desktop, with research notes, personal links, a Terminal, a wallpaper picker, and a Dock navigation chooser.
- `/resume/`: the print source for the academic profile PDF.
- `/academic/`: compatibility redirect to the homepage, retaining query and hash.
- `/macos/`: compatibility redirect to the studio.

## Local preview

Run `bundle install` once if needed, then `bash preview-local.sh` for the
academic site and studio at <http://127.0.0.1:4003/>.
In another terminal, run `bash ../blog/preview-local.sh` for the blog on port 4000.
The local config connects the two previews. Earlier checkouts are in `../history/`.

## Editing

All editable site, desktop, 3D bookshelf, and academic content lives in **one single YAML file**: **`_data/config.yml`**, cleanly partitioned by module:

- `site_identity`: site URLs (`blog_url`, `github_url`) and Globe/Weather host city (`Beijing`).
- `apps`: Desktop Dock, window, and folder titles (`en` / `zh`).
- `read_me`: `Read Me` window references & tech stack summary.
- `about_me`: `About Me（个人）` window bio, pinned portrait, `研究方向` / `Resume` links.
- `research`: `Research（研究）` window heading and path. Publications and talks default to the academic profile entries.
- `blogs`, `projects`, `photography`, `ai_gallery`: Desktop folder items and prompt/photo collections.
- `bookcase`: 3D studio bookshelf plaques and the `books` list. The list selects which books appear and sets their order within each shelf.
- `academic`: academic homepage (`/`) and resume PDF (`/resume/`) profile, bio, publications, talks & awards.

The academic layout is in `_layouts/academic.html`; its screen and print styles
are in `_sass/layout/`. The desktop has independent HTML, CSS, and JavaScript
under `retro/`, `assets/css/scene-desktop.css`, and `assets/js/retro.js`.
The 3D studio presentation uses `macbook-air.css`, `macbook-air.js`, and the
Three.js hybrid WebGL + CSS3D renderer (`macbook-studio-*.mjs`); its screen is
the actual `1440×900` desktop document in a same-origin iframe. Clicking directly
on the laptop screen zooms in and activates that same frame without reloading
state. On phones a lightweight 2.5D desk scene replaces WebGL: tap the phone on the desk to pick it up. The translucent glass shell and app
surfaces live in `macos-shell.css` and `macos-apps.css` under an original,
brand-neutral **Tang OS** design language.

The desktop opens locked in each new session with a 3×3 pattern inspired by
[the author's lock game](https://github.com/tl2cents/lock-game). Any legal nine-point
path using eight distinct unoriented slopes unlocks it for that session. Control
Center can lock it again. The academic site and public files remain directly accessible.
The standalone [original lock game](https://tang.cat/lock-game/) remains separate.

Terminal uses the official xterm.js renderer and a browser-only command subset,
including a virtual filesystem and selected OpenSSL-style operations. It uses
no host shell, persistent command storage or network requests. See
[supported commands and limits](docs/terminal.md).

Wallpapers offers eight illustrated backgrounds with saved selection, responsive
images, ambient motion and a global English/Chinese switch. The Dock has a fixed
order with keyboard navigation, mobile scrolling, and a right-hand navigation
chooser for visiting the Academic Homepage or Personal Blog. The sunny wallpaper
retains a PixiJS study shader (`docs/pixi-study.md`) with local water shimmer,
ripples, curtain/foliage motion and desk-lamp lighting.

## Refresh the résumé PDF

With the academic preview running, install the optional development dependencies
with `npm install`, then run `npm run export:resume`. The exporter prints the
same academic content with expanded paper details and saves the PDF into
`assets/files/` for both website views.
