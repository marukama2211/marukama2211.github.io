#!/usr/bin/env node
/**
 * dist/ ビルド成果物の自動検証スクリプト
 * - 必須出力ファイル（404.html, rss.xml, search-index.json, sitemap-index.xml）の存在確認
 * - 秘密情報（GITHUB_TOKEN / ghp_ / github_pat_）の混入ゼロ確認
 * - 検索インデックスJSONの妥当性確認
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
	console.error('ERROR: dist/ が存在しません。先に `npm run build` を実行してください。');
	process.exit(1);
}

const requiredFiles = ['index.html', '404.html', 'rss.xml', 'search-index.json', 'sitemap-index.xml', 'robots.txt'];
for (const file of requiredFiles) {
	const full = path.join(distDir, file);
	if (!fs.existsSync(full)) {
		console.error(`ERROR: 必須ファイルが見つかりません: dist/${file}`);
		process.exit(1);
	}
}

const searchIndexRaw = fs.readFileSync(path.join(distDir, 'search-index.json'), 'utf8');
const searchIndex = JSON.parse(searchIndexRaw);
if (!Array.isArray(searchIndex) || searchIndex.length === 0) {
	console.error('ERROR: dist/search-index.json が空または不正です。');
	process.exit(1);
}

const secretPatterns = [/ghp_[A-Za-z0-9]{20,}/, /github_pat_[A-Za-z0-9_]{20,}/];
let scannedFiles = 0;

function scanDir(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			scanDir(full);
		} else if (/\.(html|js|mjs|json|xml|txt|css|webmanifest)$/i.test(entry.name)) {
			scannedFiles += 1;
			const content = fs.readFileSync(full, 'utf8');
			for (const pat of secretPatterns) {
				if (pat.test(content)) {
					console.error(`ERROR: 秘密情報パターンを検出しました: ${full}`);
					process.exit(1);
				}
			}
		}
	}
}

scanDir(distDir);
console.log(
	`OK: dist/ 検証完了（必須ファイル ${requiredFiles.length} 件 / 検索インデックス ${searchIndex.length} 件 / スキャン ${scannedFiles} ファイル / 秘密情報混入 0 件）`,
);
