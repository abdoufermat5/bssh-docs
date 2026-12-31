import { i18n, type Locale } from '@/lib/i18n';
import { repoUrl } from '@/lib/github';
import { AccessibleThemeSwitch } from '@/components/theme-switch';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  fr: {
    displayName: 'Français',
    'Ask AI(AI chat button)': 'Demander à l’IA',
    'Back to Home(404 not found page)': 'Retour à l’accueil',
    'Choose a language(language switcher)': 'Choisir une langue',
    'Close Banner(banner)(aria-label)': 'Fermer la bannière',
    'Close Search(search dialog)(aria-label)': 'Fermer la recherche',
    'Close Sidebar(aria-label)': 'Fermer le menu',
    'Close Sidebar(sidebar)(aria-label)': 'Fermer le menu',
    'Close(image zoom)(aria-label)': 'Fermer',
    'Collapse Sidebar(sidebar)(aria-label)': 'Réduire le menu',
    'Copied Anchor Link(heading anchor)(aria-label)': 'Lien d’ancre copié',
    'Copied Link(accordion)(aria-label)': 'Lien copié',
    'Copied Markdown(page actions)': 'Markdown copié',
    'Copied Text(code block)(aria-label)': 'Copié',
    'Copy Anchor Link(heading anchor)(aria-label)': 'Copier le lien d’ancre',
    'Copy Link(accordion)(aria-label)': 'Copier le lien',
    'Copy Markdown(page actions)': 'Copier en Markdown',
    'Copy Text(code block)(aria-label)': 'Copier le code',
    'Dark(theme switcher)(aria-label)': 'Sombre',
    'Default(type table)': 'Défaut',
    'Edit on GitHub(edit page)': 'Modifier sur GitHub',
    'Hide Sidebar(sidebar)': 'Masquer le menu',
    'Image Thumbnails(image zoom)(aria-label)': 'Miniatures d’images',
    'Image Viewer(image zoom)(aria-label)': 'Visionneuse d’image',
    'Images(image zoom)(aria-label)': 'Images',
    'Language(language switcher)': 'Langue',
    'Last updated on(page footer)': 'Dernière mise à jour',
    'Layout Tab(layout tab trigger)': 'Onglet de section',
    'Light(theme switcher)(aria-label)': 'Clair',
    'Next Page(pagination)': 'Suivant',
    'No Headings(table of contents)': 'Aucun titre',
    'No results found(search dialog)': 'Aucun résultat',
    'On this page(table of contents)': 'Sur cette page',
    'Open Search(search trigger)(aria-label)': 'Ouvrir la recherche',
    'Open Sidebar(aria-label)': 'Ouvrir le menu',
    'Open Sidebar(sidebar)(aria-label)': 'Ouvrir le menu',
    'Open in ChatGPT(page actions)': 'Ouvrir dans ChatGPT',
    'Open in Claude(page actions)': 'Ouvrir dans Claude',
    'Open in Cursor(page actions)': 'Ouvrir dans Cursor',
    'Open in GitHub(page actions)': 'Ouvrir sur GitHub',
    'Open in Scira AI(page actions)': 'Ouvrir dans Scira AI',
    'Open(page actions)': 'Ouvrir',
    'Options(aria-label)': 'Options',
    'Page Not Found(404 not found page)': 'Page introuvable',
    'Parameters(type table)': 'Paramètres',
    'Previous Page(pagination)': 'Précédent',
    'Prop(type table)': 'Propriété',
    'Read {url}, I want to ask questions about it.(page actions)':
      'Lis {url}, je souhaite poser des questions à ce sujet.',
    'Returns(type table)': 'Retour',
    'Search failed(search dialog)': 'Échec de la recherche',
    'Search failed, showing results for {query}(search dialog)':
      'Échec de la recherche, résultats affichés pour {query}',
    'Search(search dialog)': 'Rechercher dans la documentation…',
    'Search(search trigger)': 'Rechercher',
    'Show Sidebar(sidebar)': 'Afficher le menu',
    'Skip to Content(skip link)': 'Aller au contenu principal',
    'System(theme switcher)(aria-label)': 'Système',
    'Table of Contents(inline table of contents)': 'Sommaire',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      'La page recherchée a peut-être été supprimée, renommée ou est temporairement indisponible.',
    'Theme(site menu)': 'Thème',
    'Toggle Menu(home layout header)(aria-label)': 'Ouvrir ou fermer le menu',
    'Toggle Theme(theme switcher)(aria-label)': 'Changer de thème',
    'Type(type table)': 'Type',
    'View as Markdown(page actions)': 'Voir en Markdown',
    'Zoom In(image zoom)(aria-label)': 'Zoom avant',
    'Zoom Out(image zoom)(aria-label)': 'Zoom arrière',
    'carousel(image zoom)(aria-roledescription)': 'carrousel',
    'slide(image zoom)(aria-roledescription)': 'diapositive',
    '{index} of {total}(image zoom)': '{index} sur {total}',
  },
  es: {
    displayName: 'Español',
    'Ask AI(AI chat button)': 'Preguntar a la IA',
    'Back to Home(404 not found page)': 'Volver al inicio',
    'Choose a language(language switcher)': 'Elegir idioma',
    'Close Banner(banner)(aria-label)': 'Cerrar aviso',
    'Close Search(search dialog)(aria-label)': 'Cerrar búsqueda',
    'Close Sidebar(aria-label)': 'Cerrar menú',
    'Close Sidebar(sidebar)(aria-label)': 'Cerrar menú',
    'Close(image zoom)(aria-label)': 'Cerrar',
    'Collapse Sidebar(sidebar)(aria-label)': 'Contraer menú',
    'Copied Anchor Link(heading anchor)(aria-label)': 'Enlace de ancla copiado',
    'Copied Link(accordion)(aria-label)': 'Enlace copiado',
    'Copied Markdown(page actions)': 'Markdown copiado',
    'Copied Text(code block)(aria-label)': 'Copiado',
    'Copy Anchor Link(heading anchor)(aria-label)': 'Copiar enlace de ancla',
    'Copy Link(accordion)(aria-label)': 'Copiar enlace',
    'Copy Markdown(page actions)': 'Copiar como Markdown',
    'Copy Text(code block)(aria-label)': 'Copiar código',
    'Dark(theme switcher)(aria-label)': 'Oscuro',
    'Default(type table)': 'Predeterminado',
    'Edit on GitHub(edit page)': 'Editar en GitHub',
    'Hide Sidebar(sidebar)': 'Ocultar menú',
    'Image Thumbnails(image zoom)(aria-label)': 'Miniaturas de imágenes',
    'Image Viewer(image zoom)(aria-label)': 'Visor de imágenes',
    'Images(image zoom)(aria-label)': 'Imágenes',
    'Language(language switcher)': 'Idioma',
    'Last updated on(page footer)': 'Última actualización',
    'Layout Tab(layout tab trigger)': 'Pestaña de sección',
    'Light(theme switcher)(aria-label)': 'Claro',
    'Next Page(pagination)': 'Siguiente',
    'No Headings(table of contents)': 'Sin encabezados',
    'No results found(search dialog)': 'Sin resultados',
    'On this page(table of contents)': 'En esta página',
    'Open Search(search trigger)(aria-label)': 'Abrir búsqueda',
    'Open Sidebar(aria-label)': 'Abrir menú',
    'Open Sidebar(sidebar)(aria-label)': 'Abrir menú',
    'Open in ChatGPT(page actions)': 'Abrir en ChatGPT',
    'Open in Claude(page actions)': 'Abrir en Claude',
    'Open in Cursor(page actions)': 'Abrir en Cursor',
    'Open in GitHub(page actions)': 'Abrir en GitHub',
    'Open in Scira AI(page actions)': 'Abrir en Scira AI',
    'Open(page actions)': 'Abrir',
    'Options(aria-label)': 'Opciones',
    'Page Not Found(404 not found page)': 'Página no encontrada',
    'Parameters(type table)': 'Parámetros',
    'Previous Page(pagination)': 'Anterior',
    'Prop(type table)': 'Propiedad',
    'Read {url}, I want to ask questions about it.(page actions)':
      'Lee {url}, quiero hacer preguntas al respecto.',
    'Returns(type table)': 'Retorno',
    'Search failed(search dialog)': 'Error de búsqueda',
    'Search failed, showing results for {query}(search dialog)':
      'Error de búsqueda, mostrando resultados para {query}',
    'Search(search dialog)': 'Buscar en la documentación…',
    'Search(search trigger)': 'Buscar',
    'Show Sidebar(sidebar)': 'Mostrar menú',
    'Skip to Content(skip link)': 'Saltar al contenido principal',
    'System(theme switcher)(aria-label)': 'Sistema',
    'Table of Contents(inline table of contents)': 'Índice',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      'Es posible que la página que buscas haya sido eliminada, renombrada o no esté disponible temporalmente.',
    'Theme(site menu)': 'Tema',
    'Toggle Menu(home layout header)(aria-label)': 'Abrir o cerrar menú',
    'Toggle Theme(theme switcher)(aria-label)': 'Cambiar tema',
    'Type(type table)': 'Tipo',
    'View as Markdown(page actions)': 'Ver como Markdown',
    'Zoom In(image zoom)(aria-label)': 'Acercar',
    'Zoom Out(image zoom)(aria-label)': 'Alejar',
    'carousel(image zoom)(aria-roledescription)': 'carrusel',
    'slide(image zoom)(aria-roledescription)': 'diapositiva',
    '{index} of {total}(image zoom)': '{index} de {total}',
  },
  'zh-cn': {
    displayName: '简体中文',
    'Ask AI(AI chat button)': '询问 AI',
    'Back to Home(404 not found page)': '返回首页',
    'Choose a language(language switcher)': '选择语言',
    'Close Banner(banner)(aria-label)': '关闭横幅',
    'Close Search(search dialog)(aria-label)': '关闭搜索',
    'Close Sidebar(aria-label)': '关闭侧栏',
    'Close Sidebar(sidebar)(aria-label)': '关闭侧栏',
    'Close(image zoom)(aria-label)': '关闭',
    'Collapse Sidebar(sidebar)(aria-label)': '折叠侧栏',
    'Copied Anchor Link(heading anchor)(aria-label)': '已复制标题链接',
    'Copied Link(accordion)(aria-label)': '已复制链接',
    'Copied Markdown(page actions)': '已复制 Markdown',
    'Copied Text(code block)(aria-label)': '已复制',
    'Copy Anchor Link(heading anchor)(aria-label)': '复制标题链接',
    'Copy Link(accordion)(aria-label)': '复制链接',
    'Copy Markdown(page actions)': '复制 Markdown',
    'Copy Text(code block)(aria-label)': '复制代码',
    'Dark(theme switcher)(aria-label)': '深色',
    'Default(type table)': '默认值',
    'Edit on GitHub(edit page)': '在 GitHub 上编辑',
    'Hide Sidebar(sidebar)': '隐藏侧栏',
    'Image Thumbnails(image zoom)(aria-label)': '图片缩略图',
    'Image Viewer(image zoom)(aria-label)': '图片查看器',
    'Images(image zoom)(aria-label)': '图片',
    'Language(language switcher)': '语言',
    'Last updated on(page footer)': '最后更新',
    'Layout Tab(layout tab trigger)': '栏目切换',
    'Light(theme switcher)(aria-label)': '浅色',
    'Next Page(pagination)': '下一页',
    'No Headings(table of contents)': '无标题',
    'No results found(search dialog)': '未找到结果',
    'On this page(table of contents)': '本页目录',
    'Open Search(search trigger)(aria-label)': '打开搜索',
    'Open Sidebar(aria-label)': '打开侧栏',
    'Open Sidebar(sidebar)(aria-label)': '打开侧栏',
    'Open in ChatGPT(page actions)': '在 ChatGPT 中打开',
    'Open in Claude(page actions)': '在 Claude 中打开',
    'Open in Cursor(page actions)': '在 Cursor 中打开',
    'Open in GitHub(page actions)': '在 GitHub 中打开',
    'Open in Scira AI(page actions)': '在 Scira AI 中打开',
    'Open(page actions)': '打开',
    'Options(aria-label)': '选项',
    'Page Not Found(404 not found page)': '页面未找到',
    'Parameters(type table)': '参数',
    'Previous Page(pagination)': '上一页',
    'Prop(type table)': '属性',
    'Read {url}, I want to ask questions about it.(page actions)':
      '请阅读 {url}，我想就此提问。',
    'Returns(type table)': '返回值',
    'Search failed(search dialog)': '搜索失败',
    'Search failed, showing results for {query}(search dialog)':
      '搜索失败，当前显示 {query} 的结果',
    'Search(search dialog)': '搜索文档…',
    'Search(search trigger)': '搜索',
    'Show Sidebar(sidebar)': '显示侧栏',
    'Skip to Content(skip link)': '跳至主要内容',
    'System(theme switcher)(aria-label)': '系统',
    'Table of Contents(inline table of contents)': '目录',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      '您访问的页面可能已被移除、更名或暂时不可用。',
    'Theme(site menu)': '主题',
    'Toggle Menu(home layout header)(aria-label)': '展开或收起菜单',
    'Toggle Theme(theme switcher)(aria-label)': '切换主题',
    'Type(type table)': '类型',
    'View as Markdown(page actions)': '查看 Markdown',
    'Zoom In(image zoom)(aria-label)': '放大',
    'Zoom Out(image zoom)(aria-label)': '缩小',
    'carousel(image zoom)(aria-roledescription)': '轮播',
    'slide(image zoom)(aria-roledescription)': '幻灯片',
    '{index} of {total}(image zoom)': '第 {index} / {total} 项',
  },
});

