import { defineI18n } from 'fumadocs-core/i18n';

export const locales = ['en', 'fr', 'es', 'zh-cn'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  'zh-cn': '简体中文',
};

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'fr', 'es', 'zh-cn'],
  parser: 'dir',
  hideLocale: 'never',
});
