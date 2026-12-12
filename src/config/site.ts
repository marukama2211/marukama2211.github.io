export type ArticleCategory =
	| 'Engineering'
	| 'Architecture'
	| 'Experiments'
	| 'Field Notes'
	| 'Reviews';

export interface DiscussionCategoryConfig {
	slug: string;
	name: string;
	labelJa: string;
	description: string;
	categoryId?: string;
}

export interface ArticleGitHubMapping {
	discussionNumber?: number;
	issueNumber?: number;
}

export const SITE_CONFIG = {
	name: 'marukama',
	editionTitle: 'marukama Technical Publisher',
	tagline: '設計・実装・実験の記録を編む、GitHub連携型テクニカルメディア',
	description:
		'ソフトウェア設計、Webフロントエンド、3Dグラフィックス、開発環境構築の実験と技術解説を発信する個人テクニカルパブリッシャー。',
	url: 'https://marukama2211.github.io',
	lang: 'ja',
	locale: 'ja_JP',
	copyrightStartYear: 2025,
	postsPerPage: 8,
} as const;

export const GITHUB_CONFIG = {
	owner: 'marukama2211',
	repo: 'marukama2211.github.io',
	get fullName() {
		return `${this.owner}/${this.repo}`;
	},
	get repoUrl() {
		return `https://github.com/${this.owner}/${this.repo}`;
	},
	get discussionsUrl() {
		return `${this.repoUrl}/discussions`;
	},
	get newDiscussionUrl() {
		return `${this.repoUrl}/discussions/new/choose`;
	},
	get issuesUrl() {
		return `${this.repoUrl}/issues`;
	},
	get newBugIssueUrl() {
		return `${this.repoUrl}/issues/new?template=bug_report.yml`;
	},
	get newFeatureIssueUrl() {
		return `${this.repoUrl}/issues/new?template=feature_request.yml`;
	},
	syncIntervalHours: 6,
	discussionCategories: [
		{
			slug: 'general',
			name: 'General',
			labelJa: '一般的な話題',
			description: '技術全般の話題、記事の補足、関連トピックの自由な議論。',
		},
		{
			slug: 'questions',
			name: 'Questions',
			labelJa: '質問',
			description: '記事内のコードや設計方針に関する質問・トラブルシューティング。',
		},
		{
			slug: 'ideas',
			name: 'Ideas',
			labelJa: 'アイデア・改善提案',
			description: '扱ってほしい技術テーマ、記事の構成やサイト機能の改善アイデア。',
		},
		{
			slug: 'show-and-tell',
			name: 'Show and tell',
			labelJa: '作品紹介',
			description: '記事を参考にした実装例や、関連する個人プロジェクトの共有。',
		},
		{
			slug: 'feedback',
			name: 'Feedback',
			labelJa: 'サイトへの感想',
			description: '記事やサイト全体の読みやすさ、デザインへのフィードバック。',
		},
	] satisfies DiscussionCategoryConfig[],
} as const;

export const AUTHOR_CONFIG = {
	name: 'marukama',
	handle: '@marukama2211',
	role: 'Software Developer / Technical Writer',
	location: 'Tokyo, Japan',
	bio: '数学を学びながら、Webフロントエンド・Three.js・CLIツール・静的パブリッシング基盤の設計と実装を続けています。つくることと考えることのプロセスを、検証可能な技術記録として残しています。',
	avatarUrl: 'https://github.com/marukama2211.png',
	links: [
		{ label: 'GitHub', href: 'https://github.com/marukama2211' },
		{ label: 'Photography (Tumblr)', href: 'https://marucama.tumblr.com/' },
	],
} as const;

export const ARTICLE_GITHUB_MAP: Record<string, ArticleGitHubMapping> = {};

export const CATEGORY_META: Record<
	ArticleCategory,
	{ labelJa: string; summary: string }
> = {
	Engineering: {
		labelJa: 'エンジニアリング',
		summary: 'フロントエンド設計、TypeScript、検索・ビルド基盤などの実装技術。',
	},
	Architecture: {
		labelJa: 'アーキテクチャ',
		summary: '静的サイト×GitHub連携など、持続可能なシステム構成と運用設計。',
	},
	Experiments: {
		labelJa: '実験・計測',
		summary: 'WebGL、Three.js、パフォーマンス最適化のベンチマークと検証記録。',
	},
	'Field Notes': {
		labelJa: '開発ノート',
		summary: 'Neovim、CLIワークフロー、日々の執筆と開発環境の改善ログ。',
	},
	Reviews: {
		labelJa: 'レビュー',
		summary: 'ツール、ライブラリ、開発手法の実践的な評価と選定記録。',
	},
};

export const NAV_LINKS = [
	{ label: 'Home', href: '/', key: 'home' },
	{ label: 'Articles', href: '/blog/', key: 'blog' },
	{ label: 'Categories', href: '/categories/', key: 'categories' },
	{ label: 'Archive', href: '/archive/', key: 'archive' },
	{ label: 'Community', href: '/community/', key: 'community' },
	{ label: 'Search', href: '/search/', key: 'search' },
	{ label: 'About', href: '/about/', key: 'about' },
] as const;
