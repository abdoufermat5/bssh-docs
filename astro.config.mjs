// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

// Public URL of the deployed site, e.g. https://docs.example.com (used for canonical URLs and the sitemap).
// `||`, not `??`: CI passes an empty string when the repository variable is unset.
const site = process.env.DOCS_SITE || 'http://localhost:4321';

const group = (label, translations, items) => ({ label, translations, items });

export default defineConfig({
	site,
	devToolbar: { enabled: false },
	redirects: {
		'/guides/desktop/': '/desktop/console/',
		'/fr/guides/desktop/': '/fr/desktop/console/',
		'/es/guides/desktop/': '/es/desktop/console/',
		'/zh-cn/guides/desktop/': '/zh-cn/desktop/console/',
	},
	integrations: [
		starlight({
			title: 'Bayesian SSH',
			description:
				'Documentation for Bayesian SSH: CLI, Operator Console, bssh AI governance, and end-to-end encrypted bssh Teams.',
			logo: { src: './src/assets/logo.svg' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				fr: { label: 'Français', lang: 'fr' },
				es: { label: 'Español', lang: 'es' },
				'zh-cn': { label: '简体中文', lang: 'zh-CN' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/abdoufermat5/bayesian-ssh' },
			],
			editLink: { baseUrl: 'https://github.com/abdoufermat5/bssh-docs/edit/main/' },
			lastUpdated: true,
			expressiveCode: {
				defaultProps: { frame: 'none' },
				styleOverrides: {
					borderRadius: '8px',
					borderColor: 'var(--sl-color-hairline-light)',
					codeFontFamily: 'var(--sl-font-mono)',
					codeFontSize: '0.8125rem',
					codeLineHeight: '1.6',
					frames: {
						shadowColor: 'transparent',
						frameBoxShadowCssValue: 'none',
					},
				},
			},
			customCss: [
				'@fontsource-variable/ibm-plex-sans',
				'@fontsource-variable/archivo',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/custom.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			plugins: [starlightLinksValidator({ errorOnInconsistentLocale: true })],
			sidebar: [
				group('Start here', { fr: 'Premiers pas', es: 'Primeros pasos', 'zh-CN': '入门' }, [
					'start/introduction',
					'start/installation',
					'start/quick-start',
					'start/configuration',
				]),
				group('bssh AI', { fr: 'bssh AI', es: 'bssh AI', 'zh-CN': 'bssh AI' }, [
					'ai/overview',
					'ai/quick-start',
					'ai/tools-and-handoff',
					'ai/policies',
					'ai/approvals',
					'ai/host-setup',
					'ai/bastions',
					'ai/reports-and-retention',
					'ai/teams-agents',
				]),
				group(
					'Desktop app',
					{ fr: 'Application de bureau', es: 'Aplicación de escritorio', 'zh-CN': '桌面应用' },
					[
						'desktop/console',
						'desktop/terminals',
						'desktop/files-and-keys',
						'desktop/settings-and-ai',
					],
				),
				group('Guides', { fr: 'Guides', es: 'Guías', 'zh-CN': '指南' }, [
					'guides/connections',
					'guides/search-and-ranking',
					'guides/aliases',
					'guides/bastions',
					'guides/authentication',
					'guides/tunnels',
					'guides/snippets',
					'guides/remote-commands',
					'guides/environments',
					'guides/inventory-sources',
					'guides/sessions',
					'guides/recording',
					'guides/import-export',
				]),
				group('Teams', { fr: 'Teams', es: 'Teams', 'zh-CN': 'Teams 团队版' }, [
					'teams/overview',
					'teams/setup',
					'teams/members',
					'teams/organizations',
					'teams/sync',
					'teams/audit-log',
					'teams/plans-and-billing',
					'teams/self-hosting',
				]),
				group('Security', { fr: 'Sécurité', es: 'Seguridad', 'zh-CN': '安全' }, [
					'reference/security',
					'ai/security',
					'teams/security',
				]),
				group('Reference', { fr: 'Référence', es: 'Referencia', 'zh-CN': '参考' }, [
					'reference/cli',
					'reference/cli-ai',
					'reference/cli-teams',
					'reference/configuration',
					'reference/troubleshooting',
					{
						label: 'Changelog',
						translations: {
							fr: 'Journal des modifications',
							es: 'Registro de cambios',
							'zh-CN': '更新日志',
						},
						link: 'https://github.com/abdoufermat5/bayesian-ssh/blob/main/CHANGELOG.md',
						attrs: { target: '_blank', rel: 'noopener' },
					},
				]),
			],
		}),
	],
});
