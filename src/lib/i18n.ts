export const LOCALES = ['zh-cn', 'en', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh-cn';

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  ogLocale: string;
  label: string;
  shortLabel: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  'zh-cn': {
    code: 'zh-cn',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: '简体中文',
    shortLabel: '中文',
  },
  en: {
    code: 'en',
    htmlLang: 'en-US',
    ogLocale: 'en_US',
    label: 'English',
    shortLabel: 'EN',
  },
  ja: {
    code: 'ja',
    htmlLang: 'ja-JP',
    ogLocale: 'ja_JP',
    label: '日本語',
    shortLabel: '日本語',
  },
};

export interface UIDictionary {
  nav: {
    home: string;
    projects: string;
    posts: string;
    gallery: string;
    about: string;
    archives: string;
  };
  hero: {
    badge: string;
    exploreProjects: string;
    readBlog: string;
    aboutMe: string;
  };
  sections: {
    featuredProjects: string;
    featuredProjectsSub: string;
    viewAllProjects: string;
    latestPosts: string;
    latestPostsSub: string;
    viewAllPosts: string;
    viewArchives: string;
    photography: string;
    photographySub: string;
    viewGallery: string;
  };
  projects: {
    pageTitle: string;
    pageDescription: string;
    all: string;
    categories: {
      desktop: string;
      plugin: string;
      cli: string;
    };
    status: {
      active: string;
      maintained: string;
      experimental: string;
    };
    featuredBadge: string;
    details: string;
    sourceCode: string;
    install: string;
    installCommand: string;
    copyCommand: string;
    copied: string;
    highlights: string;
    screenshots: string;
    overview: string;
    backToProjects: string;
    techStack: string;
    releaseNotes: string;
  };
  posts: {
    pageTitle: string;
    pageDescription: string;
    archivesTitle: string;
    archivesDescription: string;
    tagsTitle: string;
    tagsDescription: string;
    allTags: string;
    readingTime: (minutes: number) => string;
    toc: string;
    previousPost: string;
    nextPost: string;
    relatedPosts: string;
    backToPosts: string;
    copyCode: string;
    copiedCode: string;
    licenseLabel: string;
    licenseText: string;
    postCount: (count: number) => string;
    onlyAvailableIn: string;
  };
  gallery: {
    pageTitle: string;
    pageDescription: string;
    all: string;
    categories: {
      landscape: string;
      artwork: string;
      street: string;
    };
    close: string;
    previous: string;
    next: string;
  };
  about: {
    pageTitle: string;
    pageDescription: string;
    connect: string;
    stack: string;
    photoCaption: string;
  };
  search: {
    buttonLabel: string;
    placeholder: string;
    emptyPrompt: string;
    noResults: string;
    devNotice: string;
    close: string;
  };
  theme: {
    label: string;
    light: string;
    dark: string;
    system: string;
  };
  language: {
    label: string;
  };
  footer: {
    tagline: string;
    rss: string;
    sitemap: string;
    builtWith: string;
  };
  notFound: {
    title: string;
    heading: string;
    description: string;
    backHome: string;
    openSearch: string;
  };
}