const navLabels: Record<Locale, { docs: string; workstation: string; ai: string; teams: string }> = {
  en: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  fr: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  es: { docs: 'Docs', workstation: 'Workstation', ai: 'bssh AI', teams: 'Teams' },
  'zh-cn': { docs: '文档', workstation: '工作站', ai: 'bssh AI', teams: 'Teams' },
};

function BrandTitle({ version }: { version: string }) {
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
      <span className="rounded-md border border-[var(--color-bssh-hairline)] bg-[var(--color-bssh-sage-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[var(--color-bssh-sage)]">
        v{version}
      </span>
    </span>
  );
}

const RELEASE_LABEL: Record<Locale, string> = {
  en: 'Latest release',
  fr: 'Dernière version',
  es: 'Última versión',
  'zh-cn': '最新版本',
};

/** Subtle sidebar pill showing the latest GitHub release version with direct link. */
export function SidebarVersionBanner({ lang, version }: { lang: string; version: string }) {
  const locale = (lang in RELEASE_LABEL ? lang : 'en') as Locale;
  return (
    <a
      href={`${repoUrl}/releases/tag/v${version}`}
      target="_blank"
      rel="noreferrer"
      className="group mb-1 flex items-center justify-between gap-2 rounded-lg border border-[var(--color-bssh-hairline)] bg-[var(--color-bssh-surface)] px-2.5 py-1.5 text-[11.5px] transition-colors hover:border-[var(--color-bssh-sage)]"
    >
      <span className="inline-flex items-center gap-2 text-fd-muted-foreground">
        <span className="size-1.5 shrink-0 rounded-full bg-[var(--color-bssh-sage)]" />
        <span>{RELEASE_LABEL[locale]}</span>
      </span>
      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-fd-foreground group-hover:text-[var(--color-bssh-sage)]">
        <span>v{version}</span>
        <span aria-hidden="true" className="opacity-60">
          ↗
        </span>
      </span>
    </a>
  );
}

