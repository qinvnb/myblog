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
    role: '独立开发者 · 工具作者 · 摄影记录者',
    tagline: '记录总是必要的……',
    bio: '所敬有此间无量苦痛，所敬有余之未易初心。专注于桌面效率工具、AI Agent 宿主插件与本地工程体验打磨，也用镜头收集日常里的微光。',
  },
  en: {
    name: 'Merck Alkmooce',
    handle: '@qinvnb',
    role: 'Indie Developer · Toolmaker · Photographer',
    tagline: 'Keeping records is always necessary...',
    bio: 'What I revere is the endless suffering in this world. What I revere is the original intention I have never abandoned. Building native desktop utilities, AI agent harness plugins, and capturing quiet frames.',
  },
  ja: {
    name: 'メルク・アルクモース',
    handle: '@qinvnb',
    role: '個人開発者 · ツール制作 · フォトグラファー',
    tagline: '記録を残すのは常に必要です……',
    bio: '私が敬重するのは、この世に満ちる果てしない苦しみである。私が敬重するのは、私が決して変えていない最初の思いである。デスクトップアプリや AI Agent プラグインの開発と、光影の記録を続けています。',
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
      'zh-cn': '零客户端冗余 JS 的现代内容与作品展示框架',
      en: 'Modern content-driven web framework with zero unnecessary client JS',
      ja: '高速で軽量なコンテンツ主導の Web フレームワーク',
    },
  },
  {
    name: 'TypeScript',
    url: 'https://www.typescriptlang.org/',
    description: {
      'zh-cn': '端到端严格类型约束的集合 Schema 与站点架构',
      en: 'End-to-end strict typing across content schemas and site utilities',
      ja: 'スキーマとユーティリティ全体の厳格な型安全性',
    },
  },
  {
    name: 'Tailwind CSS v4',
    url: 'https://tailwindcss.com/',
    description: {
      'zh-cn': '克制留白、深浅主题与精确排版系统',
      en: 'Design tokens, dark mode, and editorial responsive typography',
      ja: 'クリーンな余白とダークモード対応のデザインシステム',
    },
  },
  {
    name: 'GitHub Pages',
    url: 'https://pages.github.com/',
    description: {
      'zh-cn': '通过 GitHub Actions 自动构建并发布静态产物',
      en: 'Automated CI build and static deployment via GitHub Actions',
      ja: 'GitHub Actions による自動ビルドと静的ホスティング',
    },
  },
];
