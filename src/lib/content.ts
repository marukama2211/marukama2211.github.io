import type { CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export function estimateReadingTimeMinutes(markdownBody: string | undefined): number {
	if (!markdownBody) return 1;

	const codeMatches = markdownBody.match(/```[\s\S]*?```/g) ?? [];
	const codeLines = codeMatches.reduce((sum, block) => sum + block.split('\n').length, 0);
	const withoutCode = markdownBody.replace(/```[\s\S]*?```/g, ' ');
	const plain = withoutCode
		.replace(/[#>*`~\-|[\]()!]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

	const cjkChars = (plain.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
	const latinWords = plain
		.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;

	const minutes = cjkChars / 500 + latinWords / 220 + codeLines / 35;
	return Math.max(1, Math.round(minutes));
}

export function formatDateJa(date: Date | string): string {
	const d = typeof date === 'string' ? new Date(date) : date;
	if (Number.isNaN(d.getTime())) return '日付不明';
	return new Intl.DateTimeFormat('ja-JP', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(d);
}

export function formatShortDate(date: Date | string): string {
	const d = typeof date === 'string' ? new Date(date) : date;
	if (Number.isNaN(d.getTime())) return '----.--.--';
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${y}.${m}.${day}`;
}

export function slugifyTerm(term: string): string {
	return encodeURIComponent(term.trim().toLowerCase().replace(/\s+/g, '-'));
}

export function sortByPublishDesc(posts: BlogPost[]): BlogPost[] {
	return [...posts].sort(
		(a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
	);
}

export function getRelatedPosts(current: BlogPost, allPosts: BlogPost[], limit = 3): BlogPost[] {
	const currentTags = new Set(current.data.tags);
	return allPosts
		.filter((post) => post.id !== current.id)
		.map((post) => {
			let score = post.data.category === current.data.category ? 2 : 0;
			for (const tag of post.data.tags) {
				if (currentTags.has(tag)) score += 3;
			}
			return { post, score };
		})
		.filter((item) => item.score > 0)
		.sort(
			(a, b) =>
				b.score - a.score ||
				b.post.data.publishDate.valueOf() - a.post.data.publishDate.valueOf(),
		)
		.slice(0, limit)
		.map((item) => item.post);
}
