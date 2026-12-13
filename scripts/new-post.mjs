#!/usr/bin/env node
/**
 * 記事雛形生成（ゼロ依存）
 * usage: npm run post -- "記事タイトル" --category Architecture --tags astro,ci [--draft]
 */
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CATEGORIES = ['Engineering', 'Architecture', 'Experiments', 'Field Notes', 'Reviews'];

const args = process.argv.slice(2);
const title = args.find((a, i) => !a.startsWith('--') && (i === 0 || !args[i - 1].startsWith('--')));
const getOption = (name) => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 ? args[i + 1] : undefined;
};

if (!title) {
	console.error('使い方: npm run post -- "記事タイトル" [--category <category>] [--tags a,b] [--description "..."] [--draft]');
	process.exit(1);
}

const category = getOption('category') ?? 'Engineering';
if (!CATEGORIES.includes(category)) {
	console.error(`無効な category: ${category}（使用できる値: ${CATEGORIES.join(' / ')}）`);
	process.exit(1);
}

const tags = (getOption('tags') ?? '')
	.split(',')
	.map((t) => t.trim())
	.filter(Boolean);
const description = getOption('description') ?? '記事の概要をここに書きます。';
const draft = args.includes('--draft');

const today = new Date().toISOString().slice(0, 10);
const slug =
	title
		.normalize('NFKD')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '') || `post-${today.replaceAll('-', '')}`;
const filename = `${today}-${slug}.md`;
const path = join('src/content/blog', filename);

if (existsSync(path)) {
	console.error(`すでに存在します: ${path}`);
	process.exit(1);
}

const frontmatter = [
	'---',
	`title: ${title}`,
	`description: ${description}`,
	`publishDate: ${today}`,
	`category: ${category}`,
	`tags:${tags.map((t) => `\n  - ${t}`).join('') || ' []'}`,
	`draft: ${draft}`,
	'---',
	'',
	'## はじめに',
	'',
	'本文をここに書きます。',
	'',
].join('\n');

writeFileSync(path, frontmatter, 'utf8');
console.log(`作成しました: ${path}`);
