#!/usr/bin/env node
/**
 * WCAG コントラスト監査（ゼロ依存）
 * tokens.css のトークン値を読み込み、サイトで実際に使用される文字色/背景ペアの
 * コントラスト比を計算し、WCAG AA（通常文字 4.5:1 / 大文字・UI 3:1）を検証する。
 * 不合格があれば終了コード 1。
 */
import { readFileSync } from 'node:fs';

const hex = (c) => {
	const h = c.replace('#', '');
	const f = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
	return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16));
};
const blend = (fg, a, bg) => fg.map((v, i) => a * v + (1 - a) * bg[i]);
const lum = ([r, g, b]) => {
	const t = [r, g, b].map((v) => {
		const s = v / 255;
		return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2];
};
const ratio = (a, b) => {
	const x = lum(a), y = lum(b);
	return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const tokens = {};
for (const m of readFileSync('src/styles/tokens.css', 'utf8').matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) {
	tokens[m[1]] = hex(m[2]);
}
const white = hex('#ffffff'), band = hex('#101113'), ivory = hex('#fcfbf8');
const tints = {
	blueOnWhite: blend(tokens['accent-blue'], 0.14, white),
	blueOnBand: blend(tokens['accent-blue'], 0.14, band),
	goldOnWhite: blend(tokens['accent-gold'], 0.1, white),
};

const pairs = [
	['本文 ink-primary / ページ背景', tokens['ink-primary'], white, 4.5],
	['二次文字 ink-secondary / ページ背景', tokens['ink-secondary'], white, 4.5],
	['ミュート文字 ink-muted / ページ背景', tokens['ink-muted'], white, 4.5],
	['ミュート文字 ink-muted / inset 背景', tokens['ink-muted'], tokens['bg-inset'], 4.5],
	['金リンク gold-hover / ページ背景', tokens['accent-gold-hover'], white, 4.5],
	['金リンク gold-hover / gold-tint', tokens['accent-gold-hover'], tints.goldOnWhite, 4.5],
	['青リンク blue-hover / ページ背景', tokens['accent-blue-hover'], white, 4.5],
	['青リンク blue-hover / blue-tint', tokens['accent-blue-hover'], tints.blueOnWhite, 4.5],
	['primaryボタン白文字 / ink背景', white, tokens['ink-primary'], 4.5],
	['primaryボタン白文字(ホバー) / blue-hover背景', white, tokens['accent-blue-hover'], 4.5],
	['バンド見出し ivory / surface-2背景', ivory, band, 4.5],
	['バンド説明文 #c9cac6 / surface-2背景', hex('#c9cac6'), band, 4.5],
	['バンドprimaryボタン文字 / 白背景', tokens['ink-primary'], ivory, 4.5],
	['バンドprimaryボタン文字(ホバー) / 淡ブルー背景', band, tokens['accent-blue'], 4.5],
	['バンドghostボタン ivory / surface-2背景', ivory, band, 4.5],
	['バンドghostボタン青(ホバー) / blue-tint on band', tokens['accent-blue'], tints.blueOnBand, 4.5],
	['フッターnav #d8d9d6 / surface-2背景', hex('#d8d9d6'), band, 4.5],
	['フッターcopy ink-muted / surface-2背景', hex('#8b8c90'), band, 4.5],
	['フッター金タイトル #c9a86a(大文字) / surface-2背景', hex('#c9a86a'), band, 3.0],
	['フッターnavホバー青 / surface-2背景', tokens['accent-blue'], band, 4.5],
	['ヘッダー金アイコン(UI) / ページ背景', tokens['accent-gold'], white, 3.0],
];

let failures = 0;
for (const [label, fg, bg, req] of pairs) {
	const r = ratio(fg, bg);
	const ok = r >= req;
	if (!ok) failures++;
	console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(6)}  (req ${req})  ${label}`);
}
if (failures) {
	console.error(`\n${failures} 件の不合格ペアがあります。tokens.css またはリテラル色を見直してください。`);
	process.exit(1);
}
console.log('\nOK: 全ペアが基準を満たしています。');
