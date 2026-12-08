# QINVNB 个人站点

中文 | [English](readme-en.md)

[访问站点](https://qinvnb.github.io/) · [部署工作流](.github/workflows/deploy.yml)

基于 **Astro 7 + TypeScript + Tailwind CSS v4** 构建的个人品牌、开源项目展示、摄影画廊与技术博客站点，支持 **简体中文 / English / 日本語** 三语切换与深浅外观主题。

## 主要目录

- `src/content/projects/{zh-cn,en,ja}/`：开源项目展示与安装说明
- `src/content/posts/{zh-cn,en,ja}/`：博客文章（支持 KaTeX 数学公式、Mermaid 图表与 Shiki 双主题代码高亮）
- `src/content/gallery/`：摄影与视觉作品集配置
- `src/views/` & `src/pages/`：多语言页面视图与路由
- `src/pages/og/[...slug].png.ts`：构建期自动生成社交分享预览图（OG PNG）

## 本地开发与构建

环境要求：**Node.js >= 22.23.4**（推荐 Node 24）。

```sh
git clone https://github.com/qinvnb/qinvnb.github.io.git
cd qinvnb.github.io
npm install
npm run dev
```

打开 [http://localhost:4321/](http://localhost:4321/) 进行本地开发预览。

### 类型检查与生产构建

```sh
npm run check   # 运行 astro check 与 tsc --noEmit
npm run build   # 构建静态站点至 dist/ 并生成 Pagefind 搜索索引
npm run preview # 本地预览生产构建产物
```

推送到 `main` 分支后，GitHub Actions 会自动安装依赖、校验类型、构建站点与索引，并将 `dist/` 发布至 `gh-pages` 分支。
