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
  snow: {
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
      exploreProjects: '查看项目',
      readBlog: '阅读文章',
      aboutMe: '关于',
    },
    sections: {
      featuredProjects: '项目',
      featuredProjectsSub: '桌面应用、DeepSeek Harness 插件与命令行工具',
      viewAllProjects: '全部项目',
      latestPosts: '文章',
      latestPostsSub: '常用参考与技术笔记',
      viewAllPosts: '全部文章',
      viewArchives: '归档',
      photography: '摄影',
      photographySub: '图片与摄影记录',
      viewGallery: '查看画廊',
    },
    projects: {
      pageTitle: '项目',
      pageDescription: '开源的桌面工具、DeepSeek Harness 插件与脚本项目',
      all: '全部',
      categories: {
        desktop: '桌面端 / 扩展',
        plugin: 'DSH 插件',
        cli: 'CLI / 脚本',
      },
      status: {
        active: '维护中',
        maintained: '稳定',
        experimental: '实验中',
      },
      details: '详情',
      sourceCode: 'GitHub 源码',
      install: '下载 / 安装',
      installCommand: '安装命令',
      copyCommand: '复制',
      copied: '已复制',
      highlights: '功能',
      screenshots: '截图',
      overview: '说明',
      backToProjects: '返回项目列表',
      techStack: '技术栈',
      releaseNotes: 'Releases',
    },
    posts: {
      pageTitle: '文章',
      pageDescription: '常用参考、工具记录与随笔',
      archivesTitle: '归档',
      archivesDescription: '按年份排列的所有文章',
      tagsTitle: '标签',
      tagsDescription: '按标签查看文章',
      allTags: '全部标签',
      readingTime: (m) => `约 ${m} 分钟阅读`,
      toc: '目录',
      previousPost: '上一篇',
      nextPost: '下一篇',
      relatedPosts: '相关文章',
      backToPosts: '返回文章列表',
      copyCode: '复制',
      copiedCode: '已复制',
      licenseLabel: '许可协议',
      licenseText: '本文采用 CC BY-NC-SA 4.0 许可协议发布，转载请注明出处并保持相同方式共享。',
      postCount: (c) => `共 ${c} 篇`,
      onlyAvailableIn: '部分文章目前仅有中文版',
    },
    gallery: {
      pageTitle: '摄影',
      pageDescription: '日常拍摄与视觉记录',
      all: '全部',
      categories: {
        landscape: '风景',
        artwork: '插画',
        street: '街拍',
      },
      close: '关闭 (Esc)',
      previous: '上一张',
      next: '下一张',
    },
    about: {
      pageTitle: '关于',
      pageDescription: '关于 QINVNB / 芩叶昔风',
      connect: '联系方式',
      stack: '站点构成',
      photoCaption: '梦中的花海 · 作者：芩叶昔风',
    },
    search: {
      buttonLabel: '搜索',
      placeholder: '搜索项目、文章、标签...',
      emptyPrompt: '输入关键词搜索项目、文章与标签（支持中/英/日）。',
      noResults: '未找到匹配内容。',
      devNotice: '开发模式下暂无搜索索引，运行 npm run build 后即可使用。',
      close: '关闭',
    },
    theme: {
      label: '切换主题',
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
    },
    language: {
      label: '切换语言',
    },
    snow: {
      label: '切换落雪特效',
    },
    footer: {
      tagline: '记录总是必要的……',
      rss: 'RSS',
      sitemap: 'Sitemap',
      builtWith: '基于 Astro 与 TypeScript 构建',
    },
    notFound: {
      title: '404 · 页面不存在',
      heading: '404 — 未找到页面',
      description: '访问的地址可能已移动或不存在，可以返回首页或使用站内搜索。',
      backHome: '返回首页',
      openSearch: '搜索',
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
      exploreProjects: 'Projects',
      readBlog: 'Blog',
      aboutMe: 'About',
    },
    sections: {
      featuredProjects: 'Projects',
      featuredProjectsSub: 'Desktop tools, DeepSeek Harness plugins, and CLI scripts',
      viewAllProjects: 'All projects',
      latestPosts: 'Writing',
      latestPostsSub: 'References and technical notes',
      viewAllPosts: 'All posts',
      viewArchives: 'Archives',
      photography: 'Gallery',
      photographySub: 'Selected photos and visual frames',
      viewGallery: 'View gallery',
    },
    projects: {
      pageTitle: 'Projects',
      pageDescription: 'Open-source desktop apps, DeepSeek Harness plugins, and CLI tools',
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
      details: 'Details',
      sourceCode: 'GitHub',
      install: 'Download / Install',
      installCommand: 'Install',
      copyCommand: 'Copy',
      copied: 'Copied',
      highlights: 'Features',
      screenshots: 'Screenshots',
      overview: 'Overview',
      backToProjects: 'Back to projects',
      techStack: 'Stack',
      releaseNotes: 'Releases',
    },
    posts: {
      pageTitle: 'Blog',
      pageDescription: 'References, tooling notes, and articles',
      archivesTitle: 'Archives',
      archivesDescription: 'All posts ordered by year',
      tagsTitle: 'Tags',
      tagsDescription: 'Browse posts by tag',
      allTags: 'All tags',
      readingTime: (m) => `${m} min read`,
      toc: 'On this page',
      previousPost: 'Previous',
      nextPost: 'Next',
      relatedPosts: 'Related posts',
      backToPosts: 'Back to blog',
      copyCode: 'Copy',
      copiedCode: 'Copied',
      licenseLabel: 'License',
      licenseText: 'Licensed under CC BY-NC-SA 4.0. Attribution required for non-commercial sharing.',
      postCount: (c) => `${c} ${c === 1 ? 'post' : 'posts'}`,
      onlyAvailableIn: 'Some posts are only available in Chinese',
    },
    gallery: {
      pageTitle: 'Gallery',
      pageDescription: 'Photography and visual frames',
      all: 'All',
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
      pageDescription: 'About Merck Alkmooce (QINVNB)',
      connect: 'Links',
      stack: 'Built With',
      photoCaption: 'The Sea of Flowers in Dream · Author: Merck Alkmooce',
    },
    search: {
      buttonLabel: 'Search',
      placeholder: 'Search projects, posts, tags...',
      emptyPrompt: 'Type keywords to search projects, posts, and tags.',
      noResults: 'No matching results found.',
      devNotice: 'Search index is generated on build. Run npm run build first.',
      close: 'Close',
    },
    theme: {
      label: 'Theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    language: {
      label: 'Language',
    },
    snow: {
      label: 'Toggle snowfall',
    },
    footer: {
      tagline: 'Keeping records is always necessary...',
      rss: 'RSS',
      sitemap: 'Sitemap',
      builtWith: 'Built with Astro & TypeScript',
    },
    notFound: {
      title: '404 · Page Not Found',
      heading: '404 — Page Not Found',
      description: 'The requested page may have moved or does not exist.',
      backHome: 'Back to Home',
      openSearch: 'Search',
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
      exploreProjects: 'プロジェクト',
      readBlog: '記事を読む',
      aboutMe: 'について',
    },
    sections: {
      featuredProjects: 'プロジェクト',
      featuredProjectsSub: 'デスクトップアプリ、DeepSeek Harness プラグイン、CLI ツール',
      viewAllProjects: 'すべて見る',
      latestPosts: '記事',
      latestPostsSub: '技術リファレンスとノート',
      viewAllPosts: '記事一覧',
      viewArchives: 'アーカイブ',
      photography: 'ギャラリー',
      photographySub: '写真とビジュアル記録',
      viewGallery: 'ギャラリーへ',
    },
    projects: {
      pageTitle: 'プロジェクト',
      pageDescription: 'デスクトップアプリ、DeepSeek Harness プラグイン、CLI ツール一覧',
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
      details: '詳細',
      sourceCode: 'GitHub',
      install: 'インストール',
      installCommand: 'インストール',
      copyCommand: 'コピー',
      copied: 'コピー済み',
      highlights: '機能',
      screenshots: 'スクリーンショット',
      overview: '概要',
      backToProjects: 'プロジェクト一覧へ',
      techStack: '構成',
      releaseNotes: 'Releases',
    },
    posts: {
      pageTitle: '記事',
      pageDescription: 'リファレンス、開発メモ、ノート',
      archivesTitle: 'アーカイブ',
      archivesDescription: '年別の記事一覧',
      tagsTitle: 'タグ',
      tagsDescription: 'タグ別に記事を探す',
      allTags: 'すべて',
      readingTime: (m) => `約 ${m} 分で読めます`,
      toc: '目次',
      previousPost: '前の記事',
      nextPost: '次の記事',
      relatedPosts: '関連記事',
      backToPosts: '記事一覧へ',
      copyCode: 'コピー',
      copiedCode: 'コピー済み',
      licenseLabel: 'ライセンス',
      licenseText: '本記事は CC BY-NC-SA 4.0 ライセンスのもとで公開されています。',
      postCount: (c) => `${c} 件`,
      onlyAvailableIn: '一部の記事は中国語のみです',
    },
    gallery: {
      pageTitle: 'ギャラリー',
      pageDescription: '写真とビジュアル作品',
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
      pageDescription: 'メルク・アルクモース (QINVNB) について',
      connect: 'リンク',
      stack: '使用技術',
      photoCaption: '夢の中の花の海 · 作者：芩叶昔风',
    },
    search: {
      buttonLabel: '検索',
      placeholder: 'プロジェクト・記事・タグを検索...',
      emptyPrompt: 'キーワードを入力して検索します。',
      noResults: '一致する結果が見つかりませんでした。',
      devNotice: '検索インデックスはビルド時に生成されます。',
      close: '閉じる',
    },
    theme: {
      label: 'テーマ',
      light: 'ライト',
      dark: 'ダーク',
      system: 'システム',
    },
    language: {
      label: '言語',
    },
    snow: {
      label: '降雪エフェクト切替',
    },
    footer: {
      tagline: '記録を残すのは常に必要です……',
      rss: 'RSS',
      sitemap: 'Sitemap',
      builtWith: 'Astro & TypeScript で構築',
    },
    notFound: {
      title: '404 · ページが見つかりません',
      heading: '404 — ページが見つかりません',
      description: 'お探しのページは移動または削除された可能性があります。',
      backHome: 'ホームへ',
      openSearch: '検索',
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
