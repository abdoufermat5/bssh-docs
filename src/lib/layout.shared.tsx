import { i18n, type Locale } from '@/lib/i18n';
import { repoUrl } from '@/lib/github';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  fr: {
    displayName: 'Français',
    search: 'Rechercher',
    searchNoResult: 'Aucun résultat',
    toc: 'Sur cette page',
    tocNoHeadings: 'Aucun titre',
    lastUpdate: 'Dernière mise à jour',
    chooseLanguage: 'Langue',
    nextPage: 'Suivant',
    previousPage: 'Précédent',
    chooseTheme: 'Thème',
    editOnGithub: 'Modifier sur GitHub',
  },
  es: {
    displayName: 'Español',
    search: 'Buscar',
    searchNoResult: 'Sin resultados',
    toc: 'En esta página',
    tocNoHeadings: 'Sin encabezados',
    lastUpdate: 'Última actualización',
    chooseLanguage: 'Idioma',
    nextPage: 'Siguiente',
    previousPage: 'Anterior',
    chooseTheme: 'Tema',
    editOnGithub: 'Editar en GitHub',
  },
  'zh-cn': {
    displayName: '简体中文',
    search: '搜索文档',
    searchNoResult: '未找到结果',
    toc: '本页目录',
    tocNoHeadings: '无标题',
    lastUpdate: '最后更新',
    chooseLanguage: '选择语言',
    nextPage: '下一页',
    previousPage: '上一页',
    chooseTheme: '主题',
    editOnGithub: '在 GitHub 上编辑',
  },
});

const navLabels: Record<Locale, { docs: string; workstation: string; ai: string; teams: string }> = {
  en: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  fr: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  es: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  'zh-cn': { docs: '文档', workstation: '工作站', ai: 'bssh AI', teams: 'Teams' },
};

export function baseOptions(lang: string): BaseLayoutProps {
  const locale = (lang in navLabels ? lang : 'en') as Locale;
  const labels = navLabels[locale];

  return {
    githubUrl: repoUrl,
    nav: {
      url: `/${locale}/`,
      title: (
        <span className="inline-flex items-center gap-2.5 font-display text-[0.95rem] font-semibold tracking-tight">
          <svg
            viewBox="0 0 512 512"
            width="22"
            height="22"
            className="rounded-[5px] shrink-0"
            aria-hidden="true"
          >
            <rect x="16" y="16" width="480" height="480" rx="112" fill="#090B0F" />
            <rect
              x="17"
              y="17"
              width="478"
              height="478"
              rx="111"
              fill="none"
              stroke="#2A3342"
              strokeWidth="10"
            />
            <path
              d="M132 168 L228 256 L132 344"
              fill="none"
              stroke="#ECEFF4"
              strokeWidth="48"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="276" y="168" width="96" height="176" rx="18" fill="#67A89E" />
          </svg>
          <span>Bayesian SSH</span>
          <span className="rounded-full border border-fd-border bg-fd-secondary px-1.5 py-0.5 font-mono text-[10px] font-medium text-fd-muted-foreground">
            v3
          </span>
        </span>
      ),
    },
    links: [
      { text: labels.docs, url: `/${locale}/docs/`, active: 'nested-url' },
      { text: labels.workstation, url: `/${locale}/docs/workstation/spatial-canvas/` },
      { text: labels.ai, url: `/${locale}/docs/ai/overview/` },
      { text: labels.teams, url: `/${locale}/docs/teams/overview/` },
    ],
  };
}
