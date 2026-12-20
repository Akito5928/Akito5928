export const translations = {
  ja: {
    nav: { home: 'ホーム', about: 'プロフィール', projects: 'プロジェクト', blog: 'ブログ', links: 'リンク', contact: 'お問い合わせ' },
    skip: '本文へスキップ',
  },
  en: {
    nav: { home: 'Home', about: 'About', projects: 'Projects', blog: 'Blog', links: 'Links', contact: 'Contact' },
    skip: 'Skip to content',
  },
} as const;

export type Locale = keyof typeof translations;
