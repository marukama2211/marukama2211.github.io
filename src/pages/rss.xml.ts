import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_CONFIG } from '../config/site';
import { sortByPublishDesc } from '../lib/content';
import { withBase } from '../lib/url';

export async function GET(context: APIContext) {
	const posts = sortByPublishDesc(await getCollection('blog', ({ data }) => !data.draft));

	return rss({
		title: SITE_CONFIG.editionTitle,
		description: SITE_CONFIG.description,
		site: context.site ?? SITE_CONFIG.url,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishDate,
			link: withBase(`/blog/${post.id}/`),
			categories: [post.data.category, ...post.data.tags],
		})),
		customData: `<language>${SITE_CONFIG.lang}</language>`,
	});
}
