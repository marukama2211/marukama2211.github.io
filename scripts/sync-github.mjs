#!/usr/bin/env node
/**
 * GitHub 公開情報同期スクリプト（GitHub Actions / ローカル実行両対応）
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../src/data/github');

const REPO_FULL = process.env.GITHUB_REPOSITORY || 'marukama2211/marukama2211.github.io';
const [OWNER, REPO] = REPO_FULL.split('/');
const TOKEN = process.env.GITHUB_TOKEN || '';
const USER_AGENT = `${OWNER}-${REPO}-publisher-sync/1.0`;

const MAX_RETRIES = 3;

function sanitizePlainText(input, maxLength = 320) {
	if (typeof input !== 'string') return '';
	const stripped = input
		.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/javascript:/gi, '')
		.replace(/data:text\/html/gi, '')
		.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
		.replace(/\s+/g, ' ')
		.trim();

	if (stripped.length <= maxLength) return stripped;
	return `${stripped.slice(0, maxLength - 1)}…`;
}

function sanitizeUrl(url) {
	if (typeof url !== 'string') return '';
	try {
		const parsed = new URL(url);
		if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
			return parsed.toString();
		}
		return '';
	} catch {
		return '';
	}
}

async function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, options = {}, attempt = 1) {
	const headers = {
		'User-Agent': USER_AGENT,
		Accept: 'application/vnd.github+json',
		...options.headers,
	};
	if (TOKEN) {
		headers.Authorization = `Bearer ${TOKEN}`;
	}

	const response = await fetch(url, { ...options, headers });

	if (response.status === 403 || response.status === 429) {
		const retryAfter = Number(response.headers.get('retry-after') || '0');
		const remaining = response.headers.get('x-ratelimit-remaining');
		if (attempt <= MAX_RETRIES && (retryAfter > 0 || remaining !== '0')) {
			const waitMs = Math.min(15000, (retryAfter || attempt * 2) * 1000);
			await sleep(waitMs);
			return fetchWithRetry(url, options, attempt + 1);
		}
		throw new Error(`GitHub API rate limit or forbidden (${response.status})`);
	}

	if (response.status >= 500 && attempt <= MAX_RETRIES) {
		await sleep(attempt * 1500);
		return fetchWithRetry(url, options, attempt + 1);
	}

	if (!response.ok) {
		throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
	}

	return response.json();
}

async function readExistingJson(filename) {
	const filePath = path.join(DATA_DIR, filename);
	try {
		const raw = await fs.readFile(filePath, 'utf8');
		return JSON.parse(raw);
	} catch {
		return null;
	}
}

async function writeJsonIfValid(filename, data) {
	const filePath = path.join(DATA_DIR, filename);
	await fs.mkdir(DATA_DIR, { recursive: true });
	const serialized = `${JSON.stringify(data, null, 2)}\n`;
	const tmpPath = `${filePath}.tmp`;
	await fs.writeFile(tmpPath, serialized, 'utf8');
	await fs.rename(tmpPath, filePath);
}

async function syncRepoStats(nowIso) {
	const repoData = await fetchWithRetry(`https://api.github.com/repos/${OWNER}/${REPO}`);
	let latestRelease = null;
	try {
		const release = await fetchWithRetry(
			`https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`,
		);
		latestRelease = {
			tagName: sanitizePlainText(release.tag_name, 64),
			name: sanitizePlainText(release.name || release.tag_name, 120),
			publishedAt: release.published_at || nowIso,
			url: sanitizeUrl(release.html_url),
		};
	} catch {
		latestRelease = null;
	}

	return {
		schemaVersion: 1,
		status: 'ok',
		fetchedAt: nowIso,
		repository: {
			fullName: `${OWNER}/${REPO}`,
			url: sanitizeUrl(repoData.html_url) || `https://github.com/${OWNER}/${REPO}`,
			stars: typeof repoData.stargazers_count === 'number' ? repoData.stargazers_count : null,
			forks: typeof repoData.forks_count === 'number' ? repoData.forks_count : null,
			watchers:
				typeof repoData.subscribers_count === 'number' ? repoData.subscribers_count : null,
			openIssuesCount:
				typeof repoData.open_issues_count === 'number' ? repoData.open_issues_count : null,
			latestRelease,
		},
	};
}

async function syncIssues(nowIso) {
	const [openList, closedSearch] = await Promise.all([
		fetchWithRetry(
			`https://api.github.com/repos/${OWNER}/${REPO}/issues?state=open&per_page=30&sort=updated&direction=desc`,
		),
		fetchWithRetry(
			`https://api.github.com/search/issues?q=repo:${OWNER}/${REPO}+is:issue+is:closed&per_page=1`,
		).catch(() => ({ total_count: null })),
	]);

	const openIssues = Array.isArray(openList)
		? openList.filter((item) => !item.pull_request)
		: [];

	const items = openIssues.slice(0, 20).map((issue) => ({
		number: issue.number,
		title: sanitizePlainText(issue.title, 180),
		url: sanitizeUrl(issue.html_url),
		state: issue.state === 'closed' ? 'closed' : 'open',
		labels: Array.isArray(issue.labels)
			? issue.labels.slice(0, 5).map((label) => ({
					name: sanitizePlainText(label.name, 40),
					color: /^[0-9a-fA-F]{6}$/.test(label.color || '') ? label.color : '6b7280',
				}))
			: [],
		author: {
			login: sanitizePlainText(issue.user?.login || 'unknown', 60),
			avatarUrl: sanitizeUrl(issue.user?.avatar_url),
			url: sanitizeUrl(issue.user?.html_url),
		},
		createdAt: issue.created_at,
		updatedAt: issue.updated_at,
		commentCount: typeof issue.comments === 'number' ? issue.comments : 0,
		reactionCount:
			typeof issue.reactions?.total_count === 'number' ? issue.reactions.total_count : 0,
		bodyExcerpt: sanitizePlainText(issue.body || '', 200),
	}));

	return {
		schemaVersion: 1,
		status: 'ok',
		fetchedAt: nowIso,
		openCount: openIssues.length,
		closedCount:
			typeof closedSearch?.total_count === 'number' ? closedSearch.total_count : null,
		items,
	};
}

const DISCUSSIONS_GRAPHQL_QUERY = `
query SyncDiscussions($owner: String!, $repo: String!, $cursor: String) {
  repository(owner: $owner, name: $repo) {
    hasDiscussionsEnabled
    discussionCategories(first: 20) {
      nodes {
        name
        slug
        description
        isAnswerable
      }
    }
    discussions(first: 50, after: $cursor, orderBy: { field: UPDATED_AT, direction: DESC }) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        number
        title
        url
        createdAt
        updatedAt
        bodyText
        answerChosenAt
        category {
          name
          slug
        }
        author {
          login
          avatarUrl
          url
        }
        reactionGroups {
          content
          reactors {
            totalCount
          }
        }
        comments(last: 5) {
          totalCount
          nodes {
            id
            bodyText
            createdAt
            updatedAt
            url
            author {
              login
              avatarUrl
              url
            }
            reactions {
              totalCount
            }
          }
        }
      }
    }
  }
}
`;

async function syncDiscussions(nowIso) {
	if (!TOKEN) {
		throw new Error('GITHUB_TOKEN is required for GraphQL Discussions API');
	}

	let cursor = null;
	let hasNextPage = true;
	let totalCount = 0;
	let categories = [];
	const allNodes = [];
	let pageGuard = 0;

	while (hasNextPage && pageGuard < 5) {
		pageGuard += 1;
		const payload = await fetchWithRetry('https://api.github.com/graphql', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				query: DISCUSSIONS_GRAPHQL_QUERY,
				variables: { owner: OWNER, repo: REPO, cursor },
			}),
		});

		if (Array.isArray(payload.errors) && payload.errors.length > 0) {
			throw new Error(`GraphQL error: ${payload.errors[0].message}`);
		}

		const repoNode = payload.data?.repository;
		if (!repoNode) {
			throw new Error('Repository not found in GraphQL response');
		}

		if (pageGuard === 1) {
			categories = (repoNode.discussionCategories?.nodes || []).map((cat) => ({
				name: sanitizePlainText(cat.name, 60),
				slug: sanitizePlainText(cat.slug, 60),
				description: sanitizePlainText(cat.description || '', 160),
				isAnswerable: Boolean(cat.isAnswerable),
			}));
			totalCount = repoNode.discussions?.totalCount ?? 0;
		}

		const nodes = repoNode.discussions?.nodes || [];
		allNodes.push(...nodes);

		hasNextPage = Boolean(repoNode.discussions?.pageInfo?.hasNextPage);
		cursor = repoNode.discussions?.pageInfo?.endCursor || null;
	}

	const items = allNodes.map((d) => {
		const reactionGroups = (d.reactionGroups || [])
			.map((rg) => ({
				content: rg.content,
				count: rg.reactors?.totalCount ?? 0,
			}))
			.filter((rg) => rg.count > 0);

		const reactionCount = reactionGroups.reduce((sum, rg) => sum + rg.count, 0);
		const commentCount = d.comments?.totalCount ?? 0;

		const latestComments = (d.comments?.nodes || [])
			.slice()
			.reverse()
			.map((c) => ({
				id: String(c.id),
				author: {
					login: sanitizePlainText(c.author?.login || 'ghost', 60),
					avatarUrl: sanitizeUrl(c.author?.avatarUrl || ''),
					url: sanitizeUrl(c.author?.url || ''),
				},
				bodyText: sanitizePlainText(c.bodyText || '', 280),
				createdAt: c.createdAt,
				updatedAt: c.updatedAt,
				url: sanitizeUrl(c.url),
				reactionCount: c.reactions?.totalCount ?? 0,
			}));

		return {
			number: d.number,
			title: sanitizePlainText(d.title, 180),
			url: sanitizeUrl(d.url),
			category: {
				name: sanitizePlainText(d.category?.name || 'General', 60),
				slug: sanitizePlainText(d.category?.slug || 'general', 60),
			},
			author: {
				login: sanitizePlainText(d.author?.login || 'ghost', 60),
				avatarUrl: sanitizeUrl(d.author?.avatarUrl || ''),
				url: sanitizeUrl(d.author?.url || ''),
			},
			createdAt: d.createdAt,
			updatedAt: d.updatedAt,
			commentCount,
			reactionCount,
			reactionGroups,
			bodyExcerpt: sanitizePlainText(d.bodyText || '', 220),
			latestComments,
			answered: Boolean(d.answerChosenAt),
		};
	});

	const byDiscussionNumber = {};
	for (const item of items) {
		byDiscussionNumber[String(item.number)] = {
			discussionNumber: item.number,
			discussionUrl: item.url,
			issueNumber: null,
			issueUrl: null,
			commentCount: item.commentCount,
			reactionCount: item.reactionCount,
			reactionGroups: item.reactionGroups,
			latestComments: item.latestComments,
			discussionTitle: item.title,
			updatedAt: item.updatedAt,
		};
	}

	return {
		discussions: {
			schemaVersion: 1,
			status: 'ok',
			fetchedAt: nowIso,
			totalCount,
			categories,
			items: items.slice(0, 30),
		},
		articlesGithub: {
			schemaVersion: 1,
			status: 'ok',
			fetchedAt: nowIso,
			byDiscussionNumber,
		},
	};
}

async function main() {
	const nowIso = new Date().toISOString();
	let hasError = false;

	try {
		const stats = await syncRepoStats(nowIso);
		await writeJsonIfValid('github-stats.json', stats);
		console.log(`[sync] github-stats.json updated (${stats.repository.fullName})`);
	} catch (error) {
		hasError = true;
		console.warn(`[sync] github-stats skipped (preserving existing): ${error.message}`);
	}

	try {
		const issues = await syncIssues(nowIso);
		await writeJsonIfValid('issues.json', issues);
		console.log(`[sync] issues.json updated (open: ${issues.openCount})`);
	} catch (error) {
		hasError = true;
		console.warn(`[sync] issues skipped (preserving existing): ${error.message}`);
	}

	try {
		const { discussions, articlesGithub } = await syncDiscussions(nowIso);
		await writeJsonIfValid('discussions.json', discussions);
		await writeJsonIfValid('articles-github.json', articlesGithub);
		console.log(
			`[sync] discussions.json & articles-github.json updated (total: ${discussions.totalCount})`,
		);
	} catch (error) {
		const existingDiscussions = await readExistingJson('discussions.json');
		if (!existingDiscussions) {
			hasError = true;
		}
		console.warn(
			`[sync] discussions skipped (preserving existing): ${error.message}`,
		);
	}

	if (hasError && process.env.STRICT_SYNC === 'true') {
		process.exitCode = 1;
	}
}

main();
