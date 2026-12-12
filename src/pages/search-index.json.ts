import { getCollection } from 'astro:content';
import { estimateReadingTimeMinutes, sortByPublishDesc } from '../lib/content';
import { withBase } from '../lib/url';

function stripMarkdown(md: string): string {
	return md
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[#>*~\-|]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export async function GET() {
	const posts = sortByPublishDesc(await getCollection('blog', ({ data }) => !data.draft));

	const index = posts.map((post) => ({
		id: post.id,
		title: post.data.title,
		subtitle: post.data.subtitle ?? '',
		description: post.data.description,
		category: post.data.category,
		tags: post.data.tags,
		body: stripMarkdown(post.body ?? '').slice(0, 1800),
		url: withBase(`/blog/${post.id}/`),
		publishDate: post.data.publishDate.toISOString(),
		updatedDate: post.data.updatedDate?.toISOString() ?? null,
		readingTime: estimateReadingTimeMinutes(post.body),
	}));

	return new Response(JSON.stringify(index), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
}
