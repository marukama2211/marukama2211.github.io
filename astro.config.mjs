// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL || 'https://marukama2211.github.io';
const basePath = process.env.SITE_BASE || '/';

export default defineConfig({
	site: siteUrl,
	base: basePath,
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/404'),
		}),
	],
	vite: {
		build: {
			cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
		},
	},
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark-dimmed',
			},
			defaultColor: false,
			wrap: true,
		},
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Montserrat',
			cssVariable: '--font-montserrat',
			weights: ['500 800'],
			styles: ['normal'],
		},
		{
			provider: fontProviders.google(),
			name: 'DM Sans',
			cssVariable: '--font-dm-sans',
			weights: ['400 700'],
			styles: ['normal'],
		},
		{
			provider: fontProviders.google(),
			name: 'Noto Sans JP',
			cssVariable: '--font-noto-sans-jp',
			weights: ['400 700'],
			styles: ['normal'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains-mono',
			weights: ['400 600'],
			styles: ['normal'],
			fallbacks: ['monospace'],
		},
	],
});
