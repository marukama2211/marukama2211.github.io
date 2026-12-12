import { ARTICLE_GITHUB_MAP, GITHUB_CONFIG } from '../config/site';
import type {
	ArticleGitHubEntry,
	ArticlesGitHubData,
	DiscussionsData,
	GitHubStatsData,
	IssuesData,
} from '../types/github';
import githubStatsRaw from '../data/github/github-stats.json';
import discussionsRaw from '../data/github/discussions.json';
import articlesGithubRaw from '../data/github/articles-github.json';
import issuesRaw from '../data/github/issues.json';

export function getGitHubStats(): GitHubStatsData {
	return githubStatsRaw as GitHubStatsData;
}

export function getDiscussionsData(): DiscussionsData {
	return discussionsRaw as DiscussionsData;
}

export function getArticlesGitHubData(): ArticlesGitHubData {
	return articlesGithubRaw as ArticlesGitHubData;
}

export function getIssuesData(): IssuesData {
	return issuesRaw as IssuesData;
}

export interface ResolvedArticleGitHub {
	configured: boolean;
	discussionNumber: number | null;
	discussionUrl: string | null;
	issueNumber: number | null;
	issueUrl: string | null;
	dataAvailable: boolean;
	commentCount: number | null;
	reactionCount: number | null;
	reactionGroups: Array<{ content: string; count: number }>;
	latestComments: ArticleGitHubEntry['latestComments'];
	fetchedAt: string | null;
	status: ArticlesGitHubData['status'];
}

export function resolveArticleGitHub(
	slug: string,
	frontmatterDiscussionId?: number,
	frontmatterIssueNumber?: number,
): ResolvedArticleGitHub {
	const mapped = ARTICLE_GITHUB_MAP[slug] ?? {};
	const discussionNumber = frontmatterDiscussionId ?? mapped.discussionNumber ?? null;
	const issueNumber = frontmatterIssueNumber ?? mapped.issueNumber ?? null;

	const articlesData = getArticlesGitHubData();
	const entry =
		discussionNumber !== null
			? articlesData.byDiscussionNumber[String(discussionNumber)]
			: undefined;

	const discussionUrl =
		entry?.discussionUrl ??
		(discussionNumber !== null
			? `${GITHUB_CONFIG.discussionsUrl}/${discussionNumber}`
			: null);
	const issueUrl =
		entry?.issueUrl ??
		(issueNumber !== null ? `${GITHUB_CONFIG.issuesUrl}/${issueNumber}` : null);

	const dataAvailable =
		discussionNumber !== null &&
		Boolean(entry) &&
		entry?.commentCount !== null &&
		articlesData.status !== 'error' &&
		articlesData.status !== 'uninitialized';

	return {
		configured: discussionNumber !== null || issueNumber !== null,
		discussionNumber,
		discussionUrl,
		issueNumber,
		issueUrl,
		dataAvailable,
		commentCount: dataAvailable ? (entry?.commentCount ?? null) : null,
		reactionCount: dataAvailable ? (entry?.reactionCount ?? null) : null,
		reactionGroups: dataAvailable ? (entry?.reactionGroups ?? []) : [],
		latestComments: dataAvailable ? (entry?.latestComments ?? []) : [],
		fetchedAt: articlesData.fetchedAt,
		status: articlesData.status,
	};
}

const REACTION_EMOJI_MAP: Record<string, string> = {
	THUMBS_UP: '👍',
	THUMBS_DOWN: '👎',
	LAUGH: '😄',
	HOORAY: '🎉',
	CONFUSED: '😕',
	HEART: '❤️',
	ROCKET: '🚀',
	EYES: '👀',
};

export function formatReactionEmoji(content: string): string {
	return REACTION_EMOJI_MAP[content] ?? '✨';
}

export function formatSyncedAt(iso: string | null): string | null {
	if (!iso) return null;
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return null;
	return new Intl.DateTimeFormat('ja-JP', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		timeZone: 'Asia/Tokyo',
	}).format(d);
}
