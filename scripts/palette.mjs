#!/usr/bin/env node
/**
 * 開発用 npm コマンドパレット（ゼロ依存・Node 22/24 対応）
 * - TTY 実行時: 番号選択でコマンドを対話実行
 * - --list または非 TTY 実行時: コマンド一覧を表示して終了
 */
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const COMMANDS = [
	{
		key: '1',
		script: 'dev',
		label: '開発サーバー起動',
		cmd: 'npm run dev',
		note: 'Astro ローカル開発サーバーを起動します',
	},
	{
		key: '2',
		script: 'check',
		label: '型・Astro 構文チェック',
		cmd: 'npm run check',
		note: 'astro check で全ページ・型定義を検証します',
	},
	{
		key: '3',
		script: 'build',
		label: '本番ビルド（型チェック含む）',
		cmd: 'npm run build',
		note: 'astro check && astro build を実行します',
	},
	{
		key: '4',
		script: 'verify',
		label: 'ビルド成果物・セキュリティ検証',
		cmd: 'npm run verify',
		note: 'dist/ の機密漏洩・必須ファイル・内部リンクを検査します',
	},
	{
		key: '5',
		script: 'verify:all',
		label: '一括検証（同期・サブパス・本番ビルド・成果物検査）',
		cmd: 'npm run verify:all',
		note: 'sync:github → build:base → build → verify を順番に一括実行します',
	},
	{
		key: '6',
		script: 'sync:github',
		label: 'GitHub コミュニティデータ同期',
		cmd: 'npm run sync:github',
		note: 'src/data/github/*.json を安全に更新します',
	},
	{
		key: '7',
		script: 'branch',
		label: 'Git ブランチ一覧・切り替え・新規作成',
		cmd: 'npm run branch',
		note: '対話式または npm run branch -- <name> でブランチを切り替えます',
	},
	{
		key: '8',
		script: 'preview',
		label: 'ビルド結果のプレビュー',
		cmd: 'npm run preview',
		note: 'dist/ をローカルサーバーで配信確認します',
	},
	{
		key: '9',
		script: 'build:base',
		label: 'サブパス配信テストビルド',
		cmd: 'npm run build:base',
		note: 'SITE_BASE=/test-repo/ でベースパス付きビルドを確認します',
	},
	{
		key: '10',
		script: 'audit:contrast',
		label: 'WCAG コントラスト監査',
		cmd: 'npm run audit:contrast',
		note: 'tokens.css のトークンから実際の文字色/背景ペアのコントラスト比を検証します',
	},
	{
		key: '11',
		script: 'audit:css',
		label: 'CSS 重複クラス監査',
		cmd: 'npm run audit:css',
		note: '.astro 複数ファイルで重複定義されたクラスセレクタを一覧表示します',
	},
	{
		key: '12',
		script: 'post',
		label: '記事雛形の生成',
		cmd: 'npm run post',
		note: 'npm run post -- "タイトル" --category Engineering --tags a,b で frontmatter 済み .md を作成します',
	},
];

function printPalette() {
	console.log('\n╔══════════════════════════════════════════════════════════════╗');
	console.log('║        marukama Technical Publisher — Command Palette        ║');
	console.log('╚══════════════════════════════════════════════════════════════╝\n');
	for (const item of COMMANDS) {
		console.log(`  [${item.key}] ${item.cmd.padEnd(20)} ${item.label}`);
		console.log(`      ${item.note}`);
	}
	console.log('\n  [q] 終了\n');
}

function runNpmScript(scriptName) {
	console.log(`\n> npm run ${scriptName}\n`);
	const res = spawnSync('npm', ['run', scriptName], {
		stdio: 'inherit',
		shell: process.platform === 'win32',
	});
	process.exit(res.status ?? 0);
}

const args = process.argv.slice(2);
printPalette();

if (args.includes('--list') || !input.isTTY) {
	process.exit(0);
}

const rl = createInterface({ input, output });
try {
	const answer = (await rl.question(`実行する番号を入力してください (1-${COMMANDS.length}, q): `)).trim().toLowerCase();
	if (!answer || answer === 'q' || answer === 'quit' || answer === 'exit') {
		process.exit(0);
	}
	const selected = COMMANDS.find((c) => c.key === answer || c.script === answer);
	if (!selected) {
		console.error(`無効な選択です: ${answer}`);
		process.exit(1);
	}
	rl.close();
	runNpmScript(selected.script);
} finally {
	rl.close();
}