/** Shared options for the docs layout — no duplicate top links in the sidebar. */
export function docsOptions(lang: string, version = '3.0.0'): BaseLayoutProps {
  const locale = (lang in navLabels ? lang : 'en') as Locale;

  return {
    githubUrl: repoUrl,
    nav: {
      url: `/${locale}/`,
      title: <BrandTitle version={version} />,
    },
    slots: {
      themeSwitch: AccessibleThemeSwitch,
    },
    links: [],
  };
}

/** Options for the landing page header. */
export function baseOptions(lang: string, version = '3.0.0'): BaseLayoutProps {
  const locale = (lang in navLabels ? lang : 'en') as Locale;
  const labels = navLabels[locale];

  return {
    githubUrl: repoUrl,
    nav: {
      url: `/${locale}/`,
      title: <BrandTitle version={version} />,
    },
    slots: {
      themeSwitch: AccessibleThemeSwitch,
    },
    links: [
      { text: labels.docs, url: `/${locale}/docs/`, active: 'nested-url' },
      { text: labels.workstation, url: `/${locale}/docs/workstation/spatial-canvas/` },
      { text: labels.ai, url: `/${locale}/docs/ai/overview/` },
      { text: labels.teams, url: `/${locale}/docs/teams/overview/` },
    ],
  };
}
