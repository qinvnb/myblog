# QINVNB Personal Site

[中文](README.md) | English

[Visit the site](https://qinvnb.github.io/) · [Deployment workflow](.github/workflows/deploy.yml)

Personal blog and technical notes, built with Hugo and the [Hugo Narrow theme](https://github.com/tom2almighty/hugo-narrow). Articles live in `content/`, site configuration in `hugo.yaml`, and custom styles in `assets/css/custom/`.

## Preview locally

Install [Hugo Extended](https://gohugo.io/installation/) and clone the repository with the theme submodule.

```sh
git clone --recurse-submodules https://github.com/qinvnb/qinvnb.github.io.git
cd qinvnb.github.io
hugo server -D
```

Open [http://localhost:1313/](http://localhost:1313/) to preview the site. In an existing clone, run `git submodule update --init --recursive` if the theme is missing.

## Build and deploy

```sh
hugo --minify
```

The generated site is written to `public/`. A push to `main` triggers GitHub Actions to fetch the theme, build the site, and publish the generated files to the `gh-pages` branch.
