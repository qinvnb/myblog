# QINVNB 个人站点

中文 | [English](readme-en.md)

[访问站点](https://qinvnb.github.io/) · [部署工作流](.github/workflows/deploy.yml)

站点使用 Hugo 和 [Hugo Narrow](https://github.com/tom2almighty/hugo-narrow)。文章放在 `content/`，站点配置在 `hugo.yaml`，自定义样式在 `assets/css/custom/`。

## 本地预览

安装 [Hugo Extended](https://gohugo.io/installation/)，然后克隆仓库并拉取主题子模块。

```sh
git clone --recurse-submodules https://github.com/qinvnb/qinvnb.github.io.git
cd qinvnb.github.io
hugo server -D
```

打开 [http://localhost:1313/](http://localhost:1313/) 预览。使用已有克隆时，可以运行 `git submodule update --init --recursive` 补齐主题。

## 构建与部署

```sh
hugo --minify
```

构建结果在 `public/`。推送到 `main` 后，GitHub Actions 会拉取主题、构建站点，并将生成内容发布到 `gh-pages` 分支。
