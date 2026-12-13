#!/usr/bin/env node
/**
 * CSS 重複クラス監査（ゼロ依存・レポートのみ）
 * .astro の <style> ブロックからトップレベルのクラスセレクタを抽出し、
 * 複数ファイルで定義されているクラスとルール本体の重複を一覧表示する。
 * 同一ルールが複数ファイルにあれば集約対象(Issue #40)として warn を出す。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = (dir) => {
	for (const f of readdirSync(dir)) {
		const p = join(dir, f);
		statSync(p).isDirectory() ? walk(p) : p.endsWith('.astro') && files.push(p);
	}
};
for (const dir of ['src/pages', 'src/components', 'src/layouts']) walk(dir);

const defs = new Map();
for (const file of files) {
	const src = readFileSync(file, 'utf8');
	const style = src.split(/<style[^>]*>/)[1];
	if (!style) continue;
	const css = style.replace(/<\/style>[\s\S]*$/, '');
	for (const m of css.matchAll(/(^|\n)\t(\.[a-zA-Z0-9_-]+)(?=[\s,{:.])[^{\n]*\{([^}]*)\}/g)) {
		const cls = m[2];
		if (!defs.has(cls)) defs.set(cls, []);
		defs.get(cls).push({ file: file.replaceAll('\\', '/'), body: m[3].trim() });
	}
}

const multi = [...defs.entries()].filter(([, v]) => new Set(v.map((d) => d.file)).size > 1);
if (multi.length === 0) {
	console.log('OK: 複数ファイルで定義されているクラスはありません。');
	process.exit(0);
}
console.log(`${multi.length} 個のクラスが複数ファイルで定義されています:\n`);
let warns = 0;
for (const [cls, list] of multi.sort((a, b) => b[1].length - a[1].length)) {
	const byFile = new Map();
	for (const d of list) {
		if (!byFile.has(d.file)) byFile.set(d.file, new Set());
		byFile.get(d.file).add(d.body);
	}
	const identical = [...byFile.values()].filter((s) => s.size === 1);
	const bodies = new Set(list.map((d) => d.body));
	const isDup = bodies.size === 1 && byFile.size > 1;
	if (isDup) warns++;
	console.log(`${isDup ? 'WARN' : '    '} ${cls}  (${byFile.size} files${isDup ? ', 同一ルール' : ''})`);
	for (const f of byFile.keys()) console.log(`      ${f}`);
}
console.log(`\n集約候補(同一ルールの重複): ${warns} 件 — Issue #40 を参照してください。`);