export const UI: Record<Locale, UIDictionary> = {
  'zh-cn': {
    nav: {
      home: '首页',
      projects: '项目',
      posts: '文章',
      gallery: '摄影',
      about: '关于',
      archives: '归档',
    },
    hero: {
      badge: 'Developer · Maker · Photographer',
      exploreProjects: '浏览项目作品',
      readBlog: '阅读技术笔记',
      aboutMe: '关于我',
    },
    sections: {
      featuredProjects: '精选项目',
      featuredProjectsSub: '桌面应用、编辑器扩展、Agent 插件与实用脚本工具',
      viewAllProjects: '查看全部项目',
      latestPosts: '近期文章',
      latestPostsSub: '工具沉淀、工程实践与日常记录',
      viewAllPosts: '所有文章',
      viewArchives: '时间归档',
      photography: '光影画廊',
      photographySub: '独立视觉与摄影作品集',
      viewGallery: '进入画廊',
    },
    projects: {
      pageTitle: '项目与作品',
      pageDescription: '开源桌面应用、DeepSeek Harness 插件与效率工具集',
      all: '全部',
      categories: {
        desktop: '桌面端 / 扩展',
        plugin: 'DSH 插件',
        cli: 'CLI / 脚本',
      },
      status: {
        active: '活跃维护',
        maintained: '稳定可用',
        experimental: '实验探索',
      },
      featuredBadge: '精选',
      details: '查看详情',
      sourceCode: 'GitHub 源码',
      install: '下载 / 安装',
      installCommand: '快捷安装命令',
      copyCommand: '复制命令',
      copied: '已复制',
      highlights: '核心特性',
      screenshots: '界面截图与演示',
      overview: '项目详细介绍',
      backToProjects: '返回项目列表',
      techStack: '技术栈',
      releaseNotes: '发行版',
    },
    posts: {
      pageTitle: '文章笔记',
      pageDescription: '技术指南、效率参考与开发随笔',
      archivesTitle: '文章归档',
      archivesDescription: '按年份梳理的所有历史文章',
      tagsTitle: '标签索引',
      tagsDescription: '按主题标签浏览文章',
      allTags: '全部标签',
      readingTime: (m) => `约 ${m} 分钟阅读`,
      toc: '目录导航',
      previousPost: '上一篇',
      nextPost: '下一篇',
      relatedPosts: '相关阅读',
      backToPosts: '返回文章列表',
      copyCode: '复制',
      copiedCode: '已复制',
      licenseLabel: '版权协议',
      licenseText: '本文采用 CC BY-NC-SA 4.0 国际许可协议进行许可，转载请注明出处并保持相同方式共享。',
      postCount: (c) => `共 ${c} 篇`,
      onlyAvailableIn: '部分文章仅提供中文版本',
    },
    gallery: {
      pageTitle: '摄影与视觉画廊',
      pageDescription: '独立影像、光影记录与视觉创作',
      all: '全部作品',
      categories: {
        landscape: '风景光影',
        artwork: '视觉插画',
        street: '城市街拍',
      },
      close: '关闭 (Esc)',
      previous: '上一张',
      next: '下一张',
    },
    about: {
      pageTitle: '关于我',
      pageDescription: '关于 QINVNB / 芩叶昔风 与这个个人网站',
      connect: '联系方式与主页',
      stack: '本站构建栈',
      photoCaption: '梦中的花海 · 作者：芩叶昔风',
    },
    search: {
      buttonLabel: '搜索',
      placeholder: '搜索项目、文章、标签...',
      emptyPrompt: '输入关键词快速检索项目、文章与标签（支持中/英/日）。',
      noResults: '未找到匹配内容，请尝试其他关键词。',
      devNotice: '当前处于开发预览模式，请先执行一次 build 以生成 Pagefind 搜索索引。',
      close: '关闭',
    },
    theme: {
      label: '切换外观主题',
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
    },
    language: {
      label: '切换语言',
    },
    footer: {
      tagline: '记录总是必要的……',
      rss: 'RSS 订阅',
      sitemap: '站点地图',
      builtWith: '基于 Astro 与 TypeScript 构建',
    },
    notFound: {
      title: '404 · 页面未找到',
      heading: '404 — 页面去往别处了',
      description: '你访问的地址可能已迁移或不存在，可以返回首页或通过搜索直达内容。',
      backHome: '返回首页',
      openSearch: '站内搜索',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      posts: 'Blog',
      gallery: 'Gallery',
      about: 'About',
      archives: 'Archives',
    },
    hero: {
      badge: 'Developer · Maker · Photographer',
      exploreProjects: 'Explore Projects',
      readBlog: 'Read Blog',
      aboutMe: 'About',
    },
    sections: {
      featuredProjects: 'Featured Projects',
      featuredProjectsSub: 'Desktop apps, IDE extensions, Agent plugins & developer utilities',
      viewAllProjects: 'View all projects',
      latestPosts: 'Latest Writing',
      latestPostsSub: 'Technical guides, engineering notes & workflows',
      viewAllPosts: 'All articles',
      viewArchives: 'Archives',
      photography: 'Visual Gallery',
      photographySub: 'Independent photography and visual studies',
      viewGallery: 'Open gallery',
    },
    projects: {
      pageTitle: 'Projects',
      pageDescription: 'Open-source desktop apps, DeepSeek Harness plugins, and developer tools',
      all: 'All',
      categories: {
        desktop: 'Desktop & IDE',
        plugin: 'DSH Plugins',
        cli: 'CLI & Scripts',
      },
      status: {
        active: 'Active',
        maintained: 'Maintained',
        experimental: 'Experimental',
      },
      featuredBadge: 'Featured',
      details: 'Details',
      sourceCode: 'Source on GitHub',
      install: 'Install / Download',
      installCommand: 'Quick Install',
      copyCommand: 'Copy',
      copied: 'Copied',
      highlights: 'Key Highlights',
      screenshots: 'Screenshots & Interface',
      overview: 'Overview & Architecture',
      backToProjects: 'Back to projects',
      techStack: 'Tech Stack',
      releaseNotes: 'Releases',
    },
    posts: {
      pageTitle: 'Blog',
      pageDescription: 'Technical references, tooling guides, and engineering notes',
      archivesTitle: 'Archives',
      archivesDescription: 'Chronological timeline of published articles',
      tagsTitle: 'Tags',
      tagsDescription: 'Browse articles by topic',
      allTags: 'All tags',
      readingTime: (m) => `${m} min read`,
      toc: 'On this page',
      previousPost: 'Previous',
      nextPost: 'Next',
      relatedPosts: 'Related reading',
      backToPosts: 'Back to blog',
      copyCode: 'Copy',
      copiedCode: 'Copied',
      licenseLabel: 'License',
      licenseText: 'Licensed under CC BY-NC-SA 4.0. Attribution required for non-commercial sharing.',
      postCount: (c) => `${c} ${c === 1 ? 'post' : 'posts'}`,
      onlyAvailableIn: 'Some posts are only available in Chinese',
    },
    gallery: {
      pageTitle: 'Photography & Gallery',
      pageDescription: 'Selected photography and visual works',
      all: 'All works',
      categories: {
        landscape: 'Landscape',
        artwork: 'Visual Art',
        street: 'Street',
      },
      close: 'Close (Esc)',
      previous: 'Previous',
      next: 'Next',
    },
    about: {
      pageTitle: 'About',
      pageDescription: 'About Merck Alkmooce (QINVNB) and this personal site',
      connect: 'Connect',
      stack: 'Built With',
      photoCaption: 'The Sea of Flowers in Dream · Author: Merck Alkmooce',
    },
    search: {
      buttonLabel: 'Search',
      placeholder: 'Search projects, posts, tags...',
      emptyPrompt: 'Type keywords to search across projects, posts, and tags.',
      noResults: 'No matching results found.',
      devNotice: 'Search index is generated at build time. Run a production build to test Pagefind.',
      close: 'Close',
    },
    theme: {
      label: 'Appearance theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    language: {
      label: 'Switch language',
    },
    footer: {
      tagline: 'Keeping records is always necessary...',
      rss: 'RSS Feed',
      sitemap: 'Sitemap',
      builtWith: 'Built with Astro & TypeScript',
    },
    notFound: {
      title: '404 · Page Not Found',
      heading: '404 — Page Not Found',
      description: 'The page you requested may have moved or does not exist.',
      backHome: 'Back to Home',
      openSearch: 'Search Site',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      projects: 'プロジェクト',
      posts: '記事',
      gallery: 'ギャラリー',
      about: 'について',
      archives: 'アーカイブ',
    },
    hero: {
      badge: 'Developer · Maker · Photographer',
      exploreProjects: 'プロジェクトを見る',
      readBlog: '記事を読む',
      aboutMe: 'プロフィール',
    },
    sections: {
      featuredProjects: '注目プロジェクト',
      featuredProjectsSub: 'デスクトップアプリ、拡張機能、Agent プラグイン、自動化ツール',
      viewAllProjects: 'すべて見る',
      latestPosts: '最新の記事',
      latestPostsSub: '技術メモ、ツール整理、開発ノート',
      viewAllPosts: '記事一覧',
      viewArchives: 'アーカイブ',
      photography: 'フォトギャラリー',
      photographySub: '写真とビジュアル作品のコレクション',
      viewGallery: 'ギャラリーへ',
    },
    projects: {
      pageTitle: 'プロジェクト',
      pageDescription: 'オープンソースのデスクトップアプリ、DeepSeek Harness プラグイン、開発ツール集',
      all: 'すべて',
      categories: {
        desktop: 'デスクトップ / IDE',
        plugin: 'DSH プラグイン',
        cli: 'CLI / スクリプト',
      },
      status: {
        active: '開発中',
        maintained: '安定版',
        experimental: '実験的',
      },
      featuredBadge: '注目',
      details: '詳細を見る',
      sourceCode: 'GitHub ソース',
      install: 'インストール / ダウンロード',
      installCommand: 'インストールコマンド',
      copyCommand: 'コピー',
      copied: 'コピー済み',
      highlights: '主な機能',
      screenshots: 'スクリーンショット',
      overview: '概要とアーキテクチャ',
      backToProjects: 'プロジェクト一覧へ',
      techStack: '技術スタック',
      releaseNotes: 'リリース',
    },
    posts: {
      pageTitle: '記事',
      pageDescription: '技術リファレンス、開発メモ、ツールまとめ',
      archivesTitle: 'アーカイブ',
      archivesDescription: '公開記事の年別一覧',
      tagsTitle: 'タグ一覧',
      tagsDescription: 'タグ別に記事を探す',
      allTags: 'すべてのタグ',
      readingTime: (m) => `約 ${m} 分で読めます`,
      toc: '目次',
      previousPost: '前の記事',
      nextPost: '次の記事',
      relatedPosts: '関連記事',
      backToPosts: '記事一覧へ戻る',
      copyCode: 'コピー',
      copiedCode: 'コピー済み',
      licenseLabel: 'ライセンス',
      licenseText: '本記事は CC BY-NC-SA 4.0 ライセンスのもとで公開されています。',
      postCount: (c) => `${c} 件`,
      onlyAvailableIn: '一部の記事は中国語のみで公開されています',
    },
    gallery: {
      pageTitle: 'フォトギャラリー',
      pageDescription: '写真とビジュアル作品の記録',
      all: 'すべて',
      categories: {
        landscape: '風景',
        artwork: 'アート',
        street: 'スナップ',
      },
      close: '閉じる (Esc)',
      previous: '前へ',
      next: '次へ',
    },
    about: {
      pageTitle: 'について',
      pageDescription: 'メルク・アルクモース (QINVNB) と本サイトについて',
      connect: 'リンク・連絡先',
      stack: '使用技術',
      photoCaption: '夢の中の花の海 · 作者：芩叶昔风',
    },
    search: {
      buttonLabel: '検索',
      placeholder: 'プロジェクト・記事・タグを検索...',
      emptyPrompt: 'キーワードを入力してプロジェクトや記事を検索します。',
      noResults: '一致する結果が見つかりませんでした。',
      devNotice: '検索インデックスはビルド時に生成されます。本番ビルド後に確認してください。',
      close: '閉じる',
    },
    theme: {
      label: 'テーマ切替',
      light: 'ライト',
      dark: 'ダーク',
      system: 'システム',
    },
    language: {
      label: '言語切替',
    },
    footer: {
      tagline: '記録を残すのは常に必要です……',
      rss: 'RSS フィード',
      sitemap: 'サイトマップ',
      builtWith: 'Astro & TypeScript で構築',
    },
    notFound: {
      title: '404 · ページが見つかりません',
      heading: '404 — ページが見つかりません',
      description: 'お探しのページは移動または削除された可能性があります。',
      backHome: 'ホームへ戻る',
      openSearch: 'サイト内検索',
    },
  },
};

export function localePath(locale: Locale, subPath = '/'): string {
  const normalized = subPath.startsWith('/') ? subPath : `/${subPath}`;
  const withTrailing =
    normalized === '/' ? '/' : normalized.endsWith('/') ? normalized : `${normalized}/`;

  if (locale === DEFAULT_LOCALE) {
    return withTrailing;
  }
  return withTrailing === '/' ? `/${locale}/` : `/${locale}${withTrailing}`;
}

export function formatDate(date: Date, locale: Locale): string {
  const map: Record<Locale, string> = {
    'zh-cn': 'zh-CN',
    en: 'en-US',
    ja: 'ja-JP',
  };
  return new Intl.DateTimeFormat(map[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function buildAllLocaleUrls(subPath: string): Record<Locale, string> {
  return {
    'zh-cn': localePath('zh-cn', subPath),
    en: localePath('en', subPath),
    ja: localePath('ja', subPath),
  };
}
