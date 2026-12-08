import type { Locale } from './i18n';

export interface AuthorPersona {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  bio: string;
}

export const SITE = {
  brand: 'QINVNB',
  url: 'https://qinvnb.github.io',
  githubUrl: 'https://github.com/qinvnb',
  email: 'mailto:qinvnb@gmail.com',
  emailAddress: 'qinvnb@gmail.com',
  defaultKeywords: ['QINVNB', 'Astro', 'TypeScript', 'DeepSeek Harness', 'Cursor Usage', 'Photography'],
};

export const PERSONA: Record<Locale, AuthorPersona> = {
  'zh-cn': {
    name: '芩叶昔风',
    handle: '@qinvnb',
    role: '开发者 / 摄影',
    tagline: '记录总是必要的……',
    bio: '所敬有此间无量苦痛，所敬有余之未易初心。平时写一些桌面小工具、DSH 插件和命令行脚本，偶尔拍些照片。',
  },
  en: {
    name: 'Merck Alkmooce',
    handle: '@qinvnb',
    role: 'Developer / Photographer',
    tagline: 'Keeping records is always necessary...',
    bio: 'What I revere is the endless suffering in this world. What I revere is the original intention I have never abandoned. Building small desktop tools, DSH plugins, and CLI scripts, alongside photography.',
  },
  ja: {
    name: 'メルク・アルクモース',
    handle: '@qinvnb',
    role: '開発・写真',
    tagline: '記録を残すのは常に必要です……',
    bio: '私が敬重するのは、この世に満ちる果てしない苦しみである。私が敬重するのは、私が決して変えていない最初の思いである。デスクトップツールや DSH プラグイン、CLI スクリプトの開発と写真を続けています。',
  },
};

export interface AboutLink {
  name: string;
  url: string;
  description: Record<Locale, string>;
}

export const STACK_LINKS: AboutLink[] = [
  {
    name: 'Astro 7',
    url: 'https://astro.build/',
    description: {
      'zh-cn': '静态站点生成与内容集合',
      en: 'Static site generation and content collections',
      ja: '静的サイト生成とコンテンツ管理',
    },
  },
  {
    name: 'TypeScript',
    url: 'https://www.typescriptlang.org/',
    description: {
      'zh-cn': '站点配置与脚本类型检查',
      en: 'Type checking across site config and utilities',
      ja: 'サイト設定とユーティリティの型チェック',
    },
  },
  {
    name: 'Tailwind CSS v4',
    url: 'https://tailwindcss.com/',
    description: {
      'zh-cn': '页面样式与深浅色主题',
      en: 'Styling and light/dark theme tokens',
      ja: 'スタイリングとライト・ダークテーマ',
    },
  },
  {
    name: 'GitHub Pages',
    url: 'https://pages.github.com/',
    description: {
      'zh-cn': 'GitHub Actions 自动构建并发布',
      en: 'Automated builds and static hosting via GitHub Actions',
      ja: 'GitHub Actions による自動ビルドとホスティング',
    },
  },
];
