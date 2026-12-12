import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		subtitle: z.string().optional(),
		description: z.string(),
		publishDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		author: z.string().default('marukama'),
		category: z
			.enum(['Engineering', 'Architecture', 'Experiments', 'Field Notes', 'Reviews'])
			.default('Engineering'),
		tags: z.array(z.string()).default([]),
		cover: z
			.object({
				src: z.string(),
				alt: z.string(),
				caption: z.string().optional(),
			})
			.optional(),
		draft: z.boolean().default(false),
		featured: z.boolean().default(false),
		series: z.string().optional(),
		githubDiscussionId: z.number().int().positive().optional(),
		githubIssueNumber: z.number().int().positive().optional(),
	}),
});

export const collections = { blog };
