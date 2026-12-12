#!/usr/bin/env node
/**
 * ブランチ確認・切り替え・新規作成スクリプト（ゼロ依存・Node 22/24 対応）
 * 使い方:
 *   npm run branch -- --list          ブランチ一覧と現在地を表示
 *   npm run branch -- <branch-name>   既存ブランチへ切替、なければ新規作成して切替
 *   npm run branch                    (TTY時) 対話式でブランチを選択・新規作成
 */
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

function git(args, { capture = true } = {}) {
	return spawnSync('git', args, {
		encoding: 'utf8',
		stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
	});
}

function getCurrentBranch() {
	const res = git(['rev-parse', '--abbrev-ref', 'HEAD']);
	return res.status === 0 ? res.stdout.trim() : '(unknown)';
}

function listBranches() {
	const localRes = git(['for-each-ref', '--format=%(refname:short)', 'refs/heads']);
	const remoteRes = git(['for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin']);
	const locals = localRes.status === 0 ? localRes.stdout.split('\n').filter(Boolean) : [];
	const remotes =
		remoteRes.status === 0
			? remoteRes.stdout
					.split('\n')
					.filter((b) => b && !b.endsWith('/HEAD'))
					.map((b) => b.replace(/^origin\//, ''))
			: [];
	return { locals, remotes };
}

function validateBranchName(name) {
	if (!name || name.startsWith('-')) return false;
	const res = git(['check-ref-format', '--branch', name]);
	return res.status === 0;
}

function switchOrCreateBranch(target, fromMain = false) {
	if (!validateBranchName(target)) {
		console.error(`エラー: 無効なブランチ名です: ${target}`);
		process.exit(1);
	}

	const { locals, remotes } = listBranches();
	if (locals.includes(target)) {
		console.log(`既存ローカルブランチ '${target}' へ切り替えます...`);
		const res = git(['switch', target], { capture: false });
		process.exit(res.status ?? 0);
	}

	if (remotes.includes(target)) {
		console.log(`リモートブランチ 'origin/${target}' を追跡して切り替えます...`);
		const res = git(['switch', '-c', target, '--track', `origin/${target}`], { capture: false });
		process.exit(res.status ?? 0);
	}

	const baseArgs = fromMain && locals.includes('main') ? ['main'] : [];
	console.log(`新規ブランチ '${target}' を作成して切り替えます...`);
	const res = git(['switch', '-c', target, ...baseArgs], { capture: false });
	process.exit(res.status ?? 0);
}

const args = process.argv.slice(2);
const fromMain = args.includes('--from-main');
const listOnly = args.includes('--list') || args.includes('-l');
const positional = args.filter((a) => !a.startsWith('-'));

const current = getCurrentBranch();
const { locals, remotes } = listBranches();

if (positional.length > 0) {
	switchOrCreateBranch(positional[0], fromMain);
}

console.log(`\n現在のブランチ: ${current}`);
console.log('\nローカルブランチ:');
locals.forEach((b, idx) => {
	const mark = b === current ? '*' : ' ';
	console.log(`  [${idx + 1}] ${mark} ${b}`);
});

const remoteOnly = remotes.filter((b) => !locals.includes(b));
if (remoteOnly.length > 0) {
	console.log('\nリモートのみのブランチ (origin):');
	remoteOnly.forEach((b) => console.log(`      ${b}`));
}

if (listOnly || !input.isTTY) {
	console.log('\n使い方: npm run branch -- <branch-name> [--from-main]');
	process.exit(0);
}

const rl = createInterface({ input, output });
try {
	const answer = (
		await rl.question('\n切り替える番号、または新規ブランチ名を入力してください (qで終了): ')
	).trim();
	if (!answer || answer.toLowerCase() === 'q') {
		process.exit(0);
	}
	const num = Number(answer);
	if (Number.isInteger(num) && num >= 1 && num <= locals.length) {
		rl.close();
		switchOrCreateBranch(locals[num - 1], false);
	}
	rl.close();
	switchOrCreateBranch(answer, fromMain);
} finally {
	rl.close();
}
