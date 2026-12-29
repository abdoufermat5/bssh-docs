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
    'Search(search trigger)': 'Rechercher',
    'Search(search dialog)': 'Rechercher dans la documentation…',
    'Open Search(search trigger)(aria-label)': 'Ouvrir la recherche',
    'Close Search(search dialog)(aria-label)': 'Fermer la recherche',
    'No results found(search dialog)': 'Aucun résultat',
    'Search failed(search dialog)': 'Échec de la recherche',
    'On this page(table of contents)': 'Sur cette page',
    'Table of Contents(inline table of contents)': 'Sommaire',
    'No Headings(table of contents)': 'Aucun titre',
    'Last updated on(page footer)': 'Dernière mise à jour',
    'Choose a language(language switcher)': 'Langue',
    'Language(language switcher)': 'Langue',
    'Next Page(pagination)': 'Suivant',
    'Previous Page(pagination)': 'Précédent',
    'Theme(site menu)': 'Thème',
    'Toggle Theme(theme switcher)(aria-label)': 'Changer de thème',
    'Light(theme switcher)(aria-label)': 'Clair',
    'Dark(theme switcher)(aria-label)': 'Sombre',
    'System(theme switcher)(aria-label)': 'Système',
    'Edit on GitHub(edit page)': 'Modifier sur GitHub',
    'Hide Sidebar(sidebar)': 'Masquer le menu',
    'Show Sidebar(sidebar)': 'Afficher le menu',
    'Open Sidebar(aria-label)': 'Ouvrir le menu',
    'Close Sidebar(aria-label)': 'Fermer le menu',
    'Copy Text(code block)(aria-label)': 'Copier le code',
    'Copied Text(code block)(aria-label)': 'Copié',
  },
  es: {
    displayName: 'Español',
    'Search(search trigger)': 'Buscar',
    'Search(search dialog)': 'Buscar en la documentación…',
    'Open Search(search trigger)(aria-label)': 'Abrir búsqueda',
    'Close Search(search dialog)(aria-label)': 'Cerrar búsqueda',
    'No results found(search dialog)': 'Sin resultados',
    'Search failed(search dialog)': 'Error de búsqueda',
    'On this page(table of contents)': 'En esta página',
    'Table of Contents(inline table of contents)': 'Índice',
    'No Headings(table of contents)': 'Sin encabezados',
    'Last updated on(page footer)': 'Última actualización',
    'Choose a language(language switcher)': 'Idioma',
    'Language(language switcher)': 'Idioma',
    'Next Page(pagination)': 'Siguiente',
    'Previous Page(pagination)': 'Anterior',
    'Theme(site menu)': 'Tema',
    'Toggle Theme(theme switcher)(aria-label)': 'Cambiar tema',
    'Light(theme switcher)(aria-label)': 'Claro',
    'Dark(theme switcher)(aria-label)': 'Oscuro',
    'System(theme switcher)(aria-label)': 'Sistema',
    'Edit on GitHub(edit page)': 'Editar en GitHub',
    'Hide Sidebar(sidebar)': 'Ocultar menú',
    'Show Sidebar(sidebar)': 'Mostrar menú',
    'Open Sidebar(aria-label)': 'Abrir menú',
    'Close Sidebar(aria-label)': 'Cerrar menú',
    'Copy Text(code block)(aria-label)': 'Copiar código',
    'Copied Text(code block)(aria-label)': 'Copiado',
  },
  'zh-cn': {
    displayName: '简体中文',
    'Search(search trigger)': '搜索',
    'Search(search dialog)': '搜索文档…',
    'Open Search(search trigger)(aria-label)': '打开搜索',
    'Close Search(search dialog)(aria-label)': '关闭搜索',
    'No results found(search dialog)': '未找到结果',
    'Search failed(search dialog)': '搜索失败',
    'On this page(table of contents)': '本页目录',
    'Table of Contents(inline table of contents)': '目录',
    'No Headings(table of contents)': '无标题',
    'Last updated on(page footer)': '最后更新',
    'Choose a language(language switcher)': '选择语言',
    'Language(language switcher)': '语言',
    'Next Page(pagination)': '下一页',
    'Previous Page(pagination)': '上一页',
    'Theme(site menu)': '主题',
    'Toggle Theme(theme switcher)(aria-label)': '切换主题',
    'Light(theme switcher)(aria-label)': '浅色',
    'Dark(theme switcher)(aria-label)': '深色',
    'System(theme switcher)(aria-label)': '系统',
    'Edit on GitHub(edit page)': '在 GitHub 上编辑',
    'Hide Sidebar(sidebar)': '隐藏侧栏',
    'Show Sidebar(sidebar)': '显示侧栏',
    'Open Sidebar(aria-label)': '打开侧栏',
    'Close Sidebar(aria-label)': '关闭侧栏',
    'Copy Text(code block)(aria-label)': '复制代码',
    'Copied Text(code block)(aria-label)': '已复制',
  },
});

const navLabels: Record<Locale, { docs: string; workstation: string; ai: string; teams: string }> = {
  en: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  fr: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  es: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  'zh-cn': { docs: '文档', workstation: '工作站', ai: 'bssh AI', teams: 'Teams' },
};

function BrandTitle() {
  return (
    <span className="inline-flex items-center gap-2.5 text-[0.92rem] font-semibold tracking-tight text-fd-foreground">
      <svg
        viewBox="0 0 512 512"
        width="20"
        height="20"
        className="shrink-0 rounded-[4.5px]"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="480" height="480" rx="112" fill="#0A0C10" />
        <rect
          x="18"
          y="18"
          width="476"
          height="476"
          rx="110"
          fill="none"
          stroke="#2A3342"
          strokeWidth="12"
        />
        <path
          d="M132 168 L228 256 L132 344"
          fill="none"
          stroke="#EAEEF4"
          strokeWidth="48"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="276" y="168" width="96" height="176" rx="18" fill="#67A89E" />
      </svg>
      <span>Bayesian SSH</span>
      <span className="font-mono text-[10.5px] font-normal text-fd-muted-foreground">v3</span>
    </span>
  );
}

/** Shared options for the docs layout — no duplicate top links in the sidebar. */
export function docsOptions(lang: string): BaseLayoutProps {
  const locale = (lang in navLabels ? lang : 'en') as Locale;

  return {
    githubUrl: repoUrl,
    nav: {
      url: `/${locale}/`,
      title: <BrandTitle />,
    },
    links: [],
  };
}

/** Options for the landing page header. */
export function baseOptions(lang: string): BaseLayoutProps {
  const locale = (lang in navLabels ? lang : 'en') as Locale;
  const labels = navLabels[locale];

  return {
    githubUrl: repoUrl,
    nav: {
      url: `/${locale}/`,
      title: <BrandTitle />,
    },
    links: [
      { text: labels.docs, url: `/${locale}/docs/`, active: 'nested-url' },
      { text: labels.workstation, url: `/${locale}/docs/workstation/spatial-canvas/` },
      { text: labels.ai, url: `/${locale}/docs/ai/overview/` },
      { text: labels.teams, url: `/${locale}/docs/teams/overview/` },
    ],
  };
}
