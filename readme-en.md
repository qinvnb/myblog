# QINVNB Personal Site

[中文](README.md) | English

[Visit the site](https://qinvnb.github.io/) · [Deployment workflow](.github/workflows/deploy.yml)

Personal brand, open-source project showcase, photography gallery, and technical blog built with **Astro 7 + TypeScript + Tailwind CSS v4**, featuring trilingual localization (**简体中文 / English / 日本語**), light/dark/system themes, KaTeX math, Mermaid diagrams, Pagefind search, and build-time OpenGraph PNG generation.

## Project Structure

- `src/content/projects/{zh-cn,en,ja}/`: Open-source project pages, screenshots, and install links
- `src/content/posts/{zh-cn,en,ja}/`: Markdown blog posts with KaTeX, Mermaid, and dual-theme Shiki highlighting
- `src/content/gallery/`: Photography and visual gallery metadata
- `src/views/` & `src/pages/`: Shared localized views and Astro routes
- `src/pages/og/[...slug].png.ts`: Build-time OG image generator via `@resvg/resvg-js`

## Local Development

Requires **Node.js >= 22.23.4** (Node 24 recommended).

```sh
git clone https://github.com/qinvnb/qinvnb.github.io.git
cd qinvnb.github.io
npm install
npm run dev
```

Open [http://localhost:4321/](http://localhost:4321/) to preview locally.

### Typecheck & Production Build

```sh
npm run check   # Runs astro check && tsc --noEmit
npm run build   # Builds dist/ and generates the Pagefind search index
npm run preview # Previews the production build locally
```

Pushing to `main` triggers GitHub Actions to run type checks, build the site, generate the search index, and deploy `dist/` to `gh-pages`.
