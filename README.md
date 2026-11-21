# Lili Tang

My academic homepage and Tang OS, an interactive desktop inside a 3D study built with Three.js and CSS3D.

[Academic homepage](https://tang.cat/) · [Tang OS Studio](https://tang.cat/retro/) · [Blog](https://blog.tang.cat/)

The studio draws inspiration from [Henry Heffernan](https://henryheffernan.com/), [Maxime Heckel](https://blog.maximeheckel.com/), and [Josh W. Comeau](https://www.joshwcomeau.com/about-josh/).

## Architecture

- `/` and `/resume/` render the academic homepage and print résumé from the same Jekyll layout and YAML data. The layout lives in [`_layouts/academic.html`](_layouts/academic.html), with styles in [`_sass/`](_sass/).
- [`/retro/`](retro/index.html) renders the study with Three.js and WebGL. CSS3D aligns a live, same-origin desktop iframe with the laptop screen. On phones, a lightweight 2D desk puts the same desktop inside a phone without loading the 3D scene.
- [`/retro/desktop/`](retro/desktop/index.html) opens Tang OS directly. Its windows, wallpaper picker, and xterm.js Terminal run in the browser. The scene and desktop modules live in [`assets/js/`](assets/js/), and the desktop styles live in [`assets/css/`](assets/css/).

## Build and preview

Use Node.js 24 with npm and Ruby 3.3 with Bundler, matching the GitHub Actions build. Run these commands from the repository root.

```sh
npm ci
npm run build:desktop
bundle install
bash preview-local.sh
```

Open [the local academic homepage](http://127.0.0.1:4003/) or [the studio](http://127.0.0.1:4003/retro/). Jekyll reloads on template, style, and YAML changes. Rerun `npm run build:desktop` after changing a bundled JavaScript entry or its dependencies.

To build and validate the production site with the repository's settings, run the following after building the desktop assets. The generated site is in `_site/`.

```sh
JEKYLL_ENV=production bundle exec jekyll build
node tools/check-pages.mjs _site
```

## Configuration

Edit [`_data/config.yml`](_data/config.yml) to change the content shared by the site and the desktop.

| Key | What it controls |
| --- | --- |
| `academic` | Academic profile, bio, interests, experience, news, publications, talks, and awards. The print résumé uses the same content. |
| `site_identity` | Owner name, blog and GitHub links, and the location used by the globe and weather widgets. |
| `apps`, `read_me`, `about_me`, `research` | Desktop labels and window content. Research reuses the academic publications and talks. |
| `blogs`, `projects`, `photography`, `ai_gallery`, `bookcase` | Desktop collections and the titles and order of books in the studio. |

Put referenced images in `assets/images/` and downloadable files in `assets/files/`. Set the site title, description, and public origin in [`_config.yml`](_config.yml). [`_config.local.yml`](_config.local.yml) overrides the origin and blog link for local preview.

## Fork and deploy

1. Fork the repository, clone your fork, and replace the content and assets using the configuration above. Set `url` in `_config.yml` to your site's public origin, such as `https://<owner>.github.io` or your custom domain. Keep the repository subpath out of `url`.
2. Update the expected origin and blog link in [`tools/check-pages.mjs`](tools/check-pages.mjs) to match your configuration. Update any checked asset paths you rename.
3. In your fork, enable Actions if prompted, then select **Settings → Pages → Source → GitHub Actions**. Push to `main` or run [the deploy workflow](.github/workflows/deploy.yml) manually. It builds the desktop bundles and Jekyll pages, checks the published files, and deploys them. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The workflow supplies the Pages base path automatically. A project site normally uses `/<repo>/`, while a user site such as `<owner>.github.io` serves from the root. If using a custom domain, configure it in GitHub Pages and at your DNS provider. [GitHub Pages custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
