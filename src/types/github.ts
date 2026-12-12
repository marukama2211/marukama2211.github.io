export type SyncStatus = 'ok' | 'partial' | 'error' | 'uninitialized';

export interface ReactionBreakdown {
	content: string;
	count: number;
}

export interface SanitizedAuthor {
	login: string;
	avatarUrl?: string;
	url?: string;
}

export interface SanitizedComment {
	id: string;
	author: SanitizedAuthor;
	bodyText: string;
	createdAt: string;
	updatedAt?: string;
	url: string;
	reactionCount: number;
}

export interface GitHubStatsData {
	schemaVersion: 1;
	status: SyncStatus;
	fetchedAt: string | null;
	errorMessage?: string;
	repository: {
		fullName: string;
		url: string;
		stars: number | null;
		forks: number | null;
		watchers: number | null;
		openIssuesCount: number | null;
		latestRelease: {
			tagName: string;
			name: string;
			publishedAt: string;
			url: string;
		} | null;
	};
}

export interface DiscussionItem {
	number: number;
	title: string;
	url: string;
	category: {
		name: string;
		slug: string;
	};
	author: SanitizedAuthor;
	createdAt: string;
	updatedAt: string;
	commentCount: number;
	reactionCount: number;
	reactionGroups: ReactionBreakdown[];
	bodyExcerpt: string;
	latestComments: SanitizedComment[];
	answered: boolean;
}

export interface DiscussionsData {
	schemaVersion: 1;
	status: SyncStatus;
	fetchedAt: string | null;
	errorMessage?: string;
	totalCount: number | null;
	categories: Array<{
		name: string;
		slug: string;
		description: string;
		isAnswerable: boolean;
	}>;
	items: DiscussionItem[];
}

export interface ArticleGitHubEntry {
	discussionNumber: number | null;
	discussionUrl: string | null;
	issueNumber: number | null;
	issueUrl: string | null;
	commentCount: number | null;
	reactionCount: number | null;
	reactionGroups: ReactionBreakdown[];
	latestComments: SanitizedComment[];
	discussionTitle?: string;
	updatedAt?: string;
}

export interface ArticlesGitHubData {
	schemaVersion: 1;
	status: SyncStatus;
	fetchedAt: string | null;
	errorMessage?: string;
	byDiscussionNumber: Record<string, ArticleGitHubEntry>;
}

export interface IssueItem {
	number: number;
	title: string;
	url: string;
	state: 'open' | 'closed';
	labels: Array<{
		name: string;
		color: string;
	}>;
	author: SanitizedAuthor;
	createdAt: string;
	updatedAt: string;
	commentCount: number;
	reactionCount: number;
	bodyExcerpt: string;
}

export interface IssuesData {
	schemaVersion: 1;
	status: SyncStatus;
	fetchedAt: string | null;
	errorMessage?: string;
	openCount: number | null;
	closedCount: number | null;
	items: IssueItem[];
}
